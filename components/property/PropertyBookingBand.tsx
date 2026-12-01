import { type CSSProperties } from "react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { ParallaxImage } from "@/components/media/ParallaxImage";
import { ReservationWidget } from "@/components/booking/ReservationWidget";
import { getPropertyContent, type PropertyContent } from "@/content/propertyContent";
import { cn } from "@/lib/utils";
import type { Property } from "@/content/properties";

/**
 * The "book direct" band for a templated property — each property gets its OWN
 * booking-engine DESIGN (content.booking.style), not just different copy. The
 * five layouts below each pair a distinct section treatment with the matching
 * ReservationWidget variant. `id="book"` anchors the hero's "Check availability".
 *
 * Riverside keeps its own bespoke BookingInvite — this is template-only.
 */
export function PropertyBookingBand({ property }: { property: Property }) {
  const { booking } = getPropertyContent(property.slug);
  const props = { property, booking };
  switch (booking.style) {
    case "boarding":
      return <BoardingBand {...props} />;
    case "editorial":
      return <EditorialBand {...props} />;
    case "waitlist":
      return <WaitlistBand {...props} />;
    case "table":
      return <TableBand {...props} />;
    case "spotlight":
    default:
      return <SpotlightBand {...props} />;
  }
}

type BandProps = { property: Property; booking: PropertyContent["booking"] };

