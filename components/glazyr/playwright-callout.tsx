export function PlaywrightCalloutSection() {
  return (
    <section id="why-glazyr" className="pt-24 pb-0 relative overflow-hidden bg-background border-t border-border/50">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <div className="slb-panel p-8 sm:p-10 border border-primary/20 bg-primary/5 text-center">
          <h2 className="slb-header text-2xl sm:text-3xl md:text-4xl tracking-tight leading-tight mb-4 text-foreground text-balance">
            Playwright wasn&apos;t built for agents. Glazyr was.
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Playwright was built for testing — driving a real browser the way a human uses it:
            fully rendered, screenshots and all. Hand an agent a testing tool and it pays human
            prices, every turn. Glazyr was built for the reader it actually serves. Same web.
            Different reader.
          </p>
        </div>
      </div>
    </section>
  )
}
