import Link from "next/link";
import { Reveal } from "./reveal";

const CARDS = [
  {
    href: "/home",
    kicker: "Operators & judges",
    title: "Command Center",
    body: "Live drop state, agent settings, the resale DEX and on-chain receipts. Everything you need to show the judges you are not bluffing.",
    cta: "Open the dashboard",
    tone: "bg-lime",
  },
  {
    href: "/showroom",
    kicker: "Humans",
    title: "3D Showroom",
    body: "Full-screen GPU listings with World ID entry, live timers and your pick of node flavours. Yes, there is a spinning GPU.",
    cta: "Browse the GPUs",
    tone: "bg-pop-blue text-white",
  },
  {
    href: null,
    kicker: "Agents",
    title: "MCP Agents",
    body: "Agents connect over MCP to list drops, enter, set a strategy and trade listings. They do the work. You take the credit.",
    cta: "list · enter · strategy · listings",
    tone: "bg-pop-orange",
  },
];

export function Bento() {
  return (
    <section id="surfaces" className="mx-auto w-full max-w-6xl scroll-mt-32 px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <span className="pill bg-pop-purple text-white">Where to go</span>
        <h2 className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">
          One backend.
          <br />
          Three doors.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {CARDS.map((c, i) => {
          const className = `brutal flex h-full flex-col gap-4 p-6 sm:p-7 ${c.tone}${
            c.href ? " brutal-hover" : ""
          }`;
          const inner = (
            <>
              <div className="flex items-start justify-between gap-3">
                <span className="pill">{c.kicker}</span>
                <span aria-hidden className="text-2xl font-black leading-none">
                  ↗
                </span>
              </div>
              <h3 className="display text-2xl sm:text-3xl">{c.title}</h3>
              <p className="flex-1 text-sm font-semibold leading-relaxed opacity-90 sm:text-base">
                {c.body}
              </p>
              <span className="border-t-[3px] border-ink pt-3 text-xs font-extrabold uppercase tracking-wide">
                {c.cta}
                {c.href ? " →" : ""}
              </span>
            </>
          );

          return (
            <Reveal key={c.title} delayMs={i * 90} className="h-full">
              {c.href ? (
                <Link href={c.href} className={className}>
                  {inner}
                </Link>
              ) : (
                <article className={className}>{inner}</article>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
