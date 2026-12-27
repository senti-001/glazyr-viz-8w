#!/usr/bin/env node
/**
 * build-lab-boards.mjs — regenerate data/lab-boards.json from the Glazyr Lab repo.
 *
 * The /lab page (app/lab/page.tsx) renders ONLY from data/lab-boards.json, and
 * that JSON is produced ONLY by this script from the Lab repo's markdown files.
 * No figure is typed into the page by hand. To update the page after a board or
 * fixture edit in the Lab repo:
 *
 *     LAB_REPO_DIR=/path/to/glazyr-lab node scripts/build-lab-boards.mjs
 *
 * (LAB_REPO_DIR defaults to ../glazyr-lab-clean next to this project.) Then
 * rebuild the site. The JSON is committed so the hosted build does not need the
 * Lab repo on disk.
 *
 * What is read (read-only — this script never writes into the Lab repo):
 *   - results/<board>.md for every entry in BOARDS below
 *   - scoring/SCORING.md, for the "what the Lab measures" framing (verbatim)
 *
 * How a board file is mirrored:
 *   - "# Title"                       -> board title
 *   - "- Key: value" bullets before   -> disclosure block, verbatim, in order
 *     the first "## " heading, OR
 *     the bullets of a "## Disclosure"
 *     section (then not rendered twice)
 *   - each "## " section              -> its tables / bullets / paragraphs, verbatim
 *   - a section whose heading starts  -> each bullet "<Harness> <Task>: <delta> (<from> → <to>)"
 *     with "Disclosed regressions"      flags exactly one table cell red: the cell in
 *                                       row (Harness, Task) whose text equals <to>,
 *                                       after checking the same row also contains <from>.
 *                                       Any mismatch aborts the build.
 *   - sections listed in EXCLUDED_SECTIONS are not rendered (see reason there).
 *
 * Table cells are copied as strings exactly as written in the markdown
 * (thousands separators, dashes and all) — nothing is reformatted or recomputed.
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs"
import { createHash } from "node:crypto"
import { resolve, dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const SITE_ROOT = resolve(here, "..")
const LAB_REPO_DIR = resolve(process.env.LAB_REPO_DIR || join(SITE_ROOT, "..", "glazyr-lab-clean"))
const OUT_FILE = join(SITE_ROOT, "data", "lab-boards.json")

// Canonical public home of the Lab repo. Every board links to <REPO>/blob/<BRANCH>/<file>.
// NOTE: unverified until the Lab repo is published — confirm before deploy.
const LAB_REPO_URL = process.env.LAB_REPO_URL || "https://github.com/mcpmessenger/glazyr-lab"
const LAB_REPO_BRANCH = process.env.LAB_REPO_BRANCH || "main"

// Boards on the page, in display order. `kicker` / `context` are labels only — no figures.
const BOARDS = [
  {
    id: "board-1",
    file: "results/board-1.md",
    kicker: "Board #1",
    context: null,
  },
  {
    id: "v2-addendum",
    file: "results/v2-addendum.md",
    kicker: "v2 addendum",
    context: null,
  },
  {
    id: "seed-board",
    file: "results/seed-board-0.4.0.md",
    kicker: "Seed board",
    context: null,
  },
  {
    id: "fixture-d",
    file: "results/seed-cells-fixture-d.md",
    kicker: "Fixture D seed cells",
    // The file's own opening paragraph now says when and why these cells were run.
    context: null,
  },
]

// Sections mirrored nowhere on the page, with the reason.
const EXCLUDED_SECTIONS = [
  {
    prefix: "Separate study",
    reason: "Different pin and protocol; the file itself says not to mix it with the board. Not part of the PRD's launch content.",
  },
]

const SCORING_FILE = "scoring/SCORING.md"

// ---------------------------------------------------------------------------

const sha256 = (s) => createHash("sha256").update(s).digest("hex")

function splitRow(line) {
  let s = line.trim()
  if (s.startsWith("|")) s = s.slice(1)
  if (s.endsWith("|")) s = s.slice(0, -1)
  return s.split("|").map((c) => c.trim())
}

function parseTable(lines) {
  const header = splitRow(lines[0])
  const sep = splitRow(lines[1])
  if (!sep.every((c) => /^:?-+:?$/.test(c))) throw new Error(`Malformed table separator: ${lines[1]}`)
  const align = sep.map((c) => (c.endsWith(":") && !c.startsWith(":") ? "right" : c.startsWith(":") && c.endsWith(":") ? "center" : "left"))
  const rows = lines.slice(2).map((l) => splitRow(l).map((text) => ({ text, flag: null })))
  for (const r of rows) {
    if (r.length !== header.length) throw new Error(`Table row has ${r.length} cells, header has ${header.length}: ${JSON.stringify(r.map((c) => c.text))}`)
  }
  return { type: "table", header, align, rows }
}

/** Split a markdown body into blocks: table | list | paragraph. */
function parseBlocks(lines) {
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i++; continue }
    if (line.trim().startsWith("|")) {
      const t = []
      while (i < lines.length && lines[i].trim().startsWith("|")) t.push(lines[i++])
      blocks.push(parseTable(t))
    } else if (/^\s*[-*] /.test(line)) {
      const items = []
      while (i < lines.length && /^\s*[-*] /.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*] /, "").trim())
      blocks.push({ type: "list", items })
    } else if (/^#{3,} /.test(line)) {
      blocks.push({ type: "subheading", text: line.replace(/^#+ /, "").trim() })
      i++
    } else {
      const p = []
      while (i < lines.length && lines[i].trim() && !lines[i].trim().startsWith("|") && !/^\s*[-*] /.test(lines[i]) && !/^#{1,} /.test(lines[i])) p.push(lines[i++].trim())
      blocks.push({ type: "paragraph", text: p.join(" ") })
    }
  }
  return blocks
}

function parseBoardMarkdown(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n")
  let title = null
  const pre = []
  const sections = []
  let cur = null
  for (const line of lines) {
    if (/^# /.test(line) && title === null) { title = line.slice(2).trim(); continue }
    if (/^## /.test(line)) { cur = { heading: line.slice(3).trim(), lines: [] }; sections.push(cur); continue }
    ;(cur ? cur.lines : pre).push(line)
  }
  const preBlocks = parseBlocks(pre)
  const parsedSections = sections.map((s) => ({ heading: s.heading, blocks: parseBlocks(s.lines) }))
  // Disclosure bullets either sit before the first "## " heading (seed board
  // style) or under their own "## Disclosure" section (fixture-D style). In the
  // second case that section's bullets become the disclosure block and the
  // section is not rendered a second time.
  let disclosureBlocks = preBlocks.filter((b) => b.type === "list")
  const discIdx = parsedSections.findIndex((s) => /^disclosure$/i.test(s.heading))
  if (discIdx >= 0) {
    if (disclosureBlocks.length) throw new Error(`Disclosure bullets both before the first "## " heading and under "## Disclosure" — ambiguous`)
    const disc = parsedSections[discIdx]
    if (disc.blocks.some((b) => b.type !== "list")) throw new Error(`"## Disclosure" section contains non-bullet content; refusing to drop it`)
    disclosureBlocks = disc.blocks
    parsedSections.splice(discIdx, 1)
  }
  const disclosure = disclosureBlocks
    .flatMap((b) => b.items)
    .map((raw) => {
      const m = raw.match(/^([^:]{1,40}):\s+(.*)$/)
      return m ? { label: m[1], value: m[2], raw } : { label: null, value: raw, raw }
    })
  const preamble = preBlocks.filter((b) => b.type !== "list")
  return {
    title,
    disclosure,
    preamble,
    sections: parsedSections,
  }
}

const REGRESSION_RE = /^(.+?) ([A-Z]): ([+-]\d+(?:\.\d+)?%) \((.+?) → (.+?)\)$/

function applyRegressionFlags(board) {
  const regSection = board.sections.find((s) => s.heading.startsWith("Disclosed regressions"))
  if (!regSection) return []
  const tables = board.sections.flatMap((s) => s.blocks.filter((b) => b.type === "table"))
  const flags = []
  for (const block of regSection.blocks.filter((b) => b.type === "list")) {
    for (const item of block.items) {
      const m = item.match(REGRESSION_RE)
      if (!m) throw new Error(`Unparseable regression line in "${regSection.heading}": ${item}`)
      const [, harness, task, delta, from, to] = m
      let hit = null
      for (const t of tables) {
        const hi = t.header.findIndex((h) => /^harness$/i.test(h))
        const ti = t.header.findIndex((h) => /^task$/i.test(h))
        if (hi < 0 || ti < 0) continue
        for (const row of t.rows) {
          if (row[hi].text !== harness || row[ti].text !== task) continue
          const toIdx = row.findIndex((c) => c.text === to)
          const fromIdx = row.findIndex((c) => c.text === from)
          if (toIdx < 0 || fromIdx < 0) throw new Error(`Regression "${item}" does not match table row ${JSON.stringify(row.map((c) => c.text))}`)
          if (hit) throw new Error(`Regression "${item}" matches more than one table cell`)
          hit = { table: t, row, toIdx }
        }
      }
      if (!hit) throw new Error(`Regression "${item}" matches no table row`)
      hit.row[hit.toIdx].flag = { kind: "regression", marker: delta, source: item }
      flags.push({ harness, task, column: hit.table.header[hit.toIdx], value: to, previous: from, delta, source: item })
    }
  }
  return flags
}

function excludeSections(board) {
  const excluded = []
  board.sections = board.sections.filter((s) => {
    const rule = EXCLUDED_SECTIONS.find((r) => s.heading.startsWith(r.prefix))
    if (rule) excluded.push({ heading: s.heading, reason: rule.reason })
    return !rule
  })
  return excluded
}

function readScoringFraming() {
  const path = join(LAB_REPO_DIR, SCORING_FILE)
  const md = readFileSync(path, "utf8").replace(/\r\n/g, "\n")
  const metric = md.match(/## The metric\n+([\s\S]*?)\n\n## /)
  const rule1 = md.match(/^1\. (\*\*Median of 3\.\*\*.*)$/m)
  if (!metric || !rule1) throw new Error(`${SCORING_FILE}: could not find "The metric" section or rule 1`)
  return {
    file: SCORING_FILE,
    sha256: sha256(md),
    url: `${LAB_REPO_URL}/blob/${LAB_REPO_BRANCH}/${SCORING_FILE}`,
    paragraphs: [metric[1].trim(), rule1[1].trim()],
  }
}

// ---------------------------------------------------------------------------

if (!existsSync(LAB_REPO_DIR)) {
  console.error(`Lab repo not found at ${LAB_REPO_DIR} (set LAB_REPO_DIR).`)
  process.exit(1)
}

const out = {
  generator: "scripts/build-lab-boards.mjs",
  labRepoUrl: LAB_REPO_URL,
  framing: readScoringFraming(),
  boards: [],
}

let missing = 0
for (const cfg of BOARDS) {
  const path = join(LAB_REPO_DIR, cfg.file)
  const url = `${LAB_REPO_URL}/blob/${LAB_REPO_BRANCH}/${cfg.file}`
  if (!existsSync(path)) {
    missing++
    console.warn(`WARNING: ${cfg.file} not found in the Lab repo — board "${cfg.id}" will render as not yet published.`)
    out.boards.push({ id: cfg.id, kicker: cfg.kicker, context: cfg.context, file: cfg.file, url, missing: true })
    continue
  }
  const md = readFileSync(path, "utf8")
  const board = parseBoardMarkdown(md)
  const excluded = excludeSections(board)
  const flags = applyRegressionFlags(board)
  out.boards.push({ id: cfg.id, kicker: cfg.kicker, context: cfg.context, file: cfg.file, url, sha256: sha256(md), missing: false, ...board, flags, excluded })
  console.log(`${cfg.file}: ${board.sections.length} sections, ${flags.length} flagged cell(s), ${excluded.length} excluded section(s)`)
}

writeFileSync(OUT_FILE, JSON.stringify(out, null, 2) + "\n")
console.log(`Wrote ${OUT_FILE}${missing ? ` (${missing} board file(s) missing)` : ""}`)
