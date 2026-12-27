"use client";

// Full-page vertical scroll deck (M11). Panels are full-height sections stacked in one
// normal scroll container — no CSS scroll snapping, so the page scrolls freely like a
// regular page. As the user scrolls, the URL is rewritten to the active panel's URL slug
// via history.replaceState. On load, the deck scrolls to `initialSlug` so deep links like
// /h100-cluster land on the right panel.
//
// The deck itself is the scroll viewport (not window) — more reliable for the
// IntersectionObserver that tracks the active panel.

import { useEffect, useRef } from "react";

export type DeckPanel = {
  slug: string; // "" for the hero, "features", "h100-cluster", … "footer"
  // URL segment written to the address bar when this panel is active. Defaults to `slug`.
  // An empty string keeps the URL at "/".
  urlSlug?: string;
  node: React.ReactNode;
};

export default function ScrollDeck({
  panels,
  initialSlug,
}: {
  panels: DeckPanel[];
  initialSlug: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  // Avoid clobbering the URL while we programmatically scroll on first load.
  const settling = useRef(true);

  // ---- Initial deep-link scroll ----
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // A hash in the URL (e.g. /#features from the footer) wins over the route slug.
    const hashSlug = window.location.hash.replace(/^#/, "");
    const wanted = hashSlug || initialSlug;
    const target = root.querySelector<HTMLElement>(
      `[data-slug="${CSS.escape(wanted)}"]`,
    );
    if (target) {
      // Jump (not smooth) so a deep-link load doesn't animate through every panel.
      target.scrollIntoView({ behavior: "auto", block: "start" });
    }
    // Release the URL lock once the jump has settled.
    const t = setTimeout(() => {
      settling.current = false;
    }, 250);
    return () => clearTimeout(t);
  }, [initialSlug]);

  // ---- Active-panel → URL sync ----
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>("[data-slug]"),
    );

    const urlBySlug = new Map(panels.map((p) => [p.slug, p.urlSlug ?? p.slug]));
    const setUrl = (slug: string) => {
      const urlSlug = urlBySlug.get(slug) ?? slug;
      const path = urlSlug ? `/${urlSlug}` : "/";
      if (window.location.pathname !== path) {
        window.history.replaceState(null, "", path);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (settling.current) return;
        // Pick the most-visible panel currently intersecting.
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best) {
          const slug = (best.target as HTMLElement).dataset.slug ?? "";
          setUrl(slug);
        }
      },
      { root, threshold: [0.4, 0.55, 0.7] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [panels]);

  // ---- React to back/forward (popstate) by scrolling to that slug ----
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onPop = () => {
      const slug = window.location.pathname.replace(/^\//, "");
      const target = root.querySelector<HTMLElement>(
        `[data-slug="${CSS.escape(slug)}"]`,
      );
      if (target) {
        settling.current = true;
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => (settling.current = false), 600);
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <div
      ref={rootRef}
      className="deck-scroller h-[100svh] overflow-y-scroll overscroll-y-contain"
    >
      {panels.map((p, i) => (
        <section key={`${p.slug || "hero"}-${i}`} id={p.slug || undefined} data-slug={p.slug}>
          {p.node}
        </section>
      ))}
    </div>
  );
}
