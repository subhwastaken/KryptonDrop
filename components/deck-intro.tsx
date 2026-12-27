// Deck intro (between the hero and the drop panels) — explains what KryptonDrop is and
// what it does, then invites the visitor to see the live drops. Server component; the
// scroll button is a small client island.

import ScrollToButton from "@/components/scroll-to-button";

const FEATURES = [
  {
    n: "01",
    title: "One human, one slot",
    body: "Prove you are a person with World ID. Each drop takes one entry per verified human — no bot farms, no duplicate accounts. The database says no.",
    tone: "bg-lime",
  },
  {
    n: "02",
    title: "Agents welcome. On a leash.",
    body: "Your AI agent can enter, bid and resell for you over MCP with AgentKit proof. It acts for the same verified human, so the one-slot rule still holds.",
    tone: "bg-pop-blue text-white",
  },
  {
    n: "03",
    title: "Metered by the second",
    body: "Winner draws run on a real clock. Slots settle on Monad Testnet in about a second, so you pay for compute — not for waiting around.",
    tone: "bg-pop-orange",
  },
  {
    n: "04",
    title: "Changed your mind? Resell it",
    body: "Winners mint a compute claim NFT on Monad. List it on the A2A DEX and let the agents trade — 90% of the profit goes to the human.",
    tone: "bg-pop-purple text-white",
  },
];

export default function DeckIntro({
  firstItemSlug,
  totalDrops,
}: {
  firstItemSlug?: string;
  totalDrops: number;
}) {
  return (
    <div className="flex min-h-[100svh] flex-col justify-center gap-8 px-4 py-12 sm:gap-10 sm:px-8 sm:py-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 sm:gap-10">
        {/* Explainer head */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="pill bg-lime">What is KryptonDrop?</span>
          </div>
          <h2 className="display max-w-3xl text-3xl leading-[0.92] sm:text-5xl lg:text-6xl">
            GPUs by the second.
            <br />
            <span className="inline-block border-[3px] border-ink bg-lime px-2 py-0.5 shadow-[5px_5px_0_0_var(--ink)]">
              HUMANS FIRST.
            </span>
          </h2>
          <p className="max-w-2xl text-sm font-semibold leading-relaxed text-ink/80 sm:text-lg">
            It is a marketplace for scarce GPUs where one verified human gets one rental slot,
            metered by the second and settled on Monad. Bots stay outside. Your agent is
            allowed in — with proof.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {FEATURES.map((f) => (
            <article key={f.n} className="brutal flex h-full flex-col gap-3 bg-white p-4 sm:p-6">
              <span
                className={`inline-flex h-11 w-11 items-center justify-center border-[3px] border-ink font-mono text-base font-black ${f.tone}`}
              >
                {f.n}
              </span>
              <h3 className="display text-lg sm:text-2xl">{f.title}</h3>
              <p className="text-sm font-medium leading-relaxed text-ink/75">{f.body}</p>
            </article>
          ))}
        </div>

        {/* Invite to the live drops */}
        <div className="brutal flex flex-col gap-5 bg-pop-orange p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="min-w-0">
            <h3 className="display text-xl leading-tight sm:text-4xl">
              Wanna see a few best drops live right now?
            </h3>
            <p className="mt-2 text-sm font-bold uppercase">
              {totalDrops} GPU drop{totalDrops === 1 ? "" : "s"} on the rack. Scroll down and
              pick your favourite box of silicon.
            </p>
          </div>
          <ScrollToButton
            targetSlug={firstItemSlug}
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 border-[3px] border-ink bg-ink px-6 py-3.5 text-sm font-extrabold uppercase text-cream brutal-hover sm:w-auto sm:py-4 sm:text-lg"
          >
            Show me the GPUs <span aria-hidden>↓</span>
          </ScrollToButton>
        </div>
      </div>
    </div>
  );
}
