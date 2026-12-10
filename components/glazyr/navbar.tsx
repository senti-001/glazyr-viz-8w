"use client"

import Image from "next/image"
import { useState } from "react"
import { Menu, X, Github } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 slb-panel border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-3">
        {/* Lockup — existing emblem, unchanged */}
        <a href="/" className="flex items-center gap-3 group">
          <Image
            src="/images/glazyr-emblem.png"
            alt="Glazyr"
            width={40}
            height={40}
            className="rounded-full glow-cyan"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-wide text-foreground group-hover:text-primary transition-colors">
              ГЛАЗЫР
            </span>
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-muted-foreground mt-1">
              Glazyr
            </span>
          </span>
        </a>

        {/* The whole nav: GitHub, Log, Install */}
        <div className="hidden md:flex items-center gap-7">
          <a
            href="https://github.com/mcpmessenger/glazyr-mcp"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <Link
            href="/log"
            className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
          >
            Log
          </Link>
          <Link
            href="/#mcp"
            className="slb-btn slb-btn-primary px-5 py-2.5 text-sm font-semibold whitespace-nowrap"
          >
            Install — Free
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:!hidden slb-btn slb-btn-sm"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden slb-panel border-t border-border/50 px-6 py-4 flex flex-col gap-4">
          <a
            href="https://github.com/mcpmessenger/glazyr-mcp"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2 uppercase tracking-wider"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <Link
            href="/log"
            onClick={() => setMobileOpen(false)}
            className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors py-2 uppercase tracking-wider"
          >
            Log
          </Link>
          <Link
            href="/#mcp"
            onClick={() => setMobileOpen(false)}
            className="slb-btn slb-btn-primary px-5 py-2.5 text-sm font-semibold text-center"
          >
            Install — Free
          </Link>
        </div>
      )}
    </nav>
  )
}
