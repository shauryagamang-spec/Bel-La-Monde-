"use client";
import { useEffect } from "react";

/**
 * Pauses everything that loops forever while it's off screen.
 *
 * The site has several infinite loops — the rooms / experiences / testimonial
 * marquees, the concierge glow, the river currents, the map-pin pulse — plus
 * autoplaying background videos. Browsers keep ticking (and Safari keeps
 * compositing) those even when you've scrolled far past them, so every scroll
 * frame paid for animations nobody could see.
 *
 * One shared IntersectionObserver (not one per component) watches them all:
 *   - CSS loops get `data-offscreen`, which globals.css maps to
 *     `animation-play-state: paused`;
 *   - <video autoplay> is paused/resumed (decode + blending stop too).
 * A MutationObserver picks up elements that mount later (client islands, route
 * changes), so no component needs to opt in.
 */
const LOOP_SELECTOR = [
  ".rooms-marquee",
  ".exp-marquee",
  ".testi-marquee",
  ".voices-marquee",
  ".concierge-glow",
  ".river-currents",
  ".reach-pulse",
  "video[autoplay]",
  "[data-pause-offscreen]",
].join(",");

export function OffscreenPause() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const seen = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (el instanceof HTMLVideoElement) {
            if (e.isIntersecting) {
              if (el.paused) el.play().catch(() => {});
            } else if (!el.paused) {
              el.pause();
            }
          } else if (e.isIntersecting) {
            el.removeAttribute("data-offscreen");
          } else {
            el.setAttribute("data-offscreen", "");
          }
        }
      },
      // A little head-start so loops are already running as they scroll in.
      { rootMargin: "200px 0px" },
    );

    const scan = () => {
      document.querySelectorAll(LOOP_SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };

    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      setTimeout(() => {
        queued = false;
        scan();
      }, 120);
    });

    scan();
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
  return null;
}
