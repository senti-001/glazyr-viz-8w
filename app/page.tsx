import { Navbar } from "@/components/glazyr/navbar"
import { Hero } from "@/components/glazyr/hero"
import { MechanismSection } from "@/components/glazyr/mechanism-section"
import { McpSection } from "@/components/glazyr/mcp-section"
import { PlaywrightCalloutSection } from "@/components/glazyr/playwright-callout"
import { ProofSection } from "@/components/glazyr/proof-section"
import { PricingSection } from "@/components/glazyr/pricing-section"
import { Footer } from "@/components/glazyr/footer"

export default function GlazyrHome() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MechanismSection />
        <McpSection />
        <PlaywrightCalloutSection />
        <ProofSection />
        <PricingSection />
      </main>
      <Footer />
    </>
  )
}
