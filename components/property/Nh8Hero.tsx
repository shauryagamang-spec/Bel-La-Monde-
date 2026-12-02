"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { animate, stagger, type AnimationSequence } from "motion/react";
import { MapPin, MessageCircle } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { Property } from "@/content/properties";

/**
 * NH-8 — "ARRIVAL ROW" HERO, ported from a GSAP "Steelworks reveal" reference
 * into motion/react. A brass loading bar fills and empties, the dark overlay
 * wipes upward, five tilted plates glide in from off-screen into a centred row —
 * then the outer four fly apart and the CENTRE plate expands to the full-bleed
 * hero (the journey arrives, the calm one stays: very NH-8). Headline and CTA
 * lines rise out of masks to finish.
 *
 * Same safety rails as the other bespoke intros: reduced-motion skips straight
 * to the settled hero, a CSS safety fade can never trap the page, the overlay is
 * portalled to <body> (the route-enter transform would otherwise trap it), and
 * the global brass Preloader is skipped on /nh8. Plates are licensed
 * placeholders — SLOT: swap for the property's own five arrival moments.
 */

const HOP = [0.9, 0, 0.1, 1] as [number, number, number, number];
const GLIDE = [0.8, 0, 0.2, 1] as [number, number, number, number];
const OUT = [0.215, 0.61, 0.355, 1] as [number, number, number, number];
const ROTATIONS = [-15, 5, -7.5, 10, -2.5];

const HEADLINE = [
  "Minutes off the airport road.",
  "A world away by the time",
  "your bags are down.",
];

// Five arrival moments, in the order a guest lives them: the gate, the key,
// the evening (centre plate, becomes the full-bleed backdrop), the ballroom,
// and the room where the bags finally go down. Photos: NH-8 shoot, graded warm.
// The centre plate carries the decor film (Orchid Hall wedding, dusk to night:
// chandelier, mandap, aisle, arch, courtyard, fountain) with its first frame as
// the poster, so the intro shows a still and the backdrop comes alive once open.
const PLATES: ({ img: string; video?: string } | { grad: string })[] = [
  { img: "/media/nh8/hero-arrival-facade.webp" },
  { img: "/media/nh8/hero-checkin.webp" },
  {
    // Centre plate: becomes the hero backdrop.
    img: "/media/nh8/nh8-decor-hero-poster.webp",
    video: "/media/nh8/nh8-decor-hero.mp4",
  },
  { img: "/media/nh8/hero-ballroom.webp" },
  { img: "/media/nh8/hero-room.webp" },
];

