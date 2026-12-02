"use client";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { BrassSeam } from "@/components/primitives/BrassSeam";
import { StaggerGrid, StaggerItem } from "@/components/primitives/Stagger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * NH-8 · REELS PREVIEW — five of the property's top Instagram reels as short,
 * muted 6-second loops (full frame, untouched edits). Each card opens the reel
 * on Instagram. Clips play only while on screen; reduced motion shows posters.
 */
const REELS = [
  {
    slug: "orchid-hall",
    title: "Orchid Hall, dressed for a reception",
    href: "https://www.instagram.com/reel/Dc_lhqzTEL7/",
  },
  {
    slug: "full-bloom",
    title: "A wedding in full bloom",
    href: "https://www.instagram.com/reel/DcYe7wbzWNu/",
  },
  {
    slug: "bridal",
    title: "A bridal look on the lawns",
    href: "https://www.instagram.com/reel/DbnkeOZtVGi/",
  },
  {
    slug: "rangratri",
    title: "Rangratri, the last night of Navratri",
    href: "https://www.instagram.com/reel/DedYHd8ByrJ/",
  },
  {
    slug: "fifa-screening",
    title: "Match night, screened live",
    href: "https://www.instagram.com/reel/Da-FJf6TGqj/",
  },
] as const;

function ReelCard({ reel }: { reel: (typeof REELS)[number] }) {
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
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <a
      href={reel.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block focus-visible:outline-none"
    >
      <div className="relative overflow-hidden rounded-2xl bg-forest-900 ring-1 ring-ivory/10 transition-[transform,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] group-focus-visible:ring-2 group-focus-visible:ring-brass">
        <video
          ref={ref}
          className="block aspect-[9/16] w-full object-cover"
          src={`/media/nh8/reel-${reel.slug}.mp4`}
          poster={`/media/nh8/reel-${reel.slug}.webp`}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest-950/70 to-transparent" />
      </div>
      <p className="mt-4 font-display text-lg leading-snug text-ivory">
        {reel.title}
      </p>
      <span className="mt-1.5 inline-flex items-center gap-1 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-brass-300 transition-colors group-hover:text-brass-400">
        Watch on Instagram <ArrowUpRight className="size-3.5" />
      </span>
    </a>
  );
}

export function Nh8Reels() {
  return (
    <Section className="bg-forest-950 text-ivory">
      <Container>
        <BrassSeam className="mx-auto mb-8 w-24" />
        <SectionHeading
          eyebrow="On Instagram"
          title="Seen at NH-8."
          align="center"
          intro="Weddings, late nights and big screens. A few of our favourite reels from @bellamondehotelnh8."
          tone="light"
        />
        <StaggerGrid
          className="mt-14 grid snap-x snap-mandatory auto-cols-[68%] grid-flow-col gap-5 overflow-x-auto pb-4 sm:auto-cols-[40%] lg:grid-flow-row lg:grid-cols-5 lg:overflow-visible lg:pb-0"
          stagger={0.08}
        >
          {REELS.map((reel) => (
            <StaggerItem key={reel.slug} className="min-w-0 snap-start">
              <ReelCard reel={reel} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </Section>
  );
}
