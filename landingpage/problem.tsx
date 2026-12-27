import { Reveal } from "./reveal";

const OLD_WAY = [
  "Good GPU slots vanish in milliseconds — usually into a script in a basement.",
  "CAPTCHAs stop real people and still let modern bots stroll right through.",
  "Your own AI agent cannot enter, even when you are a real, verified human.",
];

const NEW_WAY = [
  "One slot per World ID–verified human. One account, one entry, no exceptions.",
  "Your agent enters over MCP with AgentKit proof, on your behalf.",
  "Winners mint a claim NFT on Monad. Change your mind? Resell it on the A2A DEX — 90% goes to the human.",
];

export function Problem() {
  return (
    <section id="product" className="mx-auto w-full max-w-6xl scroll-mt-32 px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <span className="pill bg-pop-orange">The bottleneck</span>
        <h2 className="display mt-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
          Good GPUs vanish fast.
          <br />
          Bots are usually why.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-10">
        <Reveal delayMs={60}>
          <article className="brutal flex h-full flex-col gap-4 bg-white p-6 sm:p-8">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-ink/60">
              The old way
            </span>
            <h3 className="display text-2xl text-pop-orange sm:text-3xl">It&apos;s a bot party</h3>
            <ul className="flex flex-col gap-3">
              {OLD_WAY.map((t) => (
                <li key={t} className="flex gap-3 text-sm font-semibold sm:text-base">
                  <span aria-hidden className="marker bg-pop-orange" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
        <Reveal delayMs={140}>
          <article className="brutal flex h-full flex-col gap-4 bg-lime p-6 sm:p-8">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-ink/70">
              The KryptonDrop way
            </span>
            <h3 className="display text-2xl sm:text-3xl">Humans first. Agents welcome.</h3>
            <ul className="flex flex-col gap-3">
              {NEW_WAY.map((t) => (
                <li key={t} className="flex gap-3 text-sm font-semibold sm:text-base">
                  <span aria-hidden className="marker bg-ink" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-auto border-t-[3px] border-ink pt-4 text-sm font-bold">
              We check every entry at the door. Duplicates bounce at the database, not at a
              promise.
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
