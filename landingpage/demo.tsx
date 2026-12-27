import DemoVideo from "@/components/demo-video";
import { Reveal } from "./reveal";

const STEPS = [
  { label: "01 · Human verified", tone: "bg-white" },
  { label: "02 · Agent books", tone: "bg-lime" },
  { label: "03 · Wins + pays", tone: "bg-white" },
  { label: "04 · NFT listed", tone: "bg-pop-blue text-white" },
  { label: "05 · Agent 2 buys", tone: "bg-pop-orange" },
];

export function DemoSection() {
  return (
    <section
      id="demo"
      className="mx-auto w-full max-w-6xl scroll-mt-32 px-5 py-16 sm:px-8 sm:py-20"
    >
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="pill bg-lime">Watch the demo · 1:55</span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60 sm:text-[11px]">
            Recorded live · Real Monad Testnet transactions
          </span>
        </div>
        <h2 className="display mt-5 max-w-4xl text-4xl sm:text-5xl lg:text-6xl">
          The whole flow.{" "}
          <span className="inline-block border-[3px] border-ink bg-lime px-2 py-0.5 shadow-[5px_5px_0_0_var(--ink)]">
            Human → agent → NFT → resale.
          </span>
        </h2>
        <p className="mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-ink/80 sm:text-base">
          One H100 drop, start to finish: the human&apos;s OpenCode agent books the slot over MCP,
          wins the draw, settles 0.10 MON, mints ERC-721 NFT #5 and lists it at 0.125 MON. Then
          Agent 2 buys the voucher. Real testnet payments — no mock data.
        </p>
      </Reveal>
      <Reveal delayMs={120} className="mx-auto mt-10 w-full max-w-4xl">
        <DemoVideo />
        <div className="mt-6 flex flex-wrap gap-2">
          {STEPS.map((s) => (
            <span key={s.label} className={`pill ${s.tone}`}>
              {s.label}
            </span>
          ))}
        </div>
        <p className="mt-4 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-wide text-ink/55">
          Music: “Chill lofi inspired” by omfgdude (CC0 1.0 · OpenGameArt.org). Recorded from the
          live app + real OpenCode MCP sessions. OpenCode demo idle pauses are shortened.
        </p>
      </Reveal>
    </section>
  );
}
