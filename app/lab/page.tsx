import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, BadgeCheck, FlaskConical, Github } from "lucide-react"
import { Navbar } from "@/components/glazyr/navbar"
import { Footer } from "@/components/glazyr/footer"
import labData from "@/data/lab-boards.json"

/*
 * Glazyr Lab boards — a read-only mirror of the Lab repo's results/ files.
 *
 * Every figure on this page comes from data/lab-boards.json, which is generated
 * by scripts/build-lab-boards.mjs from the Lab repo's markdown. Do not type
 * numbers into this file: edit the Lab repo, re-run the script, rebuild.
 */

export const metadata: Metadata = {
  title: "Lab Boards",
  description:
    "Glazyr Lab boards: tokens per correctly completed browser task, across real agent harnesses. A mirror of the published results in the Glazyr Lab repo, with every board's disclosure.",
  alternates: { canonical: "/lab" },
  openGraph: {
    title: "Lab Boards | Glazyr",
    description:
      "Tokens per correctly completed browser task, across real agent harnesses — mirrored from the Glazyr Lab repo, regressions included.",
    url: "https://glazyr.com/lab",
  },
}

// ---- types for the generated JSON -----------------------------------------

type Flag = { kind: "regression"; marker: string; source: string } | null
type Cell = { text: string; flag: Flag }
type Block =
  | { type: "table"; header: string[]; align: string[]; rows: Cell[][] }
  | { type: "list"; items: string[] }
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
type Section = { heading: string; blocks: Block[] }
type DisclosureItem = { label: string | null; value: string; raw: string }
type Board = {
  id: string
  kicker: string
  context: string | null
  file: string
  url: string
  missing: boolean
  title?: string
  disclosure?: DisclosureItem[]
  preamble?: Block[]
  sections?: Section[]
  flags?: unknown[]
}
type LabData = {
  labRepoUrl: string
  framing: { file: string; url: string; paragraphs: string[] }
  boards: Board[]
}

const data = labData as unknown as LabData

// Lab Verified booking link. Swap this one line for the Stripe payment link
// when it is created (product "Glazyr Lab Verified Run"). Until then it points
// at the offer section in the Lab repo README.
const LAB_VERIFIED_PAYMENT_LINK = "https://github.com/mcpmessenger/glazyr-lab#lab-verified"

// ---- tiny inline-markdown renderer (bold, italic, code — as used in results/) --

