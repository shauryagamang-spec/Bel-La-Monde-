"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { GuestVoice } from "@/content/socialProof";

const HOLD_MS = 7000;

/**
 * "Spotlight" testimonial layout — one large quote at a time on a dark field.
 *
 * Auto-advances every 7 s, but only while the section is on screen
 * (IntersectionObserver), the tab is visible, and the visitor isn't hovering or
 * focused inside it; reduced-motion users get manual controls only. The brass
 * progress bar is a CSS keyframe re-keyed per slide (no JS per frame). Quote
 * swaps are a motion/react blur crossfade (opacity + filter + transform only).
 */
export function VoicesSpotlight({
  eyebrow,
  title,
  intro,
  voices,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  voices: GuestVoice[];
}) {
  const [i, setI] = useState(0);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const n = voices.length;
  const playing = inView && !held && !reduced && n > 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (document.visibilityState === "visible") setI((x) => (x + 1) % n);
    }, HOLD_MS);
    return () => clearTimeout(t);
  }, [playing, i, n]);

  const go = (d: number) => setI((x) => (x + d + n) % n);
  const v = voices[i];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-forest-950 py-20 text-ivory md:py-28"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false);
      }}
    >
      {/* Soft brass glow behind the quote — static, no animation cost. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/2 size-[42rem] -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(176,141,87,0.14), transparent 68%)",
        }}
      />
      <Container>
        <div className="relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="flex flex-col">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              intro={intro}
              tone="light"
            />
            <div className="mt-10 flex items-center gap-3 lg:mt-auto">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="grid size-11 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-brass hover:text-brass-300"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="grid size-11 place-items-center rounded-full border border-ivory/20 text-ivory/80 transition-colors hover:border-brass hover:text-brass-300"
              >
                <ArrowRight className="size-4" />
              </button>
              <span className="ml-3 font-display text-lg tabular-nums text-ivory/60">
                {String(i + 1).padStart(2, "0")}
                <span className="mx-1.5 text-ivory/30">/</span>
                {String(n).padStart(2, "0")}
              </span>
            </div>
          </div>

          <figure className="relative m-0 min-h-[20rem] rounded-2xl border border-ivory/10 bg-ivory/[0.04] p-8 sm:p-12">
            <Quote
              aria-hidden
              className="size-10 -scale-x-100 fill-brass/80 text-brass/80"
              strokeWidth={0}
            />
            <div aria-live={playing ? "off" : "polite"}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transitionEnd: { filter: "none" },
                  }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <blockquote className="m-0 mt-6 font-display text-[1.7rem] font-medium leading-[1.22] tracking-[-0.015em] text-ivory sm:text-[2.15rem]">
                    {v.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ivory/55">
                    <span>{v.stay}</span>
                    {v.where && (
                      <>
                        <span aria-hidden className="h-px w-5 bg-brass/60" />
                        <span className="text-brass-300">{v.where}</span>
                      </>
                    )}
                  </figcaption>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Autoplay progress — CSS keyframe, re-keyed per slide; paused state
                simply freezes it. */}
            <div className="absolute inset-x-8 bottom-6 h-px bg-ivory/10 sm:inset-x-12">
              <span
                key={`${i}-${playing}`}
                className="voices-progress block h-full origin-left bg-brass"
                style={{
                  animationDuration: `${HOLD_MS}ms`,
                  animationPlayState: playing ? "running" : "paused",
                  transform: playing ? undefined : "scaleX(0)",
                }}
              />
            </div>
            <p className="absolute right-8 top-8 text-[0.55rem] uppercase tracking-[0.28em] text-ivory/30 sm:right-12">
              Sample quote
            </p>
          </figure>
        </div>
      </Container>
    </section>
  );
}
