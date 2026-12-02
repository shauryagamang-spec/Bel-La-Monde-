"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { animate, stagger } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";
import { Container } from "@/components/primitives/Container";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { EASE_ENTRANCE } from "@/lib/motion";
import { groupBrand } from "@/content/properties";
import { cn } from "@/lib/utils";

/**
 * HORIZON-PEEL INTRO for the centralised (group) home.
 *
 * A cream curtain in two halves covers the viewport with the BELLA·MONDE mark
 * centred. On load: the mark fades in and its letter-spacing snaps tight, then
 * the curtain PEELS — top half slides up, bottom half slides down — to reveal the
 * full-bleed backdrop (which settles from 1.15 → 1), and the hero copy rises
 * word-by-word out of overflow-hidden masks. Rebuilt from a GSAP reference in the
 * site's own stack (motion/react), so it shares the brand tokens, honours
 * reduced-motion, and can never trap the page (JS `finished` + a CSS safety fade).
 *
 * The curtain is PORTALLED to <body>: the page content is wrapped in a
 * transform+filter `.route-enter` element (app/template.tsx) that would otherwise
 * trap a `fixed` child in its stacking context, below the nav. The timeline uses
 * the document-scoped `animate` so it still drives both the portalled curtain and
 * the in-section hero elements. The global brass Preloader is skipped on "/".
 */

const EASE_OUT = EASE_ENTRANCE; // [0.16, 1, 0.3, 1]
const EASE_INOUT = [0.65, 0, 0.35, 1] as [number, number, number, number];
const EASE_IN = [0.55, 0, 0.85, 0] as [number, number, number, number];

const SUB =
  "A family of luxury resorts — riversides, retreats and celebration venues across North India.";

// ?v= busts browser/CDN caches when the film is re-cut — bump it with each new
// encode (v4: 7.0–151.3 s with sound; v2 was the full film from 0 s).
const HERO_VIDEO = "/media/group-hero.mp4?v=4";
const HERO_POSTER = "/media/group-hero-poster.jpg?v=4";

