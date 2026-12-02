"use client";
import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { MapPin, MessageCircle } from "lucide-react";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { MagneticButton } from "@/components/primitives/MagneticButton";
import { Reveal } from "@/components/primitives/Reveal";
import { Container } from "@/components/primitives/Container";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { EASE_ENTRANCE } from "@/lib/motion";
import type { HeroVariant, Property } from "@/content/properties";
import { mediaFor, type Photo } from "@/content/propertyMedia";

/**
 * The signature hero engine for Bellamonde property sites (NOT Riverside — that
 * keeps its bespoke ScrollExpandHero). Every hero here is built from the same six
 * layers — one idea, a real depth stack, entrance choreography, a scroll handoff,
 * an embedded quiet-brass CTA, and the craft layer (grain lives globally, motion
 * honours reduced-motion) — but each property leads with its own MEDIA MECHANIC:
 *
 *   depth    · a 3-plane parallax stack (the default).
 *   daynight · Blu/Chattarpur — one frame scrubbed empty-lawn → lit celebration.
 *   seam     · NH-8 — two panels, a lit brass seam widening the calm side.
 *   type     · Oodles — typography is the subject, imagery the texture.
 *
 * Every media plate is a labelled SLOT: drop the real film/photo plates in and the
 * choreography already runs. Copy comes straight from content/properties.ts; the
 * plates come from content/propertyMedia.ts (`hero`, plus `heroNight` for the
 * day→night scrub), falling back to `property.image`.
 */
