const ITEMS = [
  "Monad Testnet (10143)",
  "10,000 TPS",
  "1-second finality",
  "World ID v4",
  "Agents on MCP",
  "A2A resale DEX",
  "1 slot per human",
  "0 bots invited",
  "GPUs by the second",
];

export function ProofBar() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="border-y-[3px] border-ink bg-lime py-3">
      <div className="landing-marquee">
        <div className="landing-marquee-track">
          {loop.map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="flex shrink-0 items-center gap-3 px-3 text-sm font-extrabold uppercase tracking-wide text-ink"
            >
              {label}
              <span aria-hidden className="inline-block h-3 w-3 border-2 border-ink bg-ink" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
