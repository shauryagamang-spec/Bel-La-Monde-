"use client";
import { useEffect, useRef } from "react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { Reveal } from "@/components/primitives/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * NH-8 · LOBBY FILM — the decor moment straight after the arrival hero.
 * Shot at 100 fps and conformed to 25 fps (4× slow motion), graded warm,
 * 1080×1350 H.264, muted loop with a poster. Plays only while on screen;
 * reduced-motion visitors get the still poster.
 */
export function Nh8DecorFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <Section className="relative overflow-clip bg-forest-950 text-ivory">
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(176,141,87,0.16), transparent 68%)",
        }}
      />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div className="max-w-md">
            <p className="eyebrow text-brass-300">The lobby</p>
            <h2 className="mt-5 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-ivory">
              Lit before you land.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ivory/70">
              Strands of light over a table of fresh florals, marble underfoot.
              It is the first thing you see when the doors open, and the moment
              the highway starts to feel far away.
            </p>
            <p className="mt-8 text-[0.62rem] uppercase tracking-[0.28em] text-ivory/45">
              Filmed at Bellamonde NH-8
            </p>
          </div>
          <Reveal className="relative mx-auto w-full max-w-[34rem] overflow-hidden rounded-2xl ring-1 ring-ivory/10 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)]">
            <video
              ref={ref}
              className="block aspect-[4/5] h-auto w-full object-cover"
              src="/media/nh8/nh8-lobby-film.mp4"
              poster="/media/nh8/nh8-lobby-poster.webp"
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Slow film of the NH-8 lobby: a chandelier of light strands above a table of white and lilac florals"
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
