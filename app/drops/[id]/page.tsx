// Drop detail page (M9) — neobrutalist drop-campaign layout.
// Big product block, fairness stat block (the visible Sybil proof), variant chips, and the
// full World ID entry → draw → winner-purchase flow. Server component: reads the DB directly.
import { notFound } from "next/navigation";
import Link from "next/link";
import { getDropWithVariants } from "@/lib/drops.service";
import { countDropEntries } from "@/lib/entries.service";
import { getDrawState } from "@/lib/draw.service";
import { DropEntryPanel } from "@/components/drop-entry-panel";
import { WorldIdSignin } from "@/components/world-id-signin";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export default async function DropPage({ params }: Params) {
  const { id } = await params;
  // A malformed id would make the DB query throw (invalid uuid syntax) — show 404 instead.
  const UUID_RE =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!UUID_RE.test(id)) notFound();
  const drop = await getDropWithVariants(id);
  if (!drop) notFound();

  const entryCount = await countDropEntries(id);
  // Cross-surface breakdown (M9 step 5): web vs agent entries on the same drop.
  const drawState = await getDrawState(id);
  const allEntries = [
    ...drawState.pending,
    ...drawState.winners,
    ...drawState.losers,
    ...drawState.purchased,
  ];
  const webCount = allEntries.filter((e) => e.source === "web").length;
  const agentCount = allEntries.filter((e) => e.source === "agent").length;
  const drawn = !!drop.drawnAt;

  const stats = [
    { value: entryCount, label: "unique humans in", tone: "bg-white" },
    { value: webCount, label: "came via World ID", tone: "bg-white" },
    { value: agentCount, label: "sent by an agent", tone: "bg-white" },
  ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-5 sm:gap-8 sm:px-8 sm:py-8">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink pb-4">
        <Link href="/" className="display flex min-h-10 items-center gap-2 text-base sm:text-xl">
          <span aria-hidden className="inline-block h-3.5 w-3.5 shrink-0 border-[3px] border-ink bg-lime" />
          KRYPTON·DROP
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <span className="pill hidden bg-pop-blue text-white md:inline-flex">
            Monad Testnet (10143)
          </span>
          <WorldIdSignin />
        </div>
      </header>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-12">
        {/* Product block — chunky campaign tile. */}
        <div className="brutal relative flex aspect-square min-w-0 flex-col items-center justify-center gap-4 overflow-hidden bg-lime p-5 sm:gap-5 sm:p-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 border-[3px] border-ink bg-pop-orange"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-14 -left-14 h-44 w-44 border-[3px] border-ink bg-white"
          />
          <span className="pill relative bg-white">Limited drop</span>
          <span className="display relative max-w-full break-words text-center text-2xl leading-[0.95] sm:text-5xl">
            {drop.name}
          </span>
          <span className="pill relative bg-ink text-cream">
            {drop.status.replace("_", " ")}
          </span>
        </div>

        {/* Details + entry */}
        <div className="flex min-w-0 flex-col gap-5 sm:gap-7">
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-ink/70 sm:text-xs">
              Limited drop · {drop.totalSlots} slot{drop.totalSlots === 1 ? "" : "s"} up for grabs
            </span>
            <h1 className="display text-3xl leading-[0.92] sm:text-5xl xl:text-7xl">{drop.name}</h1>
            <div className="flex flex-wrap items-end gap-3">
              <span className="display border-[3px] border-ink bg-white px-3 py-1 text-2xl shadow-[5px_5px_0_0_var(--ink)] sm:text-4xl">
                {drop.priceUsdc} MON
              </span>
              <span className="pb-1 text-[11px] font-extrabold uppercase text-muted-foreground sm:text-sm">
                MON · one entry per verified human, no exceptions
              </span>
            </div>
          </div>

          {/* Fairness panel — bold stat block, the visible Sybil-guarantee proof. */}
          <div className="brutal flex flex-col gap-4 bg-white p-5">
            <div className="text-xs font-extrabold uppercase tracking-widest text-ink/70">
              Fairness · one slot per human, enforced
            </div>
            <div className="grid grid-cols-3 gap-2 text-center sm:gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className={`min-w-0 border-[3px] border-ink p-2 shadow-[3px_3px_0_0_var(--ink)] sm:p-3 ${s.tone}`}
                >
                  <div className="display text-2xl sm:text-4xl">{s.value}</div>
                  <div className="mt-1 text-[9px] font-extrabold uppercase leading-tight sm:text-[10px]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs font-medium sm:text-sm">
              Web and agent entries pass the same{" "}
              <code className="border-2 border-ink bg-lime px-1 py-0.5 font-mono font-bold">
                UNIQUE(drop, human)
              </code>{" "}
              gate. Duplicate entries bounce at the database door.{" "}
              {drawn ? "The draw is done." : "Draw still pending — hold tight."}
            </p>
          </div>

          <DropEntryPanel
            dropId={drop.id}
            variants={drop.variants.map((v) => ({ id: v.id, name: v.name }))}
            open={drop.status === "open"}
          />
        </div>
      </div>
    </div>
  );
}
