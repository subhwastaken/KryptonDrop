"use client";

// Demo video player for the landing deck. Shows a poster with a play button first,
// so the page loads fast; the MP4 loads and plays only after the visitor clicks.
import { useEffect, useRef, useState } from "react";

export default function DemoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (started) {
      videoRef.current?.play().catch(() => {
        // If the browser blocks playback, the native controls stay visible.
      });
    }
  }, [started]);

  return (
    <div className="brutal w-full overflow-hidden bg-ink">
      <div className="relative aspect-video w-full">
        <video
          ref={videoRef}
          className="h-full w-full"
          controls={started}
          playsInline
          preload="none"
          poster="/videos/kryptondrop-demo-poster.jpg"
          onEnded={() => setStarted(false)}
        >
          <source src="/videos/kryptondrop-demo.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {!started && (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label="Play the KryptonDrop demo video"
            className="group absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-3 bg-ink/35 transition-colors hover:bg-ink/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime"
          >
            <span
              aria-hidden
              className="flex h-20 w-20 items-center justify-center border-[3px] border-ink bg-lime text-3xl text-ink shadow-[6px_6px_0_0_var(--ink)] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 sm:h-24 sm:w-24 sm:text-4xl"
            >
              ▶
            </span>
            <span className="border-[3px] border-ink bg-cream px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-ink shadow-[4px_4px_0_0_var(--ink)] sm:text-sm">
              Play demo · 1:55 · Sound on
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
