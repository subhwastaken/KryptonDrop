"use client";

// "Scroll for the drop" cue pinned to the bottom of the hero panel. Bouncing chevron +
// label; click smooth-scrolls to the target panel (by data-slug) inside the ScrollDeck.
// Fades out once the deck has been scrolled past the hero.

import { useEffect, useRef, useState } from "react";

export default function ScrollCue({ targetSlug }: { targetSlug?: string }) {
  const [hidden, setHidden] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  // The deck is the scroll container — find it and watch its scrollTop.
  useEffect(() => {
    const scroller = ref.current?.closest<HTMLElement>(".deck-scroller");
    if (!scroller) return;
    const onScroll = () => setHidden(scroller.scrollTop > 120);
    onScroll();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, []);

  const go = () => {
    const scroller = ref.current?.closest<HTMLElement>(".deck-scroller");
    const target = scroller?.querySelector<HTMLElement>(
      `[data-slug="${CSS.escape(targetSlug ?? "")}"]`,
    );
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={go}
      aria-label="Scroll down to see how it works"
      className={`group absolute bottom-2 left-1/2 z-10 flex w-full max-w-[calc(100%-2rem)] -translate-x-1/2 flex-row items-center justify-center gap-2 transition-opacity duration-300 sm:bottom-5 sm:w-auto sm:flex-col sm:gap-2 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <span className="whitespace-nowrap border-[3px] border-ink bg-white px-2 py-1 text-[10px] font-extrabold uppercase tracking-wider shadow-[3px_3px_0_0_var(--ink)] sm:text-[11px] sm:tracking-widest">
        Scroll to see how it works
      </span>
      <span className="brutal flex h-8 w-8 shrink-0 items-center justify-center bg-lime motion-safe:animate-bounce sm:h-10 sm:w-10">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="square"
          aria-hidden
          className="sm:h-4 sm:w-4"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </button>
  );
}
