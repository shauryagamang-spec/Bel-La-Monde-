"use client";
import { motion, type Variants } from "motion/react";
import { DURATION, EASE_ENTRANCE, REVEAL_BLUR } from "@/lib/motion";

/** Fade-rise-and-focus once on scroll into view (§4.2 scroll-triggered) — the
 *  blur→sharp settle matches the route-enter transition sitewide. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  amount = 0.3,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
  once?: boolean;
}) {
  const variants: Variants = {
    hidden: { opacity: 0, y, filter: REVEAL_BLUR },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: DURATION.base, ease: EASE_ENTRANCE, delay },
      // Drop the filter/transform once settled (see lib/motion.ts) — unless the
      // reveal can replay, in which case it must keep animatable values.
      ...(once ? { transitionEnd: { filter: "none", transform: "none" } } : {}),
    },
  };
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
