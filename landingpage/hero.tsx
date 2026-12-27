import HeroModelStageClient from "@/components/hero-model-stage.client";
import { Reveal } from "./reveal";
import { LandingButton } from "./button";

export function LandingHero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-4 pb-12 pt-24 sm:gap-10 sm:px-8 sm:pb-16 sm:pt-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pt-32">
      <Reveal>
        <div className="flex min-w-0 flex-col gap-5 sm:gap-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="pill bg-pop-purple text-white">Monad Hackathon 2026</span>
            <span className="pill bg-lime">GPU Drops</span>
            <span className="pill">World ID v4</span>
          </div>
          <h1 className="display text-[12vw] leading-[0.92] sm:text-6xl lg:text-7xl xl:text-8xl">
            GPU COMPUTE
            <br />
            WITHOUT
            <br />
            <span className="mt-2 inline-block max-w-full border-[3px] border-ink bg-lime px-2 py-1 leading-[0.95] shadow-[5px_5px_0_0_var(--ink)] sm:px-3 sm:shadow-[7px_7px_0_0_var(--ink)]">
              THE BOTS.
            </span>
          </h1>
          <p className="max-w-xl text-sm font-semibold leading-relaxed text-ink/80 sm:text-lg">
            Fast GPUs sell out in milliseconds. We fixed that. One verified human gets one
            slot, settled per second on Monad. Your AI agent is welcome too — it just has to
            behave.
          </p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <LandingButton href="/home">ENTER THE GPU SHOP</LandingButton>
            <LandingButton href="/showroom" variant="white">
              MEET THE 3D GPU
            </LandingButton>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t-[3px] border-ink pt-5 text-xs font-extrabold uppercase tracking-wide">
            <li>▪ 1 slot per human</li>
            <li>▪ 10,000 TPS</li>
            <li>▪ 1s finality</li>
            <li>▪ resale DEX included</li>
          </ul>
        </div>
      </Reveal>
      <Reveal delayMs={120} className="relative">
        <div className="relative h-[26vh] min-h-[200px] w-full sm:h-[32vh] sm:min-h-[230px] lg:h-[46vh]">
          <HeroModelStageClient />
        </div>
      </Reveal>
    </section>
  );
}
