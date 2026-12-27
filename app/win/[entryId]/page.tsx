// /win/[entryId] — the standalone, screenshottable winner page (M12). One page that BOTH
// surfaces converge on (the inline web flow links here; the agent path can be shown here too),
// because POST /api/drops/:id/purchase resolves the winner's wallet server-side from the entry
// — so it works for whoever wins (human OR agent).
//
// States (read from the real entry status — never faked):
//   • won       → product + finish + "YOU WON ✦ / PURCHASE — pay MON" CTA (client island)
//   • purchased → "PURCHASED ✓" + amount + real explorer tx link + hash
//   • lost      → honest "not selected" + link home
//   • expired   → honest "window expired" + link home
//   • pending   → "awaiting the draw" + link home
//   • not found → 404

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getEntryById,
  getConfirmedOrderForEntry,
} from "@/lib/entries.service";
import { getDropWithVariants } from "@/lib/drops.service";
import { presentationFor } from "@/lib/drops.presentation";
import { explorerTxUrl } from "@/lib/chain";
import WinnerPurchase from "@/components/winner-purchase";
import { WorldIdSignin } from "@/components/world-id-signin";

export const dynamic = "force-dynamic";

export default async function WinnerPage({
  params,
}: {
  params: Promise<{ entryId: string }>;
}) {
  const { entryId } = await params;

  // entryId is a uuid; a malformed value would make the DB query throw (invalid uuid syntax).
  // Treat anything not shaped like a uuid as not-found rather than 500-ing.
  const UUID_RE =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!UUID_RE.test(entryId)) notFound();

  const entry = await getEntryById(entryId);
  if (!entry) notFound();

  const drop = await getDropWithVariants(entry.dropId);
  if (!drop) notFound();

  const presentation = presentationFor(drop.name);
  const variant = entry.variantId
    ? drop.variants.find((v) => v.id === entry.variantId)
    : undefined;
  const variantName = variant?.name ?? null;

  // Photo: the finish-specific shot if known, else the default.
  const photo =
    (presentation &&
      variantName &&
      presentation.photo.byVariant?.[variantName]) ||
    presentation?.photo.default ||
    null;

  const accent = presentation?.accent ?? "bg-lime";
  const price = Number(drop.priceUsdc).toFixed(2);

  // For an already-purchased entry, surface its real settlement tx.
  const order =
    entry.status === "purchased"
      ? await getConfirmedOrderForEntry(entry.id)
      : undefined;

  return (
    <main className="min-h-[100svh] px-4 py-5 sm:px-8 sm:py-8">
      {/* Top bar */}
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink pb-4 text-xs font-extrabold uppercase">
        <Link href="/" className="display flex min-h-10 items-center gap-2 text-base sm:text-xl">
          <span aria-hidden className="inline-block h-3.5 w-3.5 shrink-0 border-[3px] border-ink bg-lime" />
          KRYPTON·DROP
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <span className="pill hidden bg-lime md:inline-flex">
            Monad Testnet · Per-Second Compute
          </span>
          <WorldIdSignin />
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl flex-1 items-center gap-6 py-6 sm:gap-10 sm:py-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
        {/* Product photo */}
        <div className="order-2 flex min-w-0 items-center justify-center lg:order-1">
          <div className="brutal relative aspect-square w-full max-w-[20rem] overflow-hidden bg-white sm:max-w-[26rem] lg:max-w-[30rem]">
            <div
              className={`absolute inset-x-0 top-0 h-3 border-b-[3px] border-ink ${accent}`}
            />
            {photo && (
              <Image
                src={photo}
                alt={`${drop.name}${variantName ? ` — ${variantName}` : ""}`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-contain p-5 pt-8"
              />
            )}
            <span className="pill absolute bottom-4 left-4 bg-lime">Proof you won</span>
          </div>
        </div>

        {/* State block */}
        <div className="order-1 flex min-w-0 flex-col gap-5 sm:gap-6 lg:order-2">
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-ink/70 sm:text-xs">
              {entry.source === "agent" ? "Agent winner" : "Human winner"}
              {variantName ? ` · ${variantName} finish` : ""}
            </span>
            <h1 className="display text-3xl leading-[0.92] sm:text-5xl">
              {drop.name}
            </h1>
            <div className="flex flex-wrap items-end gap-3">
              <span className="display border-[3px] border-ink bg-white px-3 py-1 text-2xl shadow-[5px_5px_0_0_var(--ink)] sm:text-4xl">
                {price} MON
              </span>
              <span className="pb-1 text-[11px] font-extrabold uppercase text-muted-foreground sm:text-sm">
                per-second compute slot
              </span>
            </div>
          </div>

          {entry.status === "won" && (
            <WinnerPurchase
              dropId={drop.id}
              entryId={entry.id}
              priceUsdc={price}
              purchaseDeadline={entry.purchaseDeadline?.toISOString() ?? null}
            />
          )}

          {entry.status === "purchased" && (
            <WinnerPurchase
              dropId={drop.id}
              entryId={entry.id}
              priceUsdc={price}
              initialTxHash={order?.txHash ?? null}
              initialExplorerUrl={order?.txHash ? explorerTxUrl(order.txHash) : null}
            />
          )}

          {entry.status === "lost" && (
            <div className="brutal flex flex-col gap-2 p-5 sm:p-6">
              <div className="display text-2xl sm:text-4xl">NOT SELECTED</div>
              <p className="text-sm font-medium sm:text-base">
                This drop was drawn and your name stayed in the hat. The draw used a fair
                CSPRNG over every verified human who entered.
              </p>
            </div>
          )}

          {entry.status === "expired" && (
            <div className="brutal flex flex-col gap-2 p-5 sm:p-6">
              <div className="display text-2xl sm:text-4xl">WINDOW EXPIRED</div>
              <p className="text-sm font-medium sm:text-base">
                Your purchase window closed before the slot was claimed. Next time, faster
                fingers.
              </p>
            </div>
          )}

          {entry.status === "pending" && (
            <div className="brutal-lime flex flex-col gap-2 p-5 sm:p-6">
              <div className="display text-2xl sm:text-4xl">YOU&apos;RE IN ✓</div>
              <p className="text-sm font-medium sm:text-base">
                One slot is reserved for this verified human. The draw runs on its own when
                entries close — come back soon.
              </p>
            </div>
          )}

          <Link
            href="/"
            className="w-fit text-sm font-extrabold uppercase underline decoration-[2px] underline-offset-4 hover:bg-lime"
          >
            ← Back to the GPUs
          </Link>
        </div>
      </div>
    </main>
  );
}
