"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Logo preloader shown on open — the white "Bel-la Mondè" mark fades and sharpens
 * in, a brass line draws beneath it, then the panel lifts to reveal the hero.
 * Timer-driven so it always dismisses (even with throttled rAF), and the CSS
 * carries a 4s safety fade so it never traps content if JS stalls.
 *
 * Skipped on routes that run their own bespoke intro — the group home ("/",
 * horizon-peel) and Cinderella Farms (capsule preloader) — so two loaders never
 * stack.
 */
const OWN_INTRO = new Set(["/", "/cinderella-farms", "/nh8"]);

// The preloader belongs to the FIRST (hard) load only. It lives in the
// persistent root layout, so without this flag a client-side navigation off a
// bespoke-intro route would re-fire the effect — replaying the loader (or
// silently freezing scroll for ~2.6s) over an in-app navigation.
let playedThisLoad = false;

export function Preloader() {
  const pathname = usePathname();
  const skip = OWN_INTRO.has(pathname);
  const [state, setState] = useState<"in" | "out" | "done">("in");

  useEffect(() => {
    if (playedThisLoad || skip) {
      playedThisLoad = true; // a skipped first route still consumes the slot
      setState("done");
      return;
    }
    playedThisLoad = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const outAt = reduce ? 450 : 1750;
    const doneAt = outAt + 900;

    document.documentElement.style.overflow = "hidden";
    const t1 = setTimeout(() => setState("out"), outAt);
    const t2 = setTimeout(() => {
      setState("done");
      document.documentElement.style.overflow = "";
      // The page is scrollable again — nudge scroll-linked components (the home
      // hero's Framer useScroll, and Lenis) to re-measure. Without this, on first
      // load they keep the metrics taken while scroll was locked and the hero
      // won't track scroll. Client-side navigation has no preloader, so it works
      // there already.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => window.dispatchEvent(new Event("resize"))),
      );
    }, doneAt);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.documentElement.style.overflow = "";
    };
  }, [skip]);

  if (skip || state === "done") return null;

  return (
    <div className="preloader" data-state={state} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/logo.png"
        alt="Bel-la Mondè Riverside"
        className="preloader__logo"
      />
      <span className="preloader__line" />
    </div>
  );
}
