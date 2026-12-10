import { BarChart3, Trophy, Eye } from "lucide-react"

const MIERUKA = "https://mieruka-online.vercel.app"
const SCOREBOARD = "https://mieruka-online.vercel.app/agent-suite"
const RECEIPTS = "https://github.com/mcpmessenger/mieruka"
const LITSYR = "https://litsyr.vercel.app"

const gauntletClients = [
  "Claude Code",
  "Antigravity",
  "Codex",
  "Cursor",
  "Claude Desktop",
  "Copilot CLI",
  "Gemini CLI",
  "OpenClaw",
]

const totals = [
  { stack: "Glazyr", tokens: "52,790", note: "This page's subject", highlight: true },
  { stack: "Playwright MCP", tokens: "312,403", note: "5.9× Glazyr's total", highlight: false },
  { stack: "Raw CDP", tokens: "3,885,586", note: "74× Glazyr's total", highlight: false },
]

export function ProofSection() {
  return (
    <section id="proof" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        {/* Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 border border-primary/20 bg-primary/5 px-3 py-1 mb-4 slb-panel">
            <BarChart3 className="w-3.5 h-3.5 text-primary" />
            <span className="slb-label text-primary text-xs">Proof</span>
          </div>
          <h2 className="slb-header text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-4 text-foreground">
            Measured, not promised
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The same four real browser tasks, driven end-to-end through each stack,
            counting every token served to the agent. Measured by Mieruka, an
            independent benchmark harness — runs, receipts and method are public.
          </p>
        </div>

        {/* Mieruka totals */}
        <div className="slb-panel p-4 sm:p-6 border border-border/80 bg-card/40 backdrop-blur-sm overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse font-mono min-w-[520px]">
              <thead>
                <tr className="border-b border-border text-xs uppercase text-muted-foreground">
                  <th className="py-3.5 px-3 font-semibold text-foreground">Stack</th>
                  <th className="py-3.5 px-3 text-right text-primary font-bold">Total tokens — 4 tasks</th>
                  <th className="py-3.5 px-3 text-right">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-xs sm:text-sm">
                {totals.map((row) => (
                  <tr key={row.stack} className={row.highlight ? "bg-primary/5 font-bold" : ""}>
                    <td className="py-3 px-3 font-semibold text-foreground">{row.stack}</td>
                    <td className={`py-3 px-3 text-right ${row.highlight ? "text-primary text-base" : "text-muted-foreground"}`}>
                      <a href={MIERUKA} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-4 hover:text-primary">
                        {row.tokens}
                      </a>
                    </td>
                    <td className="py-3 px-3 text-right text-muted-foreground">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 pt-4 border-t border-border/40 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <p>
              Full runs and receipts:{" "}
              <a href={RECEIPTS} target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-primary underline hover:text-primary/80 transition-colors">
                github.com/mcpmessenger/mieruka
              </a>
              {" "}· The wider agent-suite scoreboard lives at{" "}
              <a href={SCOREBOARD} target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-primary underline hover:text-primary/80 transition-colors">
                mieruka-online.vercel.app/agent-suite
              </a>.
            </p>
          </div>
        </div>

        {/* The Gauntlet */}
        <div className="slb-panel p-4 sm:p-6 border border-border/80 bg-card/40 backdrop-blur-sm mb-6">
          <div className="flex items-start gap-3 mb-4">
            <Trophy className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">The Gauntlet: 8 agent clients, 8/8.</strong>{" "}
              One standardized eight-checkpoint browsing task, run identically in every
              major agent client. Every client passed every checkpoint.
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {gauntletClients.map((client) => (
              <span key={client} className="px-3 py-1.5 border border-border/60 bg-background/50 text-xs font-semibold text-foreground">
                {client} — 8/8
              </span>
            ))}
          </div>
        </div>

        {/* Nadia — living proof */}
        <div className="slb-panel p-4 sm:p-6 border border-primary/20 bg-primary/5">
          <div className="flex items-start gap-3">
            <Eye className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <p className="font-display text-lg tracking-wide text-foreground mb-2">
                Глазыр · Лицыр · Рукыр
              </p>
              <p>
                <strong className="text-foreground">Living proof: Nadia.</strong>{" "}
                Nadia is the Litsyr agent — a personal assistant with a face and a voice
                who browses exclusively through Glazyr, works under approval gates, and
                issues a receipt for everything she does. She is an agent browsing the
                semantic way, in the open.{" "}
                <a href={LITSYR} target="_blank" rel="noopener noreferrer" className="font-mono font-bold text-primary underline hover:text-primary/80 transition-colors">
                  litsyr.vercel.app
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
