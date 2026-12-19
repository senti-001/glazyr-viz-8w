import { CameraOff, MemoryStick, Scissors } from "lucide-react"

const beats = [
  {
    icon: CameraOff,
    title: "No screenshot loop",
    body: "Vision agents photograph the page, pay thousands of tokens for the picture, act, then photograph again. Glazyr never takes the picture.",
  },
  {
    icon: MemoryStick,
    title: "The page, from memory",
    body: "The browser fork writes the page's semantic tree — text, links, fields, geometry — into shared memory as it loads. The agent reads the page itself from there (a Wikipedia navigate returns a ~245-token map) instead of a 100K+ token dump over the wire.",
  },
  {
    icon: Scissors,
    title: "Nothing to paint",
    body: "Nobody is watching a screen, so the browser does not burn cycles painting one for the agent. The agent gets the page's structure, not its pixels.",
  },
]

export function MechanismSection() {
  return (
    <section id="how" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="slb-header text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-4 text-foreground">
            How it works
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Three decisions, all aimed at the same bill: what the agent pays to see a page.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {beats.map((beat) => (
            <div key={beat.title} className="slb-panel p-6 border border-border/80 bg-card/40">
              <beat.icon className="w-6 h-6 text-primary mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">{beat.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{beat.body}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-base sm:text-lg text-foreground max-w-3xl mx-auto leading-relaxed">
          A screenshot loop is exactly what a small or on-device model cannot afford.
          The page&apos;s structure is what it can. Glazyr is the browser for when a robot
          or a lightweight LLM needs one.
        </p>
      </div>
    </section>
  )
}
