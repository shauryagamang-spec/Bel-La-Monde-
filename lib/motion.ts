import type { Variants } from "motion/react";

// The luxury easing curves (§4.1). Tuples are valid Framer cubic-bezier easings.
export const EASE_ENTRANCE = [0.16, 1, 0.3, 1] as [
  number,
  number,
  number,
  number,
];
export const EASE_REVEAL = [0.83, 0, 0.17, 1] as [
  number,
  number,
  number,
  number,
];

// Entrances live around 0.6–1.2s; slower reads as more expensive.
export const DURATION = { fast: 0.4, base: 0.7, slow: 1.1 } as const;

// Reveals rise out of a soft defocus (blur → sharp), echoing the route-enter
// transition. One-shot entrances only. PERF: blur cost scales with radius × area,
// so it's a gentle 6px, and `transitionEnd` REMOVES the filter once settled —
// a lingering `filter: blur(0px)` still makes every revealed card its own
// offscreen filter surface for the rest of the visit (hundreds per page).
export const REVEAL_BLUR = "blur(6px)";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: REVEAL_BLUR },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: DURATION.base, ease: EASE_ENTRANCE },
    transitionEnd: { filter: "none", transform: "none" },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0, filter: REVEAL_BLUR },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: DURATION.slow, ease: EASE_ENTRANCE },
    transitionEnd: { filter: "none" },
  },
};

/** Sequences children so groups never enter all at once (§4.1). */
export function staggerContainer(
  staggerChildren = 0.09,
  delayChildren = 0,
): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren, delayChildren } },
  };
}
