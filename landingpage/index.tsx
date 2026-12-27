import "./landing.css";
import { LandingNav } from "./nav";
import { LandingHero } from "./hero";
import { ProofBar } from "./proof-bar";
import { Problem } from "./problem";
import { HowItWorks } from "./how-it-works";
import { DemoSection } from "./demo";
import { Bento } from "./bento";
import { CtaBand } from "./cta-band";

export function LandingPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <LandingNav />
      <main className="flex-1">
        <LandingHero />
        <ProofBar />
        <Problem />
        <HowItWorks />
        <DemoSection />
        <Bento />
        <CtaBand />
      </main>
      <footer className="border-t-[3px] border-ink bg-ink px-5 py-6 text-cream sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs font-extrabold uppercase tracking-wide sm:flex-row sm:items-center sm:justify-between">
          <span>KRYPTON·DROP — GPUs by the second, humans by the World ID</span>
          <span className="text-cream/70">
            Monad Testnet (10143) · World ID v4 · Agents on MCP
          </span>
        </div>
      </footer>
    </div>
  );
}
