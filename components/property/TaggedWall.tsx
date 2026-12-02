import { BrassSeam } from "@/components/primitives/BrassSeam";
import { Container } from "@/components/primitives/Container";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { StaggerGrid, StaggerItem } from "@/components/primitives/Stagger";
import { CopyHashtag } from "@/components/property/CopyHashtag";
import { getSocialProof } from "@/content/socialProof";

/**
 * "Tagged" wall — the Instagram / UGC section for the group home + templated
 * properties (Riverside keeps its own InstagramUGC). A 5-column mosaic with one
 * 2×2 hero tile; tiles stagger in once on scroll (transform/opacity/blur,
 * IntersectionObserver, fires once) and zoom on hover with an @handle overlay.
 * Server component — the only client island is the copy-hashtag button.
 *
 * Tiles are each property's own photos; hashtag/handle are proposals until the
 * real accounts are confirmed (content/socialProof.ts, CONTENT-TODO.md). SLOT:
 * swap `tiles` for the live feed or approved UGC — same shape, no layout change.
 */
export function TaggedWall({ slug }: { slug: string }) {
  const sp = getSocialProof(slug);
  if (!sp) return null;
  const t = sp.tagged;

  return (
    <section className="relative bg-ivory-soft py-20 md:py-28">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <BrassSeam align="left" className="mb-8 w-16" />
            <p className="eyebrow text-brass-600">{t.eyebrow}</p>
            <AnimatedHeading
              as="h2"
              text={t.title}
              className="mt-5 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-forest-900"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
                {t.intro}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="flex flex-wrap items-center gap-3">
            <CopyHashtag tag={t.hashtag} />
            <a
              href={t.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest-900 transition-colors hover:border-brass hover:text-brass-600"
            >
              <InstaGlyph className="size-4" /> Follow along
            </a>
          </Reveal>
        </div>

        <StaggerGrid
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 md:mt-16"
          stagger={0.07}
          amount={0.15}
        >
          {t.tiles.map((tile, i) => (
            <StaggerItem
              key={i}
              className={
                i === 0
                  ? "col-span-2 row-span-2 sm:col-span-2 sm:row-span-2"
                  : i === 6
                    ? "sm:hidden lg:block"
                    : ""
              }
            >
              <a
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.handle} on Instagram (opens in a new tab)`}
                className="group relative block aspect-square overflow-hidden rounded-lg bg-forest-900"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.src}
                  alt={tile.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-forest-950/55 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <InstaGlyph className="size-6" />
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em]">
                    {t.handle}
                  </span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <p className="mt-6 text-center text-[0.62rem] uppercase tracking-[0.28em] text-ink-muted/70">
          Sample tiles · the live feed connects at launch
        </p>
      </Container>
    </section>
  );
}

function InstaGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
