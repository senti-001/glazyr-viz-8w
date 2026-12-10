"use client"

import Image from "next/image"
import Link from "next/link"

const footerLinks = [
  {
    heading: "Glazyr",
    links: [
      { label: "GitHub", href: "https://github.com/mcpmessenger/glazyr-mcp" },
      { label: "npm — @glazyr/mcp", href: "https://www.npmjs.com/package/@glazyr/mcp" },
      { label: "MCP Registry", href: "https://registry.modelcontextprotocol.io" },
      { label: "Mieruka (benchmarks)", href: "https://mieruka-online.vercel.app" },
      { label: "Engineering log", href: "/log" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
]

export function Footer() {

  return (
    <footer className="border-t border-border/50 py-16 px-6 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/glazyr-emblem.png"
                alt="Glazyr"
                width={32}
                height={32}
                className="rounded-full"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl tracking-wide text-foreground">ГЛАЗЫР</span>
                <span className="text-[0.55rem] font-semibold uppercase tracking-[0.35em] text-muted-foreground mt-0.5">
                  Glazyr
                </span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Browser perception for AI agents: page state served from shared memory, curated for token cost, exposed to agents over MCP. Local-first, in active development — see the <Link href="/log" className="underline hover:text-primary">engineering log</Link>.
            </p>
          </div>

          {/* Link Groups */}
          {footerLinks.map((group) => (
            <div key={group.heading}>
              <h4 className="slb-label mb-4 text-foreground">
                {group.heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Family strip — the -yr family, display only */}
        <div className="mb-8 text-center">
          <p className="font-display text-xl sm:text-2xl tracking-wide text-muted-foreground">
            Глазыр · Лицыр · Рукыр
          </p>
          <p className="slb-label mt-2">Eye · Face · Hand</p>
        </div>

        {/* Bottom Bar */}
        <div className="slb-panel p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Glazyr. All rights reserved. MAGNETAR SENTIENT L.L.C.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping bg-emerald-500 opacity-75" style={{ borderRadius: '50%' }} />
              <span className="relative inline-flex h-1.5 w-1.5 bg-emerald-500" style={{ borderRadius: '50%' }} />
            </span>
            <span className="slb-label text-emerald-600 dark:text-emerald-400">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