function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`)/g
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const tok = m[0]
    if (tok.startsWith("**")) {
      parts.push(<strong key={k++} className="text-foreground">{tok.slice(2, -2)}</strong>)
    } else if (tok.startsWith("*")) {
      parts.push(<em key={k++}>{tok.slice(1, -1)}</em>)
    } else {
      parts.push(<code key={k++} className="text-primary font-mono text-[0.9em]">{tok.slice(1, -1)}</code>)
    }
    last = m.index + tok.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

// ---- blocks ----------------------------------------------------------------

function BoardTable({ block }: { block: Extract<Block, { type: "table" }> }) {
  const hasFlags = block.rows.some((r) => r.some((c) => c.flag))
  // Phone layout: one stacked card per row. Left-aligned columns (e.g. Harness,
  // Task) form the card title; the remaining columns are listed as label/value.
  // If the file marks no column right-aligned, the first column is the title.
  const anyRight = block.align.some((a) => a === "right")
  const keyCols = block.header.map((_, i) => i).filter((i) => (anyRight ? block.align[i] !== "right" : i === 0))
  const valCols = block.header.map((_, i) => i).filter((i) => (anyRight ? block.align[i] === "right" : i !== 0))
  return (
    <div>
      <ul className="sm:hidden space-y-3" aria-label={block.header.join(", ")}>
        {block.rows.map((row, ri) => (
          <li key={ri} className="border border-border/60 bg-background/40 p-3">
            <p className="text-sm font-semibold text-foreground mb-2">
              {keyCols.map((i) => (
                <span key={i}>
                  {i !== keyCols[0] && <span className="text-muted-foreground"> · </span>}
                  <span className="sr-only">{block.header[i]}: </span>
                  {block.header[i].toLowerCase() === "task" ? `${block.header[i]} ${row[i].text}` : row[i].text}
                </span>
              ))}
            </p>
            <dl className="space-y-1 font-mono text-sm">
              {valCols.map((i) => {
                const cell = row[i]
                return (
                  <div
                    key={i}
                    className={`flex items-baseline justify-between gap-3 px-2 py-1 ${cell.flag ? "bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 font-bold" : "text-muted-foreground"}`}
                  >
                    <dt className="text-xs">{block.header[i]}</dt>
                    <dd className="text-right">
                      <Inline text={cell.text} />
                      {cell.flag && (
                        <>
                          <span className="block text-[0.7rem] font-semibold uppercase tracking-wide">▲ {cell.flag.marker} regression</span>
                          <span className="sr-only">Disclosed regression: {cell.flag.source}</span>
                        </>
                      )}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden sm:block overflow-x-auto -mx-1 px-1">
        <table className="w-full text-left border-collapse font-mono text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-border text-[0.7rem] sm:text-xs uppercase text-muted-foreground">
              {block.header.map((h, i) => (
                <th
                  key={i}
                  scope="col"
                  className={`py-3 px-2 sm:px-3 font-semibold align-bottom ${block.align[i] === "right" ? "text-right" : ""}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {block.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => {
                  const right = block.align[ci] === "right"
                  const first = ci === 0
                  if (cell.flag) {
                    return (
                      <td
                        key={ci}
                        className={`py-2.5 px-2 sm:px-3 bg-red-500/10 border-x border-red-500/30 text-red-600 dark:text-red-400 font-bold ${right ? "text-right" : ""}`}
                      >
                        <span className="block whitespace-nowrap"><Inline text={cell.text} /></span>
                        <span className="block whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-wide">
                          ▲ {cell.flag.marker} regression
                        </span>
                        <span className="sr-only">Disclosed regression: {cell.flag.source}</span>
                      </td>
                    )
                  }
                  return (
                    <td
                      key={ci}
                      className={`py-2.5 px-2 sm:px-3 whitespace-nowrap ${right ? "text-right" : ""} ${first ? "font-semibold text-foreground font-sans" : "text-muted-foreground"}`}
                    >
                      <Inline text={cell.text} />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {hasFlags && (
        <p className="mt-3 text-xs text-muted-foreground">
          <span className="font-bold text-red-600 dark:text-red-400">▲ Red</span> = a regression disclosed in the
          repo file (listed below, verbatim). No other cell is flagged.
        </p>
      )}
    </div>
  )
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "table":
      return <BoardTable block={block} />
    case "list":
      return (
        <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed list-disc pl-5 marker:text-primary">
          {block.items.map((item, i) => (
            <li key={i} className="break-words">
              <Inline text={item} />
            </li>
          ))}
        </ul>
      )
    case "paragraph":
      return (
        <p className="text-sm text-muted-foreground leading-relaxed break-words">
          <Inline text={block.text} />
        </p>
      )
    case "subheading":
      return <h4 className="slb-label text-foreground">{block.text}</h4>
  }
}

