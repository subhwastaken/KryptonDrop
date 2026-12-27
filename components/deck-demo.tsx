// Demo video panel in the landing deck (between the explainer and the live GPU drop panels).
// The video is a real recorded run of the whole flow: drop → OpenCode over MCP → settle →
// mint NFT → resale to Agent 2. Server component; the player is a small client island.

import ScrollToButton from "@/components/scroll-to-button";
import DemoVideo from "@/components/demo-video";

const STEPS = [
  { label: "01 · Human verified", tone: "bg-white" },
  { label: "02 · Agent books", tone: "bg-lime" },
  { label: "03 · Wins + pays", tone: "bg-white" },
  { label: "04 · NFT listed", tone: "bg-pop-blue text-white" },
  { label: "05 · Agent 2 buys", tone: "bg-pop-orange" },
];

export default function DeckDemo({ firstItemSlug }: { firstItemSlug?: string }) {
  return (
    <div className="flex min-h-[100svh] flex-col justify-center gap-6 px-4 py-12 sm:gap-8 sm:px-8 sm:py-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        {/* Head */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="pill bg-lime">Watch the demo · 1:55</span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60 sm:text-[11px]">
              Recorded live · Real Monad Testnet transactions
            </span>
          </div>
          <h2 className="display text-3xl leading-[0.92] sm:text-5xl">
            The whole flow.{" "}
            <span className="inline-block border-[3px] border-ink bg-lime px-2 py-0.5 shadow-[5px_5px_0_0_var(--ink)]">
              Human → agent → NFT → resale.
            </span>
          </h2>
          <p className="max-w-3xl text-sm font-semibold leading-relaxed text-ink/80 sm:text-base">
            One H100 drop, start to finish: the human&apos;s OpenCode agent books the slot over
            MCP, wins the draw, settles 0.10 MON, mints ERC-721 NFT #5 and lists it at 0.125 MON.
            Then Agent 2 buys the voucher. Real testnet payments — no mock data.
          </p>
        </div>

        {/* Player */}
        <DemoVideo />

        {/* Flow steps + next section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {STEPS.map((s) => (
              <span key={s.label} className={`pill ${s.tone}`}>
                {s.label}
              </span>
            ))}
          </div>
          <ScrollToButton
            targetSlug={firstItemSlug}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 border-[3px] border-ink bg-ink px-5 py-3 text-xs font-extrabold uppercase text-cream brutal-hover sm:w-auto sm:text-sm"
          >
            See the live drops <span aria-hidden>↓</span>
          </ScrollToButton>
        </div>

        {/* Credits */}
        <p className="font-mono text-[10px] font-medium uppercase leading-relaxed tracking-wide text-ink/55">
          Music: “Chill lofi inspired” by omfgdude (CC0 1.0 · OpenGameArt.org). Recorded from the
          live app + real OpenCode MCP sessions. OpenCode demo idle pauses are shortened.
        </p>
      </div>
    </div>
  );
}
