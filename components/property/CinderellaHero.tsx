"use client";
import { Fragment, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { animate, stagger } from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { EASE_ENTRANCE } from "@/lib/motion";
import type { Property } from "@/content/properties";
import { mediaFor } from "@/content/propertyMedia";

/**
 * CINDERELLA FARMS — "capsule" preloader → rounded hero reveal.
 *
 * Ported from a GSAP reference into the site's stack (motion/react): a pill
 * progress bar fills while a logo slides in char-by-char, then a capsule-shaped
 * mask scales up to reveal a rounded hero card — the backdrop Ken-Burns settles
 * (1.5 → 1), a drifting smoke video blends over it, and the title/subtitle/
 * description rise char- and line-by-line out of masks. Honours reduced-motion
 * (skips straight to the revealed hero) and can't trap the page (finished promise
 * + CSS safety fade). The preloader is portalled to <body> to clear the page's
 * transform/filter `.route-enter` stacking context (it would otherwise sit under
 * the nav). The global brass Preloader is skipped on /cinderella-farms.
 *
 * The backdrop is the estate's own photograph (content/propertyMedia.ts).
 */
const OUT = EASE_ENTRANCE; // [0.16, 1, 0.3, 1]
const INOUT = [0.83, 0, 0.17, 1] as [number, number, number, number];

const SUBTITLE = ["A private estate,", "yours for", "the day."];
const DESC =
  "A walled farmhouse in Chandbagh — lawns, light and the whole place given over to your celebration.";
const FOOTER = [
  "Cinderella Farms — a private walled",
  "estate in Chandbagh, New Delhi.",
];
const HERO = mediaFor("cinderella-farms")?.hero;

export function CinderellaHero({ property }: { property: Property }) {
  const reduced = usePrefersReducedMotion();
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      return;
    }
    if (!mounted) return; // wait for the portalled preloader to exist
    let cancelled = false;
    document.documentElement.style.overflow = "hidden";

    const release = () => {
      document.documentElement.style.overflow = "";
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          window.dispatchEvent(new Event("resize")),
        ),
      );
    };

    const controls = animate([
      [".ch-progress", { scale: 1 }, { at: 0.3, duration: 0.7, ease: OUT }],
      [
        ".ch-logo .ch-inline-char",
        { x: "0%" },
        { at: 0.35, duration: 0.8, delay: stagger(0.05), ease: INOUT },
      ],
      [
        ".ch-footer .ch-reveal-line",
        { y: "0%" },
        { at: 0.65, duration: 0.7, delay: stagger(0.1), ease: INOUT },
      ],
      [".ch-bar", { scaleX: 1 }, { at: 0.65, duration: 1.9, ease: OUT }],
      // out
      [
        ".ch-logo .ch-inline-char",
        { x: "-100%" },
        { at: 2.7, duration: 0.7, delay: stagger(0.05), ease: INOUT },
      ],
      [
        ".ch-footer .ch-reveal-line",
        { y: "-115%" },
        { at: 2.75, duration: 0.5, delay: stagger(0.1), ease: INOUT },
      ],
      [".ch-progress", { opacity: 0 }, { at: 2.8, duration: 0.6, ease: OUT }],
      // reveal
      [".ch-mask", { scale: 7 }, { at: 2.7, duration: 2.4, ease: OUT }],
      [".ch-bg", { scale: 1 }, { at: 2.8, duration: 2.4, ease: OUT }],
      [
        ".ch-title .ch-inline-char",
        { y: "0%" },
        { at: 3.4, duration: 0.9, delay: stagger(0.045), ease: OUT },
      ],
      [
        ".ch-bottom .ch-reveal-line",
        { y: "0%" },
        { at: 3.8, duration: 0.9, delay: stagger(0.1), ease: OUT },
      ],
    ]);

    Promise.resolve(controls.finished ?? controls).then(() => {
      if (cancelled) return;
      release();
      setDone(true);
    });

    const safety = setTimeout(() => {
      if (cancelled) return;
      release();
      setDone(true);
    }, 6500);

    return () => {
      cancelled = true;
      clearTimeout(safety);
      document.documentElement.style.overflow = "";
      controls.stop?.();
    };
  }, [reduced, mounted]);

  const running = !reduced && !done;

  return (
    <section className="ch-root ch-hero" data-intro={running ? "run" : "done"}>
      <div className="ch-shell">
        <div
          className="ch-bg"
          role={HERO ? "img" : undefined}
          aria-label={HERO?.alt}
          style={{
            backgroundImage: HERO ? `url(${HERO.src})` : undefined,
            backgroundPosition: HERO?.position,
          }}
        />
        {!reduced && (
          // eslint-disable-next-line jsx-a11y/media-has-caption
          <video
            className="ch-smoke"
            src="/media/cinderella-smoke.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden
          />
        )}
        <div className="ch-copy">
          <h1 className="ch-title" aria-label={property.name}>
            <CharsByWord text={property.name} />
          </h1>
          <div className="ch-bottom">
            <h2 className="ch-subtitle" aria-label={SUBTITLE.join(" ")}>
              <Lines lines={SUBTITLE} />
            </h2>
            <p className="ch-desc" aria-label={DESC}>
              <Lines lines={[DESC]} />
            </p>
          </div>
        </div>
      </div>

      {mounted &&
        running &&
        createPortal(
          <div className="ch-preloader" aria-hidden>
            <div className="ch-mask" />
            <div className="ch-progress">
              <div className="ch-bar" />
              <div className="ch-logo">
                <h1>
                  <Chars text="Cinderella" />
                </h1>
              </div>
            </div>
            <div className="ch-content">
              <div className="ch-footer">
                <p>
                  <Lines lines={FOOTER} />
                </p>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}

/* Single-word char split (logo). */
function Chars({ text }: { text: string }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i} className="ch-inline-mask">
          <span className="ch-inline-char">{c === " " ? " " : c}</span>
        </span>
      ))}
    </>
  );
}

/* Multi-word char split that still wraps between words (hero title). */
function CharsByWord({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="ch-word">
            {[...w].map((c, ci) => (
              <span key={ci} className="ch-inline-mask">
                <span className="ch-inline-char">{c}</span>
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </>
  );
}

/* Line masks (footer, subtitle, description). */
function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((ln, i) => (
        <span key={i} className="ch-line-mask">
          <span className="ch-reveal-line">{ln}</span>
        </span>
      ))}
    </>
  );
}
