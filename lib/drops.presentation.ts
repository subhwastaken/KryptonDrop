// Presentation metadata for the drop panels (M11). This is *display* data — slugs, product
// photos, accent colors, spec copy — that doesn't belong in the DB. Keyed by drop name so it
// maps onto whatever the seed created. The scroll deck + item panels read from here.

export type DropPresentation = {
  slug: string; // deep-link URL segment, e.g. "h100-cluster" → /h100-cluster
  accent: string; // tailwind bg-* class for the panel accent
  tagline: string; // short line above the title
  // Product photos. If `byVariant` is set, the panel swaps the photo to match the selected
  // finish (keyed by variant NAME); `default` is the fallback / single photo.
  photo: {
    default: string;
    byVariant?: Record<string, string>;
  };
  specs: string[]; // bullet list (store3-style)
};

// name (exact DB drop name) → presentation
const BY_NAME: Record<string, DropPresentation> = {
  "NVIDIA H100 SXM5 Cluster": {
    slug: "h100-cluster",
    accent: "bg-lime",
    tagline: "Big iron for loud AI workloads · metered by the second",
    photo: {
      default: "/products/h100.webp",
    },
    specs: [
      "8× NVIDIA H100 SXM5, 80GB of HBM3 each — 640GB when you feel greedy",
      "3.35 TB/s memory bandwidth, so your model stops tapping its watch",
      "32 PFLOPS of FP8 compute for training, fine-tuning, or showing off",
      "Metered per second on Monad — you never pay for idle fan spin",
      "One verified human or agent per slot. Bots get the polite door.",
    ],
  },
  "NVIDIA Blackwell B200 Supercluster": {
    slug: "blackwell-b200",
    accent: "bg-pop-blue",
    tagline: "Exascale inference · no cape required",
    photo: {
      default: "/products/b200.webp",
    },
    specs: [
      "NVIDIA Blackwell B200 with 192GB of HBM3e — enough memory to forget what a queue is",
      "8 TB/s memory bandwidth for models that refuse to wait",
      "20 PFLOPS of FP4 inference, which is a lot of answers per blink",
      "World ID and AgentKit keep the Sybil farms out of the server room",
      "Changed your mind? Resell the slot on the A2A DEX after lunch.",
    ],
  },
  "AMD Instinct MI300X Cluster": {
    slug: "mi300x-cluster",
    accent: "bg-pop-orange",
    tagline: "Big memory for big models · no bots allowed",
    photo: {
      default: "/products/mi300x.webp",
    },
    specs: [
      "8× AMD Instinct MI300X, 192GB of HBM3 each — 1.5TB of memory to play with",
      "5.3 TB/s memory bandwidth for models that hate waiting",
      "1.3 PFLOPS of FP64 compute for training and fine-tuning",
      "World ID and AgentKit keep the Sybil farms out of the server room",
      "Changed your mind? Resell the slot on the A2A DEX after lunch.",
    ],
  },
};

// Slugs in display order (drives the scroll deck order after the hero).
export const DROP_SLUG_ORDER = ["h100-cluster", "blackwell-b200", "mi300x-cluster"] as const;

export function presentationFor(dropName: string): DropPresentation | undefined {
  return BY_NAME[dropName];
}

export function slugForDrop(dropName: string): string | undefined {
  return BY_NAME[dropName]?.slug;
}

// All recognized panel slugs, including the hero, in scroll order.
export const HERO_SLUG = "";
export function allPanelSlugs(): string[] {
  return [HERO_SLUG, ...DROP_SLUG_ORDER];
}
