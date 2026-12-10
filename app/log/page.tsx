import type { Metadata } from "next"
import { Navbar } from "@/components/glazyr/navbar"
import { Footer } from "@/components/glazyr/footer"
import { BuildLogSection } from "@/components/glazyr/build-log-section"
import { ArrowLeft, Terminal } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Engineering Log",
  description:
    "Glazyr's engineering log: the dated record of the Chromium fork bring-up, the MCP bridge, and the measurements — including corrections where later benchmarks superseded earlier ones.",
  alternates: {
    canonical: "/log",
  },
  openGraph: {
    title: "Engineering Log | Glazyr",
    description:
      "The dated engineering record for Glazyr: fork bring-up, bridge milestones, and measured results, with corrections kept in the open.",
    url: "https://glazyr.com/log",
  },
}

export default function LogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      <main className="pt-32 pb-16 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6 group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Overview
            </Link>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 border border-primary/20 bg-primary/5 px-3 py-1 slb-panel">
                <Terminal className="w-3.5 h-3.5 text-primary" />
                <span className="slb-label text-primary text-xs">Engineering Log</span>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h1 className="slb-header text-4xl sm:text-5xl tracking-tight mb-4 text-foreground">
              Engineering <span className="text-primary">Log</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              The dated record of how Glazyr got built — fork bring-up, bridge
              milestones, and measurements. Where a later benchmark superseded an
              earlier one, the entry says so in the open; retired figures are not
              republished.
            </p>
          </div>
        </div>

        <BuildLogSection />
      </main>

      <Footer />
    </div>
  )
}
