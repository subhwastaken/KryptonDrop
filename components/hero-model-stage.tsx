"use client";

// Spinning 3D product hero (M11 visual pass).
// Shows the Blackwell B200 GPU, spinning continuously via model-viewer's built-in auto-rotate.
//
// model-viewer touches custom-element + WebGL APIs, so this is client-only and the page
// loads it via next/dynamic({ ssr: false }).

import { useEffect } from "react";
// Side-effect import: registers the <model-viewer> custom element in the browser.
import "@google/model-viewer";

// Self-host the Draco decoder under /public/draco so the page never depends on an external
// CDN at runtime. Set before any model loads.
function useLocalDracoDecoder() {
  useEffect(() => {
    const MV = customElements.get("model-viewer") as
      | (CustomElementConstructor & { dracoDecoderLocation?: string })
      | undefined;
    if (MV && !MV.dracoDecoderLocation?.includes("/draco/")) {
      MV.dracoDecoderLocation = `${window.location.origin}/draco/`;
    }
  }, []);
}

const MODEL = {
  src: "/models/nvidia-5090.glb",
  alt: "NVIDIA Blackwell B200 Supercluster rig, rotating",
  label: "Blackwell B200",
  orbit: "-22deg 76deg 92%",
  scale: 1.14,
  exposure: 1.08,
};

export default function HeroModelStage() {
  useLocalDracoDecoder();

  return (
    <div className="relative h-full w-full select-none overflow-hidden" aria-hidden="false">
      {/* @ts-expect-error — model-viewer is a custom element, not in JSX types. */}
      <model-viewer
        src={MODEL.src}
        alt={MODEL.alt}
        auto-rotate
        auto-rotate-delay="0"
        rotation-per-second="40deg"
        camera-orbit={MODEL.orbit}
        interaction-prompt="none"
        disable-zoom
        disable-pan
        shadow-intensity="1"
        shadow-softness="0.8"
        exposure={MODEL.exposure}
        tone-mapping="neutral"
        environment-image="neutral"
        loading="eager"
        reveal="auto"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "transparent",
          transform: "translateX(4%) scale(1.02)",
          // Pull the model up on phones so its caption sticker clears the scroll cue at the bottom.
          // (The caption itself is positioned outside <model-viewer>, in normal flow below.)
          transformOrigin: "center center",
          pointerEvents: "none",
          ["--poster-color" as string]: "transparent",
          // Hide the default loading progress bar (it drew a thin line above the GPU caption).
          ["--progress-bar-height" as string]: "0px",
          ["--progress-bar-color" as string]: "transparent",
        }}
      />

      {/* Caption sticker — which device is on stage. Sits at the top-center of the stage so it
          never collides with the hero scroll cue pinned at the bottom of the panel. */}
      <div className="pointer-events-none absolute left-1/2 top-1 -translate-x-1/2">
        <span className="pill bg-lime whitespace-nowrap text-[0.65rem] sm:text-[0.7rem]">
          {MODEL.label}
        </span>
      </div>
    </div>
  );
}
