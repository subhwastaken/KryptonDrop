// /buy/<slug> — the drop page where humans (and their agents) enter, bid and settle a GPU
// slot. The public scroll deck (/ , /home, /showroom) is showcase-only and links here.
// Server component: reads the DB directly by drop name → presentation slug.
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { listDrops } from "@/lib/drops.service";
import { countDropEntries } from "@/lib/entries.service";
import { getDrawState } from "@/lib/draw.service";
import { DROP_SLUG_ORDER, presentationFor } from "@/lib/drops.presentation";
import { DropEntryPanel } from "@/components/drop-entry-panel";
import { WorldIdSignin } from "@/components/world-id-signin";
import LaunchTimer from "@/components/launch-timer";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DROP_SLUG_ORDER.map((slug) => ({ slug }));
}

export default async function BuyPage({ params }: Params) {
  const { slug } = await params;
  if (!DROP_SLUG_ORDER.includes(slug as (typeof DROP_SLUG_ORDER)[number])) {
    notFound();
  }

  const drops = await listDrops();
  const drop = drops.find((d) => presentationFor(d.name)?.slug === slug);
  if (!drop) notFound();

  const presentation = presentationFor(drop.name)!;
  const entryCount = await countDropEntries(drop.id);
  const drawState = await getDrawState(drop.id);
  const allEntries = [
    ...drawState.pending,
    ...drawState.winners,
    ...drawState.losers,
    ...drawState.purchased,
  ];
  const webCount = allEntries.filter((e) => e.source === "web").length;
  const agentCount = allEntries.filter((e) => e.source === "agent").length;
  const drawn = !!drop.drawnAt;
  const open = drop.status === "open";
  const comingSoon = drop.status === "coming_soon";
  const soldOut = drop.status === "closed" || drop.status === "settled" || drawn;

  const stats = [
    { value: entryCount, label: "unique humans in" },
    { value: webCount, label: "came via World ID" },
    { value: agentCount, label: "sent by an agent" },
  ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-5 sm:gap-8 sm:px-8 sm:py-8">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink pb-4">
        <Link href="/" className="display flex min-h-10 items-center gap-2 text-base sm:text-xl">
          <span aria-hidden className="inline-block h-3.5 w-3.5 shrink-0 border-[3px] border-ink bg-lime" />
          KRYPTON·DROP
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Link href="/" className="pill min-h-10 brutal-hover">
            ← All GPUs
          </Link>
          <WorldIdSignin />
        </div>
      </header>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-12">
        {/* Product photo */}
        <div className="order-1 flex min-w-0 items-center justify-center">
          <div className="brutal relative aspect-square w-full max-w-[20rem] overflow-hidden bg-white sm:max-w-[28rem] lg:max-w-[32rem]">
            <div
              className={`absolute inset-x-0 top-0 h-3 border-b-[3px] border-ink ${presentation.accent}`}
            />
            <Image
              src={presentation.photo.default}
              alt={drop.name}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-contain p-5 pt-8"
            />
            <span
              className={
                "pill absolute left-4 top-6 " +
                (soldOut ? "bg-ink text-cream" : open ? "bg-lime" : "bg-white")
              }
            >
              {soldOut ? "SOLD OUT" : drop.status.replace("_", " ")}
            </span>
          </div>
        </div>

        {/* Details + entry / bidding */}
        <div className="order-2 flex min-w-0 flex-col gap-5 sm:gap-7">
          <div className="flex flex-col gap-3">
            <span className="inline-flex items-start gap-2 text-[11px] font-extrabold uppercase leading-snug tracking-widest text-ink/70 sm:text-xs">
              <span aria-hidden className="mt-1 inline-block h-3 w-3 shrink-0 border-2 border-ink bg-lime" />
              {presentation.tagline}
            </span>
            <h1 className="display text-3xl leading-[0.92] sm:text-5xl xl:text-7xl">
              {drop.name}
            </h1>
            <div className="flex flex-wrap items-end gap-3">
              <span className="display border-[3px] border-ink bg-white px-3 py-1 text-2xl shadow-[5px_5px_0_0_var(--ink)] sm:text-4xl">
                {drop.priceUsdc} MON
              </span>
              <span className="pb-1 text-[11px] font-extrabold uppercase text-muted-foreground sm:text-sm">
                MON · one entry per verified human, no exceptions
              </span>
            </div>
          </div>

          {/* Specs */}
          <ul className="flex flex-col gap-2 border-y-[3px] border-ink py-4 text-[13px] font-semibold leading-relaxed sm:text-base">
            {presentation.specs.map((s) => (
              <li key={s} className="flex items-start gap-3">
                <span aria-hidden className="marker bg-pop-orange" />
                <span>{s}</span>
              </li>
            ))}
          </ul>

          {/* Fairness panel */}
          <div className="brutal flex flex-col gap-4 bg-white p-5">
            <div className="text-xs font-extrabold uppercase tracking-widest text-ink/70">
              Fairness · one slot per human, enforced
            </div>
            <div className="grid grid-cols-3 gap-2 text-center sm:gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="min-w-0 border-[3px] border-ink bg-white p-2 shadow-[3px_3px_0_0_var(--ink)] sm:p-3"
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

          {/* Live timer + entry / bid flow */}
          {soldOut ? (
            <div className="brutal flex flex-col gap-1 bg-white p-5 sm:p-6">
              <div className="display text-4xl sm:text-5xl">ALL SLOTS ALLOCATED</div>
              <p className="text-sm font-bold uppercase">
                This node was drawn. One lucky verified human (or their agent) took it home.
              </p>
              <Link
                href="/marketplace"
                className="mt-2 inline-flex w-fit items-center gap-2 border-[3px] border-ink bg-lime px-5 py-3 text-sm font-extrabold uppercase text-ink brutal-hover"
              >
                Look for one on the resale DEX ↗
              </Link>
            </div>
          ) : comingSoon ? (
            <div className="flex flex-col gap-3">
              {drop.opensAt ? (
                <LaunchTimer target={drop.opensAt.toISOString()} mode="launch" />
              ) : (
                <div className="brutal flex items-center gap-2 px-5 py-4 font-extrabold uppercase text-muted-foreground">
                  Almost ready
                </div>
              )}
              <p className="text-sm font-medium text-muted-foreground">
                Entry opens on its own when the clock hits zero. Grab a coffee — no refreshing
                like a maniac needed.
              </p>
            </div>
          ) : open ? (
            <div className="flex flex-col gap-4">
              {drop.closesAt && (
                <LaunchTimer target={drop.closesAt.toISOString()} mode="entry" />
              )}
              <DropEntryPanel
                dropId={drop.id}
                variants={drop.variants.map((v) => ({ id: v.id, name: v.name }))}
                open={open}
              />
            </div>
          ) : (
            <div className="brutal flex items-center gap-2 px-5 py-4 font-extrabold uppercase text-muted-foreground">
              Entry desk is closed for now
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
