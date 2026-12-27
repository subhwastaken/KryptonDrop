// Hero panel (M11) — first full-screen snap section. Oversized neobrutalist heading, a framed
// 3D product stage, fairness stat tiles, and a scroll cue into the first drop.
import Link from "next/link";
import HeroModelStageClient from "@/components/hero-model-stage.client";
import ScrollCue from "@/components/scroll-cue";
import ScrollToButton from "@/components/scroll-to-button";
import LaunchTimer from "@/components/launch-timer";
import { WorldIdSignin } from "@/components/world-id-signin";

export default function HeroPanel({
  totalEntries,
  openCount,
  scrollToSlug,
  nextLaunch = null,
}: {
  totalEntries: number;
  openCount: number;
  scrollToSlug?: string;
  // ISO timestamp of the soonest upcoming drop launch (real M11 clock), or null.
  nextLaunch?: string | null;
}) {
  const stats = [
    { value: totalEntries, label: "verified humans in" },
    { value: 1, label: "slot per human, always" },
    { value: openCount, label: `GPU${openCount === 1 ? "" : "s"} live now` },
    { value: "∞", label: "bot farms turned away" },
  ];

  return (
    <div className="relative flex min-h-[100svh] flex-col px-4 pb-8 pt-5 sm:px-8 sm:pb-10 sm:pt-6">
      {/* Top bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink pb-4">
        <Link href="/" className="display flex min-h-10 items-center gap-2 text-base sm:text-2xl">
          <span aria-hidden className="inline-block h-3.5 w-3.5 shrink-0 border-[3px] border-ink bg-lime sm:h-4 sm:w-4" />
          KRYPTON·DROP
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Link href="/marketplace" className="pill hidden min-h-10 bg-lime brutal-hover sm:inline-flex">
            DEX Marketplace
          </Link>
          <WorldIdSignin />
        </div>
      </header>

      {/* Hero body — heading (left) + framed 3D stage (right). */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-7 py-7 sm:gap-10 sm:py-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="flex min-w-0 flex-col gap-5 sm:gap-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill bg-pop-purple text-white">
              Monad Hackathon 2026
            </span>
            <span className="pill bg-pop-blue text-white">Monad Testnet · 10143</span>
            <span className="pill bg-lime">World ID v4 · AgentKit</span>
          </div>

          <h1 className="display text-[12vw] leading-[0.94] sm:text-6xl xl:text-7xl 2xl:text-8xl">
            TRUSTLESS
            <br />
            PER-SECOND GPU
            <br />
            <span className="mt-2 inline-block border-[3px] border-ink bg-lime px-3 py-1 leading-[1] shadow-[7px_7px_0_0_var(--ink)]">
              COMPUTE RENTALS
            </span>
          </h1>

          <p className="max-w-lg text-sm font-semibold leading-relaxed text-ink/80 sm:text-lg">
            Fast GPUs, honest queue.{" "}
            <strong className="font-extrabold">One verified human gets one slot</strong>,
            metered by the second on Monad with 1s finality — so you pay for compute, not for
            waiting around. World ID keeps the bots outside. Your agent can do the clicking.
          </p>

          {/* Fairness tiles — the at-a-glance Sybil-guarantee proof. */}
          <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex min-w-0 items-baseline gap-2 border-[3px] border-ink bg-white px-2.5 py-2 shadow-[4px_4px_0_0_var(--ink)] sm:px-3"
              >
                <dt className="display shrink-0 text-xl sm:text-3xl">{s.value}</dt>
                <dd className="text-[9px] font-extrabold uppercase leading-tight sm:text-[10px]">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <ScrollToButton
              targetSlug={scrollToSlug}
              className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-ink bg-lime px-6 py-3.5 text-sm font-extrabold uppercase text-ink brutal-hover sm:w-auto sm:py-4 sm:text-lg"
            >
              Meet the GPUs <span aria-hidden>↓</span>
            </ScrollToButton>
            {/* Small "next drop" countdown — the soonest scheduled launch, on the real clock. */}
            {nextLaunch && (
              <LaunchTimer
                target={nextLaunch}
                mode="launch"
                className="flex items-baseline gap-2 border-[3px] border-ink bg-white px-4 py-2.5 shadow-[4px_4px_0_0_var(--ink)] [&_span:last-child]:text-2xl"
              />
            )}
          </div>

          {/* Mobile-only quick links (hidden on sm+ where they sit in the header). */}
          <div className="flex flex-wrap gap-2 sm:hidden">
            <Link href="/marketplace" className="pill min-h-10 bg-lime brutal-hover">
              DEX Marketplace
            </Link>
          </div>
        </div>

        {/* 3D product stage — Blackwell B200. */}
        <div className="relative h-[24vh] min-h-[190px] w-full sm:h-[28vh] sm:min-h-[210px] lg:h-[42vh]">
          <HeroModelStageClient />
        </div>
      </div>

      {/* Scroll cue — nudge down into the first drop panel. */}
      <ScrollCue targetSlug={scrollToSlug} />
    </div>
  );
}
