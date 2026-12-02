"use client";
import { motion } from "motion/react";
import { fadeUp, staggerContainer } from "@/lib/motion";

/**
 * Scroll-reveal stagger for card grids — the container fades its children in one
 * after another as it enters view. Performance-safe: transform + opacity only,
 * fires ONCE (`viewport.once`) via IntersectionObserver, so nothing animates
 * off-screen or re-runs. Reduced-motion is honoured globally (MotionConfig).
 *
 * Put the grid classes on <StaggerGrid> and wrap each card in <StaggerItem> with
 * the card's own classes — StaggerItem becomes the grid cell (no extra wrapper).
 * To revert a section, swap <StaggerGrid>/<StaggerItem> back to plain <div>s.
 */
export function StaggerGrid({
  children,
  className,
  stagger = 0.09,
  amount = 0.2,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer(stagger)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
