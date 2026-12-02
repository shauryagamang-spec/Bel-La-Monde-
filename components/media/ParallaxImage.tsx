"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Full-bleed background image that drifts slower than the page on scroll
 * (parallax). The image is oversized (180% tall) so the ±20% drift never reveals
 * an edge.
 *
 * PERF — two engines, best one wins:
 *  1. CSS scroll-driven animation (Chrome/Edge 115+, Safari 26+): the wrapper
 *     publishes a named view-timeline (`.parallax-frame`) and the inner layer
 *     animates against it (`.parallax-layer`). The browser maps scroll position
 *     → transform on the COMPOSITOR thread: zero JavaScript per frame, and the
 *     image can never lag the page by a frame (the old source of jitter).
 *     Requires ancestors to use `overflow: clip`, not `hidden` — `hidden` makes
 *     an element a scroll container and silently detaches the timeline.
 *  2. Fallback (older browsers): the original Motion `useScroll` version, kept
 *     in sync with Lenis via the shared frame loop (LenisProvider).
 * Reduced-motion users get a still image either way.
 */
export function ParallaxImage({
  src,
  alt = "",
  className,
}: {
  src: string;
  alt?: string;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  // SSR + first paint assume CSS support (no hook cost); switch to the JS
  // engine only if this browser can't do scroll timelines.
  const [cssEngine, setCssEngine] = useState(true);
  useEffect(() => {
    setCssEngine(
      typeof CSS !== "undefined" &&
        CSS.supports("animation-timeline: view()") &&
        CSS.supports("view-timeline-name: --a"),
    );
  }, []);

  if (!cssEngine && !reduced) {
    return <ParallaxImageJs src={src} alt={alt} className={className} />;
  }

  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden",
        !reduced && "parallax-frame",
        className,
      )}
    >
      <div
        className={cn(
          "absolute -top-[40%] left-0 h-[180%] w-full",
          !reduced && "parallax-layer",
        )}
      >
        <Img src={src} alt={alt} />
      </div>
    </div>
  );
}

function ParallaxImageJs({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden", className)}>
      <motion.div
        style={{ y }}
        className="absolute -top-[40%] left-0 h-[180%] w-full will-change-transform"
      >
        <Img src={src} alt={alt} />
      </motion.div>
    </div>
  );
}

function Img({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      draggable={false}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
    />
  );
}
