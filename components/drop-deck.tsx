// Server component that assembles the full scroll deck (M11): a hero panel followed by one
// full-screen ItemPanel per live drop, ordered by DROP_SLUG_ORDER. Reads the DB directly and
// hands the panels to the client ScrollDeck (which does snap + URL sync + deep-link scroll).
//
// Both routes (/ and /[slug]) render this; they differ only in `initialSlug`.
import { listDrops } from "@/lib/drops.service";
import { countAllEntries } from "@/lib/entries.service";
import {
  presentationFor,
  DROP_SLUG_ORDER,
} from "@/lib/drops.presentation";
import ScrollDeck, { type DeckPanel } from "@/components/scroll-deck";
import HeroPanel from "@/components/hero-panel";
import DeckIntro from "@/components/deck-intro";
import DeckDemo from "@/components/deck-demo";
import ItemPanel from "@/components/item-panel";
import DeckFooter from "@/components/deck-footer";

export default async function DropDeck({ initialSlug }: { initialSlug: string }) {
  const drops = await listDrops();

  const totalEntries = await countAllEntries();
  const openCount = drops.filter((d) => d.status === "open").length;

  // Soonest upcoming launch (a coming_soon drop with a future opens_at) → the hero "next drop"
  // timer. Null when nothing is scheduled (all drops already open/drawn). Real M11 timestamps.
  // This is an async SERVER component — it renders once per request, so reading the clock here
  // is request-scoped and stable (the client purity rule is a false positive for RSCs).
  // eslint-disable-next-line react-hooks/purity
  const now = Date.now();
  const nextLaunch =
    drops
      .filter(
        (d) =>
          d.status === "coming_soon" && d.opensAt && d.opensAt.getTime() > now,
      )
      .map((d) => d.opensAt!.getTime())
      .sort((a, b) => a - b)[0] ?? null;

  // Order the drops by the presentation slug order; drop anything without presentation meta.
  const ordered = DROP_SLUG_ORDER.map((slug) =>
    drops.find((d) => presentationFor(d.name)?.slug === slug),
  ).filter((d): d is NonNullable<typeof d> => Boolean(d));

  const firstItemSlug = ordered[0]
    ? presentationFor(ordered[0].name)!.slug
    : undefined;

  const panels: DeckPanel[] = [
    {
      slug: "",
      node: (
        <HeroPanel
          totalEntries={totalEntries}
          openCount={openCount}
          scrollToSlug="features"
          nextLaunch={nextLaunch ? new Date(nextLaunch).toISOString() : null}
        />
      ),
    },
    // Explainer panel between the hero and the drops. Its URL slug stays "" so the
    // address bar still shows "/" while this panel is on screen.
    {
      slug: "features",
      urlSlug: "",
      node: <DeckIntro firstItemSlug={firstItemSlug} totalDrops={ordered.length} />,
    },
    // Recorded demo video panel — the whole agent flow, start to finish.
    {
      slug: "demo",
      urlSlug: "",
      node: <DeckDemo firstItemSlug={firstItemSlug} />,
    },
    ...ordered.map((drop, i) => {
      const presentation = presentationFor(drop.name)!;
      return {
        slug: presentation.slug,
        node: (
          <ItemPanel
            dropId={drop.id}
            name={drop.name}
            priceUsdc={drop.priceUsdc}
            status={drop.status}
            opensAt={drop.opensAt ? drop.opensAt.toISOString() : null}
            closesAt={drop.closesAt ? drop.closesAt.toISOString() : null}
            drawnAt={drop.drawnAt ? drop.drawnAt.toISOString() : null}
            variants={drop.variants.map((v) => ({ id: v.id, name: v.name }))}
            presentation={presentation}
            index={i + 1}
            total={ordered.length}
          />
        ),
      } satisfies DeckPanel;
    }),
    // Closing section + footer after the GPU drops (FAQ, links, legal-ish fine print).
    // Its URL slug stays "" so the address bar still shows "/" at the bottom of the page.
    {
      slug: "footer",
      urlSlug: "",
      node: <DeckFooter totalDrops={ordered.length} />,
    },
  ];

  return <ScrollDeck panels={panels} initialSlug={initialSlug} />;
}