/* Shared perk row (tone + alignment vary per band). */
function Perks({
  perks,
  tone = "onDark",
  align = "left",
}: {
  perks: PropertyContent["booking"]["perks"];
  tone?: "onDark" | "onLight";
  align?: "left" | "center";
}) {
  const onDark = tone === "onDark";
  return (
    <Reveal delay={0.2}>
      <ul
        className={cn(
          "grid gap-x-8 gap-y-7 sm:grid-cols-3",
          align === "center" && "mx-auto max-w-3xl",
        )}
      >
        {perks.map(({ icon: Icon, title, note }) => (
          <li
            key={title}
            className={cn(
              "group flex flex-col gap-3",
              align === "center" && "items-center text-center",
            )}
          >
            <span
              className={cn(
                "grid size-11 place-items-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5",
                onDark
                  ? "border-ivory/15 bg-ivory/5 text-brass-300 group-hover:border-brass-300/60 group-hover:bg-brass/10"
                  : "border-ink/12 bg-white/70 text-brass-600 group-hover:border-brass/50",
              )}
            >
              <Icon className="size-5" strokeWidth={1.6} />
            </span>
            <span>
              <span
                className={cn(
                  "block font-display text-lg leading-tight",
                  onDark ? "text-ivory" : "text-forest-900",
                )}
              >
                {title}
              </span>
              <span
                className={cn(
                  "mt-0.5 block text-sm",
                  onDark ? "text-ivory/50" : "text-ink-muted",
                )}
              >
                {note}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function TopHairline() {
  return (
    <div
      aria-hidden
      className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-brass/30 to-transparent"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* spotlight — centred, night-glow, frosted reservation bar (Blu)             */
/* -------------------------------------------------------------------------- */
function SpotlightBand({ property, booking }: BandProps) {
  return (
    <Section id="book" className="relative isolate overflow-clip bg-forest-950 text-ivory">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <ParallaxImage src={booking.image} />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/72 via-forest-950/55 to-forest-950/88" />
        <div
          className="concierge-glow absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(176,141,87,0.22), transparent 68%)",
          }}
        />
      </div>
      <TopHairline />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-brass-300">{booking.eyebrow}</p>
          <AnimatedHeading
            as="h2"
            text={booking.title}
            className="mt-5 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.0] tracking-[-0.02em] text-ivory"
          />
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ivory/70">
              {booking.sub}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1} y={36} className="relative mx-auto mt-10 max-w-3xl">
          {/* string-light glimmer above the desk */}
          <div
            aria-hidden
            className="mb-4 flex justify-center gap-[2.4vw] opacity-80"
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className="size-1 rounded-full bg-brass-300"
                style={{ boxShadow: "0 0 10px 3px rgba(220,194,149,0.55)" }}
              />
            ))}
          </div>
          <ReservationWidget variant="bar" source="blu_booking" bookSlug={property.slug} />
          <p className="mt-4 text-center text-xs uppercase tracking-[0.18em] text-ivory/40">
            Pick your dates — we&apos;ll take it from there
          </p>
        </Reveal>
        <div className="mt-16">
          <Perks perks={booking.perks} tone="onDark" align="center" />
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* boarding — left invitation + boarding-pass ticket, brass seam (NH-8)        */
/* -------------------------------------------------------------------------- */
function BoardingBand({ property, booking }: BandProps) {
  return (
    <Section id="book" className="relative isolate overflow-clip bg-forest-950 text-ivory">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <ParallaxImage src={booking.image} />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/85 via-forest-950/55 to-forest-950/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/25 via-transparent to-forest-950/55" />
        <div
          className="concierge-glow absolute right-[4%] top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(176,141,87,0.2), transparent 68%)",
          }}
        />
      </div>
      <TopHairline />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="eyebrow text-brass-300">{booking.eyebrow}</p>
            <AnimatedHeading
              as="h2"
              text={booking.title}
              className="mt-5 font-display text-display font-medium leading-[1.0] tracking-[-0.02em] text-ivory"
            />
            <Reveal delay={0.05}>
              <span className="mt-7 block h-px w-24 bg-gradient-to-r from-brass via-brass-400 to-transparent" />
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-md text-xl leading-relaxed text-ivory/70">
                {booking.sub}
              </p>
            </Reveal>
            <div className="mt-11">
              <Perks perks={booking.perks} tone="onDark" />
            </div>
          </div>
          <Reveal delay={0.1} y={36} className="relative">
            <ReservationWidget variant="boarding" source="nh8_booking" bookSlug={property.slug} />
            <p className="mt-4 text-center text-xs uppercase tracking-[0.18em] text-ivory/40">
              One card, two dates — we&apos;ll take it from there
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* editorial — light ivory estate section, framed photo (Cinderella Farms)     */
/* -------------------------------------------------------------------------- */
function EditorialBand({ property, booking }: BandProps) {
  const image = (
    <Reveal className="relative">
      <div className="relative aspect-[4/5] overflow-clip rounded-lg ring-1 ring-ink/10">
        <ParallaxImage src={booking.image} />
      </div>
      <div className="pointer-events-none absolute inset-4 border border-brass/45" />
    </Reveal>
  );
  const content = (
    <div>
      <p className="eyebrow text-brass-600">{booking.eyebrow}</p>
      <AnimatedHeading
        as="h2"
        text={booking.title}
        className="mt-5 font-display text-display font-medium leading-[1.0] tracking-[-0.02em] text-forest-900"
      />
      <Reveal delay={0.05}>
        <span className="mt-7 block h-px w-24 bg-gradient-to-r from-brass via-brass-400 to-transparent" />
      </Reveal>
      <Reveal delay={0.12}>
        <p className="mt-7 max-w-md text-xl leading-relaxed text-ink-muted">
          {booking.sub}
        </p>
      </Reveal>
      <Reveal delay={0.16} className="mt-8 max-w-md">
        <ReservationWidget variant="editorial" source="cinderella_booking" bookSlug={property.slug} />
      </Reveal>
    </div>
  );
  return (
    <Section id="book" className="bg-ivory text-ink">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {booking.imageRight ? (
            <>
              {content}
              {image}
            </>
          ) : (
            <>
              {image}
              {content}
            </>
          )}
        </div>
        <div className="mt-14 border-t border-ink/10 pt-12">
          <Perks perks={booking.perks} tone="onLight" />
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* waitlist — minimal, centred, coming-soon (Bellanta)                         */
/* -------------------------------------------------------------------------- */
function WaitlistBand({ booking }: BandProps) {
  return (
    <Section id="book" className="relative isolate overflow-clip bg-forest-950 text-ivory">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <ParallaxImage src={booking.image} />
        <div className="absolute inset-0 bg-forest-950/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950 via-forest-950/70 to-forest-950" />
      </div>
      <TopHairline />
      <Container className="relative">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <span className="rounded-full border border-brass/40 px-4 py-1.5 text-[0.6rem] uppercase tracking-[0.3em] text-brass-300">
            {booking.eyebrow}
          </span>
          <AnimatedHeading
            as="h2"
            text={booking.title}
            className="mt-7 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-ivory"
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/70">
              {booking.sub}
            </p>
          </Reveal>
          <Reveal delay={0.16} y={28} className="mt-10 w-full">
            <ReservationWidget variant="waitlist" source="bellanta_booking" />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/* table — colour-field, big type, "reserve a table" pill (Oodles)             */
/* -------------------------------------------------------------------------- */
function TableBand({ property, booking }: BandProps) {
  const band = `${property.name} · `.repeat(6);
  return (
    <Section id="book" className="relative isolate overflow-hidden text-ivory">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-forest-700 via-forest-900 to-forest-950" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            background:
              "radial-gradient(circle at 25% 20%, var(--color-brass-300), transparent 42%)",
          }}
        />
        {/* faint drifting word band */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden opacity-[0.06]">
          <div
            className="rooms-marquee"
            style={{ ["--rooms-duration" as string]: "40s" } as CSSProperties}
          >
            {[0, 1].map((dup) => (
              <span
                key={dup}
                className="whitespace-nowrap pr-[4vw] font-display text-[15vw] font-semibold uppercase leading-none tracking-tight text-ivory"
              >
                {band}
              </span>
            ))}
          </div>
        </div>
      </div>
      <TopHairline />
      <Container className="relative">
        <div className="max-w-2xl">
          <p className="eyebrow text-brass-300">{booking.eyebrow}</p>
          <AnimatedHeading
            as="h2"
            text={booking.title}
            className="mt-5 font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.02em] text-ivory"
          />
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/75">
              {booking.sub}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.12} y={32} className="mt-9 max-w-3xl">
          <ReservationWidget variant="table" source="oodles_booking" bookSlug={property.slug} />
        </Reveal>
        <div className="mt-14">
          <Perks perks={booking.perks} tone="onDark" />
        </div>
      </Container>
    </Section>
  );
}
