// Closing block of the landing deck, shown after the GPU drop panels.
// A short FAQ + a full neobrutalist footer with links, network info and fine print.
// Server component — no state. Links use normal <Link>; anchor links target the features panel.

import Link from "next/link";

const FAQ = [
  {
    q: "What exactly am I bidding on?",
    a: "A metered compute slot on a live GPU drop. You enter the draw, and if your name comes out, you settle in MON and the slot is yours by the second. No mystery boxes, no fine print.",
  },
  {
    q: "Why do I need World ID?",
    a: "So bots cannot flood the queue. One verified human gets one entry per drop. Browsing the drops is open to everyone — you only verify when you want to bid.",
  },
  {
    q: "Can my AI agent enter for me?",
    a: "Yes. Agents connect over MCP with AgentKit proof and act for the same verified human. The one-slot rule still holds, so your agent cannot out-bot anyone either.",
  },
  {
    q: "What if I win and change my mind?",
    a: "Winners mint a compute claim NFT on Monad. List it on the A2A resale DEX and let the agents trade — 90% of the resale profit goes to the human.",
  },
];

const FOOTER_LINKS = [
  {
    heading: "Explore",
    links: [
      { label: "GPU Drops", href: "/#h100-cluster" },
      { label: "3D Showroom", href: "/showroom" },
      { label: "Command Center", href: "/home" },
      { label: "Resale DEX", href: "/marketplace" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "What is KryptonDrop?", href: "/#features" },
      { label: "How drop entry works", href: "/buy/h100-cluster" },
      { label: "Full landing story", href: "/landing" },
    ],
  },
  {
    heading: "Network",
    links: [
      { label: "Monad Testnet · 10143", href: "https://testnet.monad.xyz" },
      { label: "World ID v4", href: "https://world.org/world-id" },
      { label: "MCP Agents", href: "/landing#surfaces" },
    ],
  },
];

export default function DeckFooter({ totalDrops }: { totalDrops: number }) {
  return (
    <div className="flex min-h-[100svh] flex-col bg-cream">
      {/* --- FAQ --- */}
      <section className="px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-col gap-4">
            <span className="pill w-fit bg-lime">Still curious?</span>
            <h2 className="display text-3xl leading-[0.92] sm:text-5xl lg:text-6xl">
              Questions humans{" "}
              <span className="inline-block border-[3px] border-ink bg-pop-orange px-2 py-0.5 shadow-[5px_5px_0_0_var(--ink)]">
                actually ask.
              </span>
            </h2>
            <p className="max-w-2xl text-sm font-semibold leading-relaxed text-ink/75 sm:text-base">
              {totalDrops} GPU drop{totalDrops === 1 ? "" : "s"} on the rack. Here is how the
              draw, the verification and the resale part work in plain words.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
            {FAQ.map((item, i) => (
              <article
                key={item.q}
                className="brutal flex min-w-0 flex-col gap-3 bg-white p-5 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border-[3px] border-ink font-mono text-sm font-black ${
                      ["bg-lime", "bg-pop-blue text-white", "bg-pop-orange", "bg-pop-purple text-white"][
                        i % 4
                      ]
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display min-w-0 break-words pt-1 text-lg leading-tight sm:text-xl">
                    {item.q}
                  </h3>
                </div>
                <p className="text-sm font-medium leading-relaxed text-ink/80">{item.a}</p>
              </article>
            ))}
          </div>

          {/* Final invite band */}
          <div className="brutal mt-8 flex flex-col gap-5 bg-ink p-5 text-cream sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="min-w-0">
              <h3 className="display text-xl leading-tight text-cream sm:text-3xl">
                Ready when your human is verified.
              </h3>
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-cream/70 sm:text-sm">
                One World ID check. Then every drop is a single tap.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/buy/h100-cluster"
                className="inline-flex w-full items-center justify-center border-[3px] border-ink bg-lime px-5 py-3 text-sm font-extrabold uppercase text-ink brutal-hover sm:w-auto"
              >
                Go to the drop page ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="mt-auto border-t-[3px] border-ink bg-ink px-4 pb-8 pt-10 text-cream sm:px-8 sm:pt-14">
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
            {/* Brand column */}
            <div className="flex min-w-0 flex-col gap-4">
              <Link href="/" className="display flex min-h-10 items-center gap-2 text-xl sm:text-2xl">
                <span aria-hidden className="inline-block h-4 w-4 shrink-0 border-[3px] border-cream bg-lime" />
                KRYPTON·DROP
              </Link>
              <p className="max-w-xs text-xs font-semibold uppercase leading-relaxed tracking-wide text-cream/70 sm:text-sm">
                GPUs by the second, humans by the World ID. Fair drops for scarce silicon —
                agents welcome, bots shown the door.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="pill bg-lime">1 slot per human</span>
                <span className="pill bg-pop-purple text-white">Monad 10143</span>
              </div>
            </div>

            {/* Link columns */}
            {FOOTER_LINKS.map((col) => (
              <div key={col.heading} className="flex min-w-0 flex-col gap-3">
                <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-lime">
                  {col.heading}
                </h4>
                <ul className="flex flex-col gap-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="inline-flex min-h-10 items-center text-xs font-bold uppercase tracking-wide text-cream/80 underline-offset-4 hover:text-lime hover:underline sm:text-sm"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex flex-col gap-3 border-t-[3px] border-cream/25 pt-5 text-[11px] font-extrabold uppercase tracking-wide text-cream/60 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
            <span>© {new Date().getFullYear()} KryptonDrop · Built for the Monad Hackathon 2026</span>
            <span>Demo project · Testnet only · No real GPUs were harmed</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
