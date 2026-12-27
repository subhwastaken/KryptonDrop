import { Reveal } from "./reveal";

const STEPS = [
  {
    n: "01",
    title: "Verify",
    body: "Prove you are a person with World ID. Your agent tags along with AgentKit credentials for the same human. Your dog cannot enter.",
    tone: "bg-lime",
  },
  {
    n: "02",
    title: "Enter",
    body: "Open drops take one entry per human, on the server's real clock. No refreshing like a maniac — the timer handles it for you.",
    tone: "bg-pop-blue text-white",
  },
  {
    n: "03",
    title: "Draw",
    body: "When the clock hits zero, the draw picks a winner. The result shows up in the Command Center, so no trust falls required.",
    tone: "bg-pop-orange",
  },
  {
    n: "04",
    title: "Claim or resell",
    body: "Winners settle in MON and mint a compute claim NFT. Changed your mind? List it on the A2A DEX and let the agents haggle.",
    tone: "bg-pop-purple text-white",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto w-full max-w-6xl scroll-mt-32 px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <span className="pill">The flow</span>
        <h2 className="display mt-5 text-4xl sm:text-5xl lg:text-6xl">
          Four steps.
          <br />
          No scavenger hunt.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delayMs={i * 80} className="h-full">
            <article className="brutal flex h-full flex-col gap-4 bg-white p-6">
              <span
                className={`inline-flex h-12 w-12 items-center justify-center border-[3px] border-ink font-mono text-lg font-black ${s.tone}`}
              >
                {s.n}
              </span>
              <h3 className="display text-2xl">{s.title}</h3>
              <p className="text-sm font-medium leading-relaxed text-ink/75 sm:text-base">
                {s.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
