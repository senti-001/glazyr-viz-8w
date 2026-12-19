"use client"

import Image from "next/image"
import { Zap } from "lucide-react"

const MIERUKA = "https://mieruka-online.vercel.app"
const RECEIPTS = "https://github.com/mcpmessenger/mieruka"

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Holographic animated background mesh */}
            <div className="absolute inset-0 holographic-bg" aria-hidden="true" />

            {/* Radial glow overlay */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px]" style={{ borderRadius: '50%' }} />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
                {/* Logo Orb — existing emblem, unchanged */}
                <div className="flex justify-center mb-10">
                    <div className="relative">
                        <div className="absolute inset-0 animate-pulse-ring bg-primary/10 scale-150 rounded-full" />
                        <Image
                            src="/images/glazyr-emblem.png"
                            alt="Glazyr"
                            width={120}
                            height={120}
                            className="relative rounded-full glow-cyan"
                            priority
                        />
                    </div>
                </div>

                {/* Headline */}
                <h1 className="slb-header text-4xl sm:text-5xl md:text-6xl tracking-tight text-foreground leading-tight text-balance mb-6">
                    Computers don&apos;t have eyes.
                </h1>

                {/* Subline */}
                <p className="mx-auto max-w-3xl text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 text-pretty">
                    So why is your agent browsing by screenshot? Glazyr is a browser built for AI.
                    It never renders the page — it hands your agent the page itself: structured,
                    readable, and still clickable, typeable, scrollable, for a fraction of the
                    tokens. Measured, not promised: the receipts are public.
                </p>

                {/* CTA */}
                <div className="flex flex-col items-center justify-center gap-6 mb-10 w-full max-w-2xl mx-auto">
                    <a
                        href="#mcp"
                        className="slb-btn slb-btn-primary px-10 py-5 text-lg font-bold group relative inline-flex items-center gap-3"
                    >
                        <Zap className="h-6 w-6 fill-current" />
                        Install the MCP Server — Free
                    </a>
                    <p className="slb-label text-primary">
                        Free for local use · No account · No telemetry
                    </p>
                    <p className="text-sm text-muted-foreground">
                        For <strong className="text-foreground">Windows</strong> (through WSL) and <strong className="text-foreground">Linux</strong> · macOS is not supported yet
                    </p>
                </div>

                {/* Metric Strip — Mieruka-measured, every figure linked to its source */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                    {[
                        { value: "52,790", label: "Tokens — Glazyr, 4 web tasks" },
                        { value: "312,403", label: "Tokens — Playwright MCP, same tasks" },
                        { value: "3,885,586", label: "Tokens — raw CDP, same tasks" },
                        { value: "5.9× / 74×", label: "Fewer tokens (measured)" },
                    ].map((stat) => (
                        <a
                            key={stat.label}
                            href={MIERUKA}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="slb-panel px-4 py-5 text-center transition-all hover:border-primary block"
                        >
                            <div className="text-xl sm:text-2xl font-bold text-primary mb-1 font-mono">
                                {stat.value}
                            </div>
                            <div className="slb-label">
                                {stat.label}
                            </div>
                        </a>
                    ))}
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                    Measured by{" "}
                    <a href={MIERUKA} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Mieruka</a>
                    {" "}— the same real browser tasks driven end-to-end through each stack.{" "}
                    <a href={RECEIPTS} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">Runs, receipts and method</a>.
                </p>
            </div>
        </section>
    )
}