export function GroupHero() {
  const reduced = usePrefersReducedMotion();
  const [done, setDone] = useState(false);
  // The film autoplays muted (browsers block autoplay with sound); the visitor
  // turns the soundtrack on with the toggle — a click is the gesture that lets
  // audio play.
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    if (!next && v.paused) v.play().catch(() => {});
    setMuted(next);
  };
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      return;
    }
    // Hold the animation until the portalled curtain is in the DOM.
    if (!mounted) return;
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
      [".gh-mark", { opacity: 1 }, { duration: 0.6, at: 0.25, ease: EASE_OUT }],
      [
        ".gh-mark",
        { letterSpacing: "0.04em" },
        { duration: 0.7, at: 1.1, ease: EASE_INOUT },
      ],
      [
        ".gh-half-top",
        { y: "-100%" },
        { duration: 1.3, at: 2.0, ease: EASE_INOUT },
      ],
      [
        ".gh-half-bot",
        { y: "100%" },
        { duration: 1.3, at: 2.0, ease: EASE_INOUT },
      ],
      [
        ".gh-mark",
        { opacity: 0, scale: 0.96 },
        { duration: 0.5, at: 2.15, ease: EASE_IN },
      ],
      [".gh-bg", { scale: 1 }, { duration: 1.5, at: 2.0, ease: EASE_OUT }],
      [".gh-shell", { opacity: 1 }, { duration: 0.6, at: 2.9, ease: EASE_OUT }],
      [
        ".gh-word",
        { y: "0%" },
        { duration: 0.8, at: 3.0, delay: stagger(0.06), ease: EASE_OUT },
      ],
      [
        ".gh-cta",
        { opacity: 1, y: 0 },
        { duration: 0.6, at: 3.25, ease: EASE_OUT },
      ],
    ]);

    Promise.resolve(controls.finished ?? controls).then(() => {
      if (cancelled) return;
      release();
      setDone(true);
    });

    // Safety: never keep the curtain past ~5s if the timeline stalls.
    const safety = setTimeout(() => {
      if (cancelled) return;
      release();
      setDone(true);
    }, 5000);

    return () => {
      cancelled = true;
      clearTimeout(safety);
      document.documentElement.style.overflow = "";
      controls.stop?.();
    };
  }, [reduced, mounted]);

  // Initial hidden states apply only during the intro; once `done`, we clear them
  // so React falls back to the visible CSS defaults (no post-reveal flash).
  const hidden = !reduced && !done;

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-forest-950 text-ivory">
      {/* ── Backdrop (revealed by the peel): the group film, looping muted.
          Web cut of Longvid\BellamondeHotels.mp4, 7.0–151.3 s — skips the logo
          intro and the end card so no burned-in titles sit under the hero copy.
          Reduced motion gets the poster frame as a still. ── */}
      <div className="absolute inset-0 z-0">
        <div
          className="gh-bg absolute inset-0 origin-center"
          style={hidden ? { transform: "scale(1.15)" } : undefined}
        >
          {reduced ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={HERO_POSTER}
              alt=""
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              autoPlay
              muted={muted}
              loop
              playsInline
              preload="auto"
              poster={HERO_POSTER}
              aria-hidden="true"
            >
              <source src={HERO_VIDEO} type="video/mp4" />
            </video>
          )}
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-forest-950/75 via-forest-950/45 to-forest-950/90"
        />
      </div>

      {/* ── Hero copy (rises out of masks after the peel) ── */}
      <div
        className="gh-shell absolute inset-0 z-10 flex flex-col items-center justify-end pb-[16vh] text-center md:pb-[15vh]"
        style={hidden ? { opacity: 0 } : undefined}
      >
        <Container className="flex flex-col items-center">
          {/* The brand lockup — wordmark over descriptor, like the nav but at
              hero scale, so the page leads with the name. */}
          <h1 className="font-display text-[clamp(3.25rem,10vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.03em] text-ivory">
            <MaskWords text={groupBrand.name} hidden={hidden} />
          </h1>
          <p className="mt-4 text-[0.7rem] uppercase tracking-[0.5em] text-brass-300">
            <MaskWords text={groupBrand.descriptor} hidden={hidden} />
          </p>
          <p className="mt-7 max-w-xl font-sans text-lg leading-relaxed text-ivory/80 sm:text-xl">
            <MaskWords text={SUB} hidden={hidden} />
          </p>
          <Link
            href="#properties"
            className="gh-cta mt-10 rounded-sm bg-brass px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-forest-950 transition-colors hover:bg-brass-400"
            style={
              hidden ? { opacity: 0, transform: "translateY(12px)" } : undefined
            }
          >
            Explore our properties
          </Link>
        </Container>
        <span className="mt-12 text-[0.58rem] uppercase tracking-[0.34em] text-ivory/45">
          Six destinations
        </span>
      </div>

      {/* ── Sound toggle — fades in with the hero copy. Desktop: a labelled
          pill bottom-left on the nav's left edge. Phones: an icon button
          level with the WhatsApp bubble (bottom-24, 56px), above the fixed
          "Check availability" bar. ── */}
      {!reduced && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 pb-[100px] transition-opacity duration-700 md:pb-8"
          style={hidden ? { opacity: 0 } : undefined}
        >
          <Container>
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={!muted}
              aria-label={muted ? "Turn the film's sound on" : "Turn the film's sound off"}
              className="pointer-events-auto inline-flex size-12 items-center justify-center gap-2.5 rounded-full border border-ivory/25 bg-forest-950/35 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-ivory/85 backdrop-blur-sm transition-colors hover:border-brass hover:text-brass-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass md:size-auto md:px-4 md:py-2.5"
            >
              {muted ? (
                <VolumeX className="size-5 md:size-4" strokeWidth={1.6} aria-hidden />
              ) : (
                <Volume2 className="size-5 md:size-4" strokeWidth={1.6} aria-hidden />
              )}
              <span className="hidden md:inline">
                {muted ? "Sound on" : "Sound off"}
              </span>
            </button>
          </Container>
        </div>
      )}

      {/* ── The cream curtain, PORTALLED to <body> to clear route-enter's
          stacking context. Unmounts when the intro finishes. ── */}
      {mounted &&
        hidden &&
        createPortal(
          <div className="gh-curtain" aria-hidden>
            <span className="gh-half gh-half-top" />
            <span className="gh-half gh-half-bot" />
            <div className="gh-mark">
              <span>Bella</span>
              <span className="gh-dot" />
              <span>Monde</span>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}

/** Splits text into words, each rising out of its own overflow-hidden mask. */
function MaskWords({ text, hidden }: { text: string; hidden: boolean }) {
  const words = text.split(" ");
  return (
    <span className="align-bottom">
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
            <span
              className={cn("gh-word inline-block will-change-transform")}
              style={hidden ? { transform: "translateY(110%)" } : undefined}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}