export function Nh8Hero({ property, wa }: { property: Property; wa: string }) {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      return;
    }
    if (!mounted || !rootRef.current) return;
    let cancelled = false;
    document.documentElement.style.overflow = "hidden";

    const release = () => {
      document.documentElement.style.overflow = "";
      requestAnimationFrame(() =>
        requestAnimationFrame(() => window.dispatchEvent(new Event("resize"))),
      );
    };
    const finish = () => {
      if (cancelled) return;
      release();
      setDone(true);
    };

    const plates = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>(".nh-plate"),
    );
    const bar = document.querySelector<HTMLElement>(".nh-bar");
    if (plates.length !== 5 || !bar) {
      finish();
      return;
    }

    // Geometry (mirrors the reference): a row of 5 plates at 0.2 scale.
    const W = window.innerWidth;
    const scale = 0.2;
    const gap = Math.max(24, W * 0.03);
    const sw = W * scale;
    const rowW = sw * 5 + gap * 4;
    const cx0 = (W - rowW) / 2;
    const offX0 = cx0 - W * 1.3;
    const centered = plates.map(
      (_, i) => cx0 + i * (sw + gap) + sw / 2 - W / 2,
    );
    const offscreen = plates.map(
      (_, i) => offX0 + i * (sw + gap) + sw / 2 - W / 2,
    );

    // Hand every transform to motion up front (duration 0) so later tweens
    // compose x/rotate/scale instead of clobbering each other.
    plates.forEach((el, i) =>
      animate(
        el,
        {
          x: offscreen[i],
          rotate: ROTATIONS[i],
          scale,
          borderRadius: "2.5rem",
        },
        { duration: 0 },
      ),
    );

    const run = async () => {
      // 1 · loading bar fills…
      await animate(bar, { scaleX: 1 }, { duration: 1.4, ease: GLIDE });
      if (cancelled) return;
      bar.style.transformOrigin = "right center";

      // 2 · …empties, overlay wipes, the row glides in, spreads, centre expands,
      //     lines rise — one timed sequence (offsets mirror the reference).
      const seq: AnimationSequence = [
        [bar, { scaleX: 0 }, { duration: 1.25, ease: HOP, at: 0 }],
        [
          ".nh-overlay",
          { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" },
          { duration: 1, ease: HOP, at: 0.75 },
        ],
      ];
      plates.forEach((el, i) =>
        seq.push([
          el,
          { x: centered[i] },
          { duration: 1.5, ease: GLIDE, at: 0.775 + i * 0.05 },
        ]),
      );
      // spread — sides exit, centre takes the frame
      [plates[0], plates[1]].forEach((el) =>
        seq.push([el, { x: -W * 1.1 }, { duration: 1.5, ease: GLIDE, at: 2.6 }]),
      );
      [plates[3], plates[4]].forEach((el) =>
        seq.push([el, { x: W * 1.1 }, { duration: 1.5, ease: GLIDE, at: 2.6 }]),
      );
      seq.push([
        plates[2],
        { x: 0, scale: 1, rotate: 0, borderRadius: "0rem" },
        { duration: 1.5, ease: GLIDE, at: 2.6 },
      ]);
      seq.push([
        ".nh-line",
        { y: "0%" },
        { duration: 1, delay: stagger(0.1), ease: OUT, at: 3.5 },
      ]);
      await animate(seq);
      finish();
    };
    run();

    // Never trap the page.
    const safety = setTimeout(finish, 8500);
    return () => {
      cancelled = true;
      clearTimeout(safety);
      document.documentElement.style.overflow = "";
    };
  }, [reduced, mounted]);

  const running = !reduced && !done;

  return (
    <section
      ref={rootRef}
      className="nh8-root relative isolate h-[100svh] overflow-hidden bg-forest-950 text-ivory"
      data-intro={running ? "run" : "done"}
    >
      {/* The five plates. Centre (index 2) ends full-bleed. */}
      {PLATES.map((p, i) => (
        <div
          key={i}
          aria-hidden
          className={`nh-plate absolute inset-0 overflow-hidden will-change-transform ${
            i === 2 ? "z-[1]" : "z-0"
          }`}
        >
          {"img" in p && p.video && !reduced ? (
            <video
              src={p.video}
              poster={p.img}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover"
            />
          ) : "img" in p ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.img}
              alt=""
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className={`h-full w-full ${p.grad}`} />
          )}
        </div>
      ))}

      {/* Legibility scrim over the settled hero */}
      <div
        aria-hidden
        className="absolute inset-0 z-[2] bg-gradient-to-t from-forest-950/85 via-forest-950/25 to-forest-950/30"
      />

      {/* Content — masked lines rise once the centre plate owns the frame */}
      <div className="absolute inset-0 z-[3] flex flex-col justify-end px-6 pb-16 pt-24 md:px-10 md:pb-20">
        <p className="nh-line-mask">
          <span className="nh-line flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.32em] text-brass-300">
            <MapPin className="size-3.5" /> {property.location}
          </span>
        </p>
        <h1
          className="mt-5 max-w-4xl font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.02em] text-ivory"
          aria-label={HEADLINE.join(" ")}
        >
          {HEADLINE.map((line) => (
            <span key={line} className="nh-line-mask">
              <span className="nh-line">{line}</span>
            </span>
          ))}
        </h1>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="nh-line-mask">
            <span className="nh-line">
              <a
                href="#book"
                className="inline-block rounded-sm bg-brass px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-forest-950 transition-colors hover:bg-brass-400"
              >
                Check availability
              </a>
            </span>
          </span>
          <span className="nh-line-mask">
            <span className="nh-line">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-ivory/25 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:border-brass hover:text-brass-300"
              >
                <MessageCircle className="size-4" /> Enquire
              </a>
            </span>
          </span>
        </div>
      </div>

      {/* Preloader overlay — portalled past the route-enter stacking trap. */}
      {mounted &&
        running &&
        createPortal(
          <div className="nh-overlay" aria-hidden>
            <div className="nh-bar" />
          </div>,
          document.body,
        )}
    </section>
  );
}