function Disclosure({ board }: { board: Board }) {
  return (
    <div className="slb-inset p-4 sm:p-5">
      <h4 className="slb-label text-primary text-xs mb-3">Disclosure — as written in the repo file</h4>
      <dl className="space-y-2.5 text-sm">
        {(board.disclosure ?? []).map((d, i) => (
          <div key={i} className="sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4">
            {d.label ? (
              <>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground pt-0.5">{d.label}</dt>
                <dd className="text-foreground leading-relaxed break-words">
                  <Inline text={d.value} />
                </dd>
              </>
            ) : (
              <dd className="sm:col-span-2 text-foreground leading-relaxed break-words">
                <Inline text={d.value} />
              </dd>
            )}
          </div>
        ))}
        <div className="sm:grid sm:grid-cols-[10rem_1fr] sm:gap-4 pt-2.5 border-t border-border/40">
          <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground pt-0.5">Canonical file</dt>
          <dd className="break-all">
            <a
              href={board.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs sm:text-sm font-bold text-primary underline hover:text-primary/80 transition-colors"
            >
              {board.file}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  )
}

function BoardSection({ board }: { board: Board }) {
  return (
    <section id={board.id} className="scroll-mt-28">
      <div className="inline-flex items-center gap-2 border border-primary/20 bg-primary/5 px-3 py-1 mb-4 slb-panel">
        <span className="slb-label text-primary text-xs">{board.kicker}</span>
      </div>

      {board.missing ? (
        <div className="slb-panel p-4 sm:p-6 border border-border/80">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Not yet published in the repo. This section appears once{" "}
            <a href={board.url} target="_blank" rel="noopener noreferrer" className="font-mono text-primary underline break-all">
              {board.file}
            </a>{" "}
            lands.
          </p>
        </div>
      ) : (
        <>
          <h2 className="slb-header text-2xl sm:text-3xl tracking-tight mb-3 text-foreground break-words">{board.title}</h2>
          {board.context && <p className="text-sm text-muted-foreground leading-relaxed mb-6">{board.context}</p>}

          <div className="space-y-6">
            <Disclosure board={board} />

            {(board.preamble ?? []).map((b, i) => (
              <BlockView key={`pre-${i}`} block={b} />
            ))}

            {(board.sections ?? []).map((s, si) => (
              <div key={si} className="slb-panel p-4 sm:p-6 border border-border/80 bg-card/40">
                <h3 className="slb-label text-foreground mb-4">{s.heading}</h3>
                <div className="space-y-4">
                  {s.blocks.map((b, bi) => (
                    <BlockView key={bi} block={b} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

// ---- page ------------------------------------------------------------------

export default function LabBoardsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      <main className="pt-32 pb-24 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          {/* Header */}
          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6 group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Overview
            </Link>
            <div className="flex">
              <div className="inline-flex items-center gap-2 border border-primary/20 bg-primary/5 px-3 py-1 mb-4 slb-panel">
                <FlaskConical className="w-3.5 h-3.5 text-primary" />
                <span className="slb-label text-primary text-xs">Glazyr Lab</span>
              </div>
            </div>
            <h1 className="slb-header text-4xl sm:text-5xl tracking-tight mb-4 text-foreground">
              Lab <span className="text-primary">Boards</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
              What it costs an AI agent to actually finish a browsing task, measured across real agent harnesses. The
              Glazyr Lab repo on GitHub is the canonical copy of every board — this page mirrors it, and each board
              links back to its file.
            </p>
          </div>

          {/* Framing: what the Lab measures — quoted from scoring/SCORING.md */}
          <div className="slb-panel p-4 sm:p-6 border border-primary/20 bg-primary/5 mb-16">
            <h2 className="slb-label text-primary text-xs mb-3">What the Lab measures</h2>
            <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {data.framing.paragraphs.map((p, i) => (
                <p key={i}>
                  <Inline text={p} />
                </p>
              ))}
            </div>
            <p className="mt-4 pt-4 border-t border-border/40 text-xs sm:text-sm text-muted-foreground">
              Scoring rules:{" "}
              <a href={data.framing.url} target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-primary underline hover:text-primary/80 transition-colors break-all">
                {data.framing.file}
              </a>{" "}
              · Repo:{" "}
              <a href={data.labRepoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono font-bold text-primary underline hover:text-primary/80 transition-colors break-all">
                <Github className="h-3.5 w-3.5 shrink-0" />
                {data.labRepoUrl.replace(/^https:\/\//, "")}
              </a>
            </p>
          </div>

          {/* Lab Verified — the Lab's paid run product */}
          <section id="lab-verified" className="slb-panel p-4 sm:p-6 border border-primary/20 bg-primary/5 mb-16 scroll-mt-28">
            <div className="inline-flex items-center gap-2 border border-primary/20 bg-background/60 px-3 py-1 mb-4">
              <BadgeCheck className="w-3.5 h-3.5 text-primary" />
              <span className="slb-label text-primary text-xs">Lab Verified</span>
            </div>
            <h2 className="slb-header text-2xl sm:text-3xl tracking-tight mb-3 text-foreground">
              Get your stack on the board — <span className="text-primary">verified</span>
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
              <p>
                Lab Verified runs <strong className="text-foreground">your</strong> harness or browser stack — your
                version, your config — on the Lab&apos;s frozen fixtures, under the identical method as the boards
                below: median of 3 runs per cell, tokens metered from the OpenRouter router record, graded against the
                locked keys.
              </p>
              <p>
                You get your cell row published on the next board, marked Lab Verified with the run date and version,
                plus the full per-run CSV and a verification receipt (method, metering source, ground-truth snapshots,
                any invalid or rig-failure annotations).
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <p className="font-mono text-sm sm:text-base">
                <span className="font-bold text-foreground">$299</span>{" "}
                <span className="text-muted-foreground">founding price — first two runs, then $499 · 5 business days</span>
              </p>
            </div>
            <p className="mt-3 text-xs sm:text-sm text-muted-foreground">
              Results publish as measured — good or bad. A rig failure is labeled a rig failure, never a score. You
              see your data before it posts and may withdraw, but not edit it.
            </p>
            <div className="mt-5">
              <a
                href={LAB_VERIFIED_PAYMENT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                <BadgeCheck className="h-4 w-4 shrink-0" />
                Book a Lab Verified run
              </a>
            </div>
          </section>

          {/* Boards */}
          <div className="space-y-20">
            {data.boards.map((b) => (
              <BoardSection key={b.id} board={b} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
