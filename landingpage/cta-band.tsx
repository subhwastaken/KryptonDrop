import { Reveal } from "./reveal";
import { LandingButton } from "./button";

export function CtaBand() {
  return (
    <section className="border-y-[3px] border-ink bg-lime px-5 py-14 sm:px-8 sm:py-20">
      <Reveal>
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="pill">Live on Monad testnet</span>
            <h2 className="display mt-5 max-w-2xl text-4xl sm:text-6xl">
              Ready to grab a GPU slot?
            </h2>
            <p className="mt-4 max-w-lg text-base font-semibold text-ink/80">
              Jump into the Command Center for the live drops, or wander the 3D GPU shop as a
              verified human. Neither takes itself too seriously.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <LandingButton href="/home" variant="ink">
              ENTER COMMAND CENTER
            </LandingButton>
            <LandingButton href="/marketplace" variant="white">
              BROWSE RESALE DEX
            </LandingButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