export function PropertyHero({
  property,
  wa,
  variant = "depth",
}: {
  property: Property;
  wa: string;
  variant?: HeroVariant;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const media = mediaFor(property.slug);
  const heroSrc = media?.hero?.src ?? property.image;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Scroll handoff — the hero must DO something on first scroll.
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 1], [0.5, 0.82]);
  const contentStyle = reduced
    ? undefined
    : { y: contentY, opacity: contentOpacity };

  return (
    <section
      ref={ref}
      className="relative isolate min-h-[92svh] overflow-hidden bg-forest-950 text-ivory"
    >
      {/* ── Media layer (the signature mechanic) ──────────────────────────── */}
      {variant === "daynight" ? (
        <DayNightMedia
          day={media?.hero}
          night={media?.heroNight}
          progress={scrollYProgress}
          reduced={reduced}
        />
      ) : variant === "seam" ? (
        <SeamMedia progress={scrollYProgress} reduced={reduced} />
      ) : variant === "type" ? (
        <TypeMedia
          property={property}
          image={heroSrc}
          progress={scrollYProgress}
          reduced={reduced}
        />
      ) : (
        <DepthMedia
          image={heroSrc}
          alt={media?.hero?.alt}
          progress={scrollYProgress}
          reduced={reduced}
        />
      )}

      {/* ── Legibility scrim (deepens on scroll) ──────────────────────────── */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { opacity: scrimOpacity }}
        className="absolute inset-0 z-10 bg-gradient-to-t from-forest-950 via-forest-950/45 to-forest-950/10"
      />

      {/* ── Content ───────────────────────────────────────────────────────── */}
      {variant === "type" ? (
        <TypeContent
          property={property}
          image={heroSrc}
          wa={wa}
          style={contentStyle}
        />
      ) : (
        <BottomContent property={property} wa={wa} style={contentStyle} />
      )}

      {/* ── Scroll cue ────────────────────────────────────────────────────── */}
      <span className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 text-[0.58rem] uppercase tracking-[0.34em] text-ivory/45">
        Scroll
      </span>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Shared content — eyebrow + mask-reveal headline + tagline + quiet brass CTA */
/* -------------------------------------------------------------------------- */
function BottomContent({
  property,
  wa,
  style,
}: {
  property: Property;
  wa: string;
  style?: { y: MotionValue<number>; opacity: MotionValue<number> };
}) {
  return (
    <Container className="pointer-events-none relative z-20 flex min-h-[92svh] flex-col justify-end pb-24 md:pb-28">
      <motion.div style={style} className="pointer-events-auto max-w-3xl">
        <p className="flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.32em] text-brass-300">
          <MapPin className="size-3.5" />
          {property.location}
        </p>
        <AnimatedHeading
          as="h1"
          trigger="mount"
          delay={0.15}
          stagger={0.1}
          text={property.name}
          className="mt-5 font-display text-[clamp(2.75rem,9vw,7rem)] font-medium leading-[0.9] tracking-[-0.03em] text-ivory"
        />
        <Reveal delay={0.35}>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory/75">
            {property.tagline}
          </p>
        </Reveal>
        <Reveal delay={0.45}>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <HeroCtas wa={wa} />
          </div>
        </Reveal>
      </motion.div>
    </Container>
  );
}

/* Typographic hero — type is the subject; content is centred and oversized. */
function TypeContent({
  property,
  image,
  wa,
  style,
}: {
  property: Property;
  image?: string;
  wa: string;
  style?: { y: MotionValue<number>; opacity: MotionValue<number> };
}) {
  return (
    <Container className="pointer-events-none relative z-20 flex min-h-[92svh] flex-col items-center justify-center text-center">
      <motion.div style={style} className="pointer-events-auto flex flex-col items-center">
        <p className="flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.32em] text-brass-300">
          <MapPin className="size-3.5" />
          {property.location}
        </p>
        {/* The property's photo shows THROUGH the letterforms via
            background-clip:text (gradient until a photo is set). */}
        <h1
          className="mt-6 bg-clip-text font-display text-[clamp(3.5rem,15vw,12rem)] font-semibold uppercase leading-[0.82] tracking-[-0.03em] text-transparent"
          style={{
            backgroundImage: image
              ? `url(${image})`
              : "linear-gradient(115deg,var(--color-brass-300),var(--color-forest-300) 45%,var(--color-brass) 80%)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {property.name}
        </h1>
        <Reveal delay={0.35}>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/75">
            {property.tagline}
          </p>
        </Reveal>
        <Reveal delay={0.45}>
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
            <HeroCtas wa={wa} />
          </div>
        </Reveal>
      </motion.div>
    </Container>
  );
}

function HeroCtas({ wa }: { wa: string }) {
  return (
    <>
      <MagneticButton
        href="#book"
        className="bg-brass px-8 py-3.5 text-sm font-semibold tracking-[0.16em] text-forest-950 hover:bg-brass-400"
      >
        Check availability
      </MagneticButton>
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-sm border border-ivory/25 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:border-brass hover:text-brass-300"
      >
        <MessageCircle className="size-4" /> Enquire
      </a>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* depth · three planes drifting at different rates = real parallax           */
/* -------------------------------------------------------------------------- */
function DepthMedia({
  image,
  alt,
  progress,
  reduced,
}: {
  image?: string;
  alt?: string;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const bgY = useTransform(progress, [0, 1], ["0%", "8%"]);
  const bgScale = useTransform(progress, [0, 1], [1, 1.08]);
  const midY = useTransform(progress, [0, 1], ["0%", "16%"]);
  const fgY = useTransform(progress, [0, 1], ["0%", "26%"]);

  return (
    <div className="absolute inset-0 z-0">
      {/* Plane 1 · background (100%). SLOT: the hero film/photo. */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 origin-center scale-110"
      >
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={alt ?? ""}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-forest-700 via-forest-900 to-forest-950" />
        )}
      </motion.div>

      {/* Plane 2 · mid atmosphere (~92%) — depth haze. */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: midY }}
        className="absolute inset-0 scale-110"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(70% 60% at 50% 30%, rgba(176,141,87,0.16), transparent 68%)",
          }}
        />
      </motion.div>

      {/* Plane 3 · foreground vignette (~85%) — moves most. */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { y: fgY }}
        className="absolute inset-0 scale-110"
      >
        <div className="h-full w-full bg-[radial-gradient(120%_80%_at_50%_120%,rgba(10,20,15,0.85),transparent_55%)]" />
      </motion.div>

      {!image && (
        <span className="absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2 text-[0.58rem] uppercase tracking-[0.3em] text-ivory/20">
          Hero film / photo — to come
        </span>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* daynight · Blu — one frame scrubbed from empty daylight lawn to lit night   */
/* -------------------------------------------------------------------------- */
function DayNightMedia({
  day,
  night,
  progress,
  reduced,
}: {
  day?: Photo;
  night?: Photo;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const dayOpacity = useTransform(progress, [0, 0.55], [1, 0]);
  const nightOpacity = useTransform(progress, [0, 0.55], [0, 1]);
  const bloom = useTransform(progress, [0.1, 0.72], [0, 0.9]);
  const lights = useTransform(progress, [0.3, 0.8], [0, 1]);
  const plates = Boolean(day && night);

  return (
    <div className="absolute inset-0 z-0">
      {/* Day plate: the empty daytime lawn / venue frame. */}
      {day ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={day.src}
          alt={day.alt}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          style={day.position ? { objectPosition: day.position } : undefined}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-[#cdbfa0] via-[#8ea07f] to-[#4f6248]" />
      )}
      {/* Night plate cross-fades in over the SAME frame: the lit celebration. */}
      <motion.div
        aria-hidden
        style={reduced ? { opacity: 1 } : { opacity: nightOpacity }}
        className={
          night
            ? "absolute inset-0"
            : "absolute inset-0 bg-gradient-to-b from-forest-900 via-[#241b13] to-forest-950"
        }
      >
        {night && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={night.src}
            alt=""
            className="h-full w-full object-cover"
            style={
              night.position ? { objectPosition: night.position } : undefined
            }
          />
        )}
      </motion.div>
      <motion.div
        aria-hidden
        style={reduced ? { opacity: 0 } : { opacity: dayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#e6d9ba]/30 to-transparent"
      />
      {/* Warm light bloom deepening as night falls. */}
      <motion.div
        aria-hidden
        style={reduced ? { opacity: 0.6 } : { opacity: bloom }}
        className="absolute inset-0"
      >
        <div className="h-full w-full bg-[radial-gradient(60%_45%_at_50%_78%,rgba(220,194,149,0.55),transparent_70%)]" />
      </motion.div>
      {/* Drawn string lights + slot label only stand in until real plates
          exist — the night photo carries its own lights. */}
      {!plates && (
        <>
          <motion.div
            aria-hidden
            style={reduced ? { opacity: 0.9 } : { opacity: lights }}
            className="absolute inset-x-0 top-[26%] flex justify-center gap-[3vw]"
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="size-1.5 rounded-full bg-brass-300"
                style={{ boxShadow: "0 0 12px 4px rgba(220,194,149,0.6)" }}
              />
            ))}
          </motion.div>
          <span className="absolute bottom-[18%] left-1/2 z-[1] -translate-x-1/2 text-[0.55rem] uppercase tracking-[0.3em] text-ivory/25">
            Day → night scrub — plates to come
          </span>
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* seam · NH-8 — two panels, a lit brass seam widening the calm side on scroll */
/* -------------------------------------------------------------------------- */
function SeamMedia({
  progress,
  reduced,
}: {
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const leftWidth = useTransform(progress, [0, 1], ["50%", "32%"]);
  const rightWidth = useTransform(progress, [0, 1], ["50%", "68%"]);
  const seamLeft = useTransform(progress, [0, 1], ["50%", "32%"]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Left · the world you're leaving. SLOT: motorway / city plate. */}
      <motion.div
        aria-hidden
        style={reduced ? { width: "50%" } : { width: leftWidth }}
        className="absolute inset-y-0 left-0 bg-gradient-to-br from-[#2a3138] via-[#1b2026] to-[#0e1114]"
      >
        <div className="absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_38px,rgba(255,255,255,0.03)_38px_39px)]" />
        <span className="absolute bottom-[20%] left-6 text-[0.55rem] uppercase tracking-[0.28em] text-ivory/30 md:left-10">
          Minutes from the airport
        </span>
      </motion.div>

      {/* Right · the calm you arrive to. SLOT: still courtyard plate. */}
      <motion.div
        aria-hidden
        style={reduced ? { width: "50%" } : { width: rightWidth }}
        className="absolute inset-y-0 right-0 bg-gradient-to-bl from-forest-600 via-forest-800 to-forest-950"
      >
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_65%_40%,rgba(176,141,87,0.16),transparent_70%)]" />
        <span className="absolute bottom-[20%] right-6 text-right text-[0.55rem] uppercase tracking-[0.28em] text-ivory/35 md:right-10">
          A world away
        </span>
      </motion.div>

      {/* The lit brass seam — draws open on load, then rides the widening edge. */}
      <motion.div
        aria-hidden
        initial={reduced ? false : { scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE_ENTRANCE, delay: 0.2 }}
        style={reduced ? { left: "50%" } : { left: seamLeft }}
        className="absolute inset-y-0 z-[1] w-px -translate-x-1/2 origin-center bg-brass-300"
      >
        <div className="absolute inset-y-0 -left-2 w-4 bg-[radial-gradient(50%_60%_at_50%_50%,rgba(220,194,149,0.5),transparent_70%)]" />
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* type · Oodles — imagery is texture; a slow word-marquee band sits behind    */
/* -------------------------------------------------------------------------- */
function TypeMedia({
  property,
  image,
  reduced,
}: {
  property: Property;
  image?: string;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const band = `${property.name} · `.repeat(6);
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-forest-950">
      {/* Texture wash: the property's photo, held dim so the type stays the
          subject (the same photo shows through the letterforms). */}
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            aria-hidden
            fetchPriority="high"
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-30 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-forest-900/60 via-forest-950/70 to-forest-950/90" />
        </>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950" />
      )}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, var(--color-brass-300), transparent 40%)",
        }}
      />
      {/* Slow horizontal marquee band of the name in outline type. */}
      <div className="pointer-events-none absolute inset-x-0 top-[16%] overflow-hidden opacity-[0.07]">
        <div
          className={reduced ? "flex w-max" : "rooms-marquee"}
          style={{ ["--rooms-duration" as string]: "42s" } as CSSProperties}
        >
          {[0, 1].map((dup) => (
            <span
              key={dup}
              className="whitespace-nowrap pr-[4vw] font-display text-[16vw] font-semibold uppercase leading-none tracking-tight text-ivory"
            >
              {band}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
