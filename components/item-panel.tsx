"use client";

// Full-screen product listing panel (M11) — a showcase panel. Big framed product photo on
// the left, bold title + price + spec list on the right, and a link to the drop page
// (/buy/<slug>) where the World ID entry, bidding and purchase flow lives. One per drop,
// stacked in the ScrollDeck.

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LaunchTimer from "@/components/launch-timer";
import type { DropPresentation } from "@/lib/drops.presentation";

export type ItemVariant = { id: string; name: string };

export type ItemPanelProps = {
  dropId: string;
  name: string;
  priceUsdc: string;
  status: string;
  // Real M11 lifecycle timestamps (ISO strings or null). Drive the launch/entry countdowns.
  opensAt?: string | null;
  closesAt?: string | null;
  drawnAt?: string | null;
  variants: ItemVariant[];
  presentation: DropPresentation;
  index: number; // 1-based position among items (for the corner marker)
  total: number;
};

export default function ItemPanel({
  name,
  priceUsdc,
  status,
  opensAt = null,
  closesAt = null,
  drawnAt = null,
  variants,
  presentation,
  index,
  total,
}: ItemPanelProps) {
  const [variant] = useState<ItemVariant | null>(variants[0] ?? null);
  const open = status === "open";
  // A drop is SOLD OUT once it's been drawn / closed / settled (the draw allocated its slots).
  const soldOut = status === "closed" || status === "settled" || Boolean(drawnAt);
  const comingSoon = status === "coming_soon";

  // Pick the photo for the selected config, falling back to the default.
  const photo =
    (variant && presentation.photo.byVariant?.[variant.name]) ||
    presentation.photo.default;

  const buyHref = `/buy/${presentation.slug}`;

  return (
    <div className="flex min-h-[100svh] flex-col px-4 py-5 sm:px-8 sm:py-6">
      {/* Panel chrome: icon-only home link (favicon mark) + position marker */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink pb-3 text-xs font-extrabold uppercase">
        <Link href="/" aria-label="KryptonDrop home" className="flex min-h-10 items-center">
          <Image
            src="/kryptondrop-icon.png"
            alt="KryptonDrop"
            width={40}
            height={40}
            className="h-9 w-9 sm:h-10 sm:w-10"
          />
        </Link>
        <span className="tracking-widest text-muted-foreground">
          GPU {index} of {total}
        </span>
      </div>

      {/* Body: photo (left) + details (right) */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-6 py-6 sm:gap-10 sm:py-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        {/* Framed product photo — white studio card with an accent top bar. */}
        <div className="order-1 flex min-w-0 items-center justify-center">
          <div className="brutal relative aspect-square w-full max-w-[34rem] overflow-hidden bg-white">
            <div
              className={`absolute inset-x-0 top-0 h-3 border-b-[3px] border-ink ${presentation.accent}`}
            />
            <Image
              key={photo}
              src={photo}
              alt={`${name}${variant ? ` — ${variant.name}` : ""}`}
              fill
              priority={index === 1}
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-contain p-5 pt-8"
            />
            <span
              className={
                "pill absolute left-4 top-6 " +
                (soldOut ? "bg-ink text-cream" : open ? "bg-lime" : "bg-white")
              }
            >
              {soldOut ? "SOLD OUT" : status.replace("_", " ")}
            </span>
            <span className="absolute bottom-4 right-4 border-[3px] border-ink bg-ink px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-cream">
              Node #{String(index).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Details — showcase only. Entry and buying live on /buy/<slug>. */}
        <div className="order-2 flex min-w-0 flex-col gap-5 sm:gap-6">
          <div className="flex flex-col gap-3">
            <span className="inline-flex items-start gap-2 text-[11px] font-extrabold uppercase leading-snug tracking-widest text-ink/70 sm:text-xs">
              <span aria-hidden className="mt-1 inline-block h-3 w-3 shrink-0 border-2 border-ink bg-lime" />
              {presentation.tagline}
            </span>
            <h2 className="display text-3xl leading-[0.92] sm:text-5xl xl:text-7xl">{name}</h2>
            <div className="flex flex-wrap items-end gap-3">
              <span className="display border-[3px] border-ink bg-white px-3 py-1 text-2xl shadow-[5px_5px_0_0_var(--ink)] sm:text-4xl">
                {priceUsdc} MON
              </span>
              <span className="pb-1 text-[11px] font-extrabold uppercase text-muted-foreground sm:text-sm">
                MON · metered by the second, honest by design
              </span>
            </div>
          </div>

          {/* Spec list */}
          <ul className="flex flex-col gap-2 border-y-[3px] border-ink py-4 text-[13px] font-semibold leading-relaxed sm:text-base">
            {presentation.specs.map((s) => (
              <li key={s} className="flex items-start gap-3">
                <span aria-hidden className="marker bg-pop-orange" />
                <span>{s}</span>
              </li>
            ))}
          </ul>

          {/* Live status (display only) */}
          {soldOut ? (
            <div className="brutal flex flex-col gap-1 bg-white p-5">
              <span className="display text-3xl">SOLD OUT</span>
              <p className="text-sm font-bold uppercase">
                This node was drawn. One lucky verified human (or their agent) took it home.
              </p>
            </div>
          ) : comingSoon ? (
            <div className="flex flex-col gap-3">
              {opensAt ? (
                <LaunchTimer target={opensAt} mode="launch" />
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
            <div className="flex flex-col gap-3">
              {closesAt && <LaunchTimer target={closesAt} mode="entry" />}
              <div className="brutal-lime flex flex-col gap-1 p-5">
                <span className="display text-2xl">ENTRY IS OPEN</span>
                <p className="text-sm font-bold uppercase">
                  One slot, one verified human. Head to the drop page to enter the draw.
                </p>
              </div>
            </div>
          ) : (
            <div className="brutal flex items-center gap-2 px-5 py-4 font-extrabold uppercase text-muted-foreground">
              Entry desk is closed for now
            </div>
          )}

          {/* The actual bid / entry / buy action lives on its own route. */}
          <div className="flex flex-col gap-2">
            {/* Full navigation avoids Next router stalling after ScrollDeck's replaceState */}
            <a
              href={buyHref}
              className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-ink bg-lime px-6 py-3.5 text-sm font-extrabold uppercase text-ink brutal-hover sm:w-fit sm:py-4 sm:text-lg"
            >
              {soldOut ? "View the drop page ↗" : "Bid on this GPU ↗"}
            </a>
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Browsing only. Entry, bidding and checkout happen on the drop page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
