"use client";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/**
 * The universal Bellamonde transition — a 1px brass hairline that draws itself in
 * as it scrolls into view. Used as the section divider / heading accent sitewide;
 * it's the single strongest cross-property unifier, echoing the lit brass seam in
 * the group deck and the NH-8 hero.
 *
 * PERF: a one-shot draw (IntersectionObserver via `whileInView`, transform-only
 * scaleX, runs on the compositor) instead of a scroll-linked `useScroll` — there
 * are ~10 seams per page, and each scroll-linked one re-measured itself on every
 * scroll frame for an effect that only needs to happen once.
 *
 * `align="center"` draws out from the middle (a full-width divider); `align="left"`
 * draws left-to-right (a short accent above a heading). Fully drawn and static
 * under reduced motion.
 */
export function BrassSeam({
  className,
  align = "center",
}: {
  className?: string;
  align?: "center" | "left";
}) {
  const reduced = usePrefersReducedMotion();
  return (
    <div
      aria-hidden
      className={cn("relative h-px w-full overflow-hidden", className)}
    >
      <motion.div
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "h-full w-full",
          align === "left"
            ? "origin-left bg-gradient-to-r from-brass via-brass/70 to-transparent"
            : "origin-center bg-gradient-to-r from-transparent via-brass to-transparent",
        )}
      />
    </div>
  );
}
