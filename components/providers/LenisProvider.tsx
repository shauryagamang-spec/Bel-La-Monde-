"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { MotionConfig, cancelFrame, frame } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Site-wide smooth scroll (§4.2). Mounted once at the root so it preserves
 * sticky nav, anchor links and IntersectionObservers (Lenis runs on native scroll).
 * MotionConfig makes all Framer animations respect prefers-reduced-motion, and
 * Lenis itself is disabled entirely for those users.
 */

/**
 * On client-side navigation Next resets the window scroll, but Lenis still holds
 * the PREVIOUS page's animated/target scroll and writes it back on its next
 * frames — so a freshly opened page appears mid-scroll, past its hero. Hard-sync
 * Lenis (and the window) to the top on every pathname change, except when the
 * navigation targets an anchor (e.g. /occasions#weddings must still jump there).
 */
function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  useEffect(() => {
    const land = () => {
      const hash = window.location.hash;
      if (hash) {
        // Anchor navigation (e.g. /occasions#weddings): compute the target and
        // drive BOTH Lenis (so its internal target syncs and can't snap back)
        // and the native scroll. Id lookup, not querySelector: a crafted or
        // percent-encoded hash must neither throw nor act as a CSS selector.
        let el: HTMLElement | null = null;
        try {
          el = document.getElementById(decodeURIComponent(hash.slice(1)));
        } catch {
          /* malformed percent-encoding — treat as no target */
        }
        if (el) {
          const y = Math.max(
            0,
            el.getBoundingClientRect().top + window.scrollY - 72,
          );
          lenis?.scrollTo(y, { immediate: true, force: true });
          window.scrollTo(0, y);
        }
        return;
      }
      lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    };
    // Timed passes (timers, not rAF — they fire even in throttled tabs). The
    // first lands as soon as the new page is laid out; the later ones re-land
    // after the router's own late scroll handling, which otherwise wins the
    // race and dumps anchor navigations back at the top. Each pass re-measures,
    // so they're idempotent once the position is right — and the moment the
    // USER scrolls, all remaining passes are cancelled so nothing yanks the
    // page out from under them.
    const timers = [20, 300, 900].map((ms) => setTimeout(land, ms));
    const cancelRemaining = () => timers.forEach(clearTimeout);
    const opts: AddEventListenerOptions = { passive: true, once: true };
    window.addEventListener("wheel", cancelRemaining, opts);
    window.addEventListener("touchstart", cancelRemaining, opts);
    window.addEventListener("keydown", cancelRemaining, opts);
    return () => {
      cancelRemaining();
      window.removeEventListener("wheel", cancelRemaining);
      window.removeEventListener("touchstart", cancelRemaining);
      window.removeEventListener("keydown", cancelRemaining);
    };
  }, [pathname, lenis]);
  return null;
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const lenisRef = useRef<LenisRef>(null);

  // ONE clock for scroll + animation. By default Lenis runs its own rAF loop and
  // Motion runs another; their order inside a frame isn't guaranteed, so a
  // parallax layer could be computed from the PREVIOUS frame's scroll and land
  // one frame behind the page — the "jitter" you see on scroll-linked layers
  // (worst in Safari). Driving Lenis from Motion's frame loop (the pattern the
  // Lenis docs give for Motion) makes the scroll update first, then every
  // scroll-linked transform renders against it in the same frame.
  useEffect(() => {
    if (reduced) return;
    const update = (data: { timestamp: number }) => {
      lenisRef.current?.lenis?.raf(data.timestamp);
    };
    frame.update(update, true);
    return () => cancelFrame(update);
  }, [reduced]);

  const content = <MotionConfig reducedMotion="user">{children}</MotionConfig>;
  if (reduced) return content;
  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false, // driven by Motion's frame loop (above)
        // lerp = how much of the remaining distance is covered each frame.
        // 0.1 felt floaty/laggy (the page kept gliding ~0.5 s after the wheel
        // stopped, and stacked on macOS trackpad momentum); 0.15 keeps the
        // silk but lands where the hand stops. (`duration` is ignored when
        // lerp is set, so it's gone.)
        lerp: 0.15,
        smoothWheel: true,
        wheelMultiplier: 1,
        // Touch stays NATIVE (syncTouch off): phones already have perfect
        // momentum, and JS-smoothing touch is where jitter comes from.
        syncTouch: false,
        touchMultiplier: 1,
      }}
    >
      <ScrollReset />
      {content}
    </ReactLenis>
  );
}
