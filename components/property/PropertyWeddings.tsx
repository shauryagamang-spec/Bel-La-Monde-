import Link from "next/link";
import { type CSSProperties } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Heart,
  MessageCircle,
  Phone,
  Plane,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { BrassSeam } from "@/components/primitives/BrassSeam";
import { StaggerGrid, StaggerItem } from "@/components/primitives/Stagger";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { properties, type Property } from "@/content/properties";
import { site } from "@/content/site";

/**
 * PER-PROPERTY WEDDING PAGES (/[property]/weddings) — each in its property's own
 * design language, not a shared template with swapped copy:
 *
 *   blu             · "Nights at Blu" — dark, string-lit, an evening timeline.
 *   nh8             · "The fly-in wedding" — boarding-stub itinerary cards.
 *   cinderella-farms· "The estate wedding" — light editorial day-walk.
 *   bellanta        · "First weddings" — minimal opening-soon register band.
 *   oodles          · "The long table" — typographic, dining-led.
 *
 * Fact-safe: no invented capacities, prices or venue specs — evocative
 * positioning + labelled placeholder frames, all enquiry-led (WhatsApp/phone).
 * Riverside keeps its own bespoke /weddings and is not served here.
 */
export function PropertyWeddings({ slug }: { slug: string }) {
  const property = properties.find((p) => p.slug === slug);
  if (!property) return null;
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like to plan a wedding at ${property.name}.`,
  )}`;

  switch (slug) {
    case "blu":
      return <BluWeddings property={property} wa={wa} />;
    case "nh8":
      return <Nh8Weddings property={property} wa={wa} />;
    case "cinderella-farms":
      return <CinderellaWeddings property={property} wa={wa} />;
    case "bellanta":
      return <BellantaWeddings property={property} wa={wa} />;
    case "oodles":
      return <OodlesWeddings property={property} wa={wa} />;
    default:
      return null;
  }
}

type P = { property: Property; wa: string };

/* Shared closing band — phone + WhatsApp, consistent across designs. */
function EnquireBand({ property, wa }: P) {
  return (
    <Section className="bg-forest-950 text-ivory">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="eyebrow text-brass-300">Start the conversation</p>
          <AnimatedHeading
            as="h2"
            text="Tell us your date."
            className="mt-5 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-ivory"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/70">
              One conversation with the {property.name} team — dates, spaces,
              and what your day needs. No forms, no runaround.
            </p>
          </Reveal>
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href={`tel:${site.phones.banquet.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-sm bg-brass px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-forest-950 transition-colors hover:bg-brass-400"
            >
              <Phone className="size-4" /> Call the events team
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-ivory/25 px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-brass hover:text-brass-300"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
          <Link
            href={property.href}
            className="mt-10 text-[0.62rem] uppercase tracking-[0.28em] text-ivory/40 transition-colors hover:text-brass-300"
          >
            ← Back to {property.name}
          </Link>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------------- */
/* blu · Nights at Blu — dark, string-lit, an evening that unfolds in order   */
/* ------------------------------------------------------------------------- */
function BluWeddings({ property, wa }: P) {
  const evening = [
    {
      time: "Golden hour",
      title: "The lawns, still warm",
      copy: "Guests arrive to open sky and long shadows — the baraat has room to breathe.",
    },
    {
      time: "After dark",
      title: "The lights come on",
      copy: "String lights bloom over the lawn and the evening turns — this is what Blu is built for.",
    },
    {
      time: "Late",
      title: "Dinner & the dance floor",
      copy: "Long tables, a lively floor, and a team that keeps the night running to the minute.",
    },
  ];
  return (
    <>
      {/* Night hero with string-light glimmer */}
      <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-forest-950 pb-20 text-ivory">
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-forest-900 via-[#241b13] to-forest-950" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 45% at 50% 80%, rgba(220,194,149,0.35), transparent 70%)",
          }}
        />
        <div aria-hidden className="absolute inset-x-0 top-[24%] flex justify-center gap-[3vw]">
          {Array.from({ length: 11 }).map((_, i) => (
            <span
              key={i}
              className="size-1.5 rounded-full bg-brass-300"
              style={{ boxShadow: "0 0 12px 4px rgba(220,194,149,0.55)" }}
            />
          ))}
        </div>
        <Container className="relative">
          <p className="eyebrow text-brass-300">Weddings at {property.name}</p>
          <AnimatedHeading
            as="h1"
            trigger="mount"
            text="Made for the night you've planned all year."
            className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.025em] text-ivory"
          />
          <Reveal delay={0.35}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">
              Lawns that come alive after dark, minutes from the city — and a
              team that sweats every detail so you don&apos;t.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* The evening, in order — brass-seam timeline */}
      <Section className="bg-forest-950 text-ivory">
        <Container>
          <BrassSeam align="left" className="mb-8 w-16" />
          <AnimatedHeading
            as="h2"
            text="How the evening unfolds."
            className="max-w-2xl font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-ivory"
          />
          <div className="mt-14 grid gap-10 border-l border-brass/30 pl-8 md:gap-14">
            {evening.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.08} className="relative">
                <span className="absolute -left-[2.55rem] top-1.5 size-3 rounded-full border border-brass bg-forest-950" />
                <p className="text-[0.62rem] uppercase tracking-[0.3em] text-brass-300">
                  {e.time}
                </p>
                <h3 className="mt-2 font-display text-3xl text-ivory">{e.title}</h3>
                <p className="mt-2 max-w-lg text-ivory/65">{e.copy}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Spaces — placeholders until specs/photos land */}
      <Section className="bg-ivory">
        <Container>
          <BrassSeam align="left" className="mb-8 w-16" />
          <AnimatedHeading
            as="h2"
            text="The lawns & the banquet."
            className="max-w-2xl font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-forest-900"
          />
          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2">
            {["The lawns — lit after dark", "The banquet hall"].map((label) => (
              <StaggerItem key={label} className="overflow-hidden rounded-2xl ring-1 ring-ink/10">
                <PlaceholderFrame ratio="4/3" label={`${label} — photo to come`} />
                <div className="bg-white p-6">
                  <h3 className="font-display text-2xl text-forest-900">{label}</h3>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    Capacities and floor plans on request — the team will walk
                    you through both.
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </Section>

      <EnquireBand property={property} wa={wa} />
    </>
  );
}

/* ------------------------------------------------------------------------- */
/* nh8 · The fly-in wedding — boarding-stub itinerary                         */
/* ------------------------------------------------------------------------- */
function Nh8Weddings({ property, wa }: P) {
  const legs = [
    {
      icon: Plane,
      tag: "Fri",
      title: "Land",
      copy: "Guests fly in from everywhere — the hotel is minutes off the airport road, so nobody starts the weekend stuck in traffic.",
    },
    {
      icon: Heart,
      tag: "Sat",
      title: "Marry",
      copy: "The celebration, the dinner, the late night — all under one roof, with 60 rooms upstairs when the floor finally empties.",
    },
    {
      icon: CalendarDays,
      tag: "Sun",
      title: "Brunch & fly",
      copy: "A slow morning, one last long table, and everyone makes their flight home.",
    },
  ];
  return (
    <>
      <section className="relative isolate flex min-h-[75svh] items-end overflow-hidden bg-forest-950 pb-20 text-ivory">
        <div aria-hidden className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#2a3138] via-[#1b2026] to-[#0e1114]" />
        <div aria-hidden className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-forest-600 via-forest-800 to-forest-950" />
        <div aria-hidden className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-brass-300/70" />
        <Container className="relative">
          <p className="eyebrow text-brass-300">Weddings at {property.name}</p>
          <AnimatedHeading
            as="h1"
            trigger="mount"
            text="The fly-in wedding."
            className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.025em] text-ivory"
          />
          <Reveal delay={0.35}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">
              Half your guest list is flying in anyway. Hold the wedding minutes
              from the airport — a world away once they&apos;re inside.
            </p>
          </Reveal>
        </Container>
      </section>

      <Section className="bg-ivory">
        <Container>
          <BrassSeam align="left" className="mb-8 w-16" />
          <AnimatedHeading
            as="h2"
            text="One weekend, three boarding passes."
            className="max-w-2xl font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-forest-900"
          />
          <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3">
            {legs.map(({ icon: Icon, tag, title, copy }) => (
              <StaggerItem
                key={title}
                className="relative rounded-xl border-2 border-dashed border-ink/15 bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-full border border-ink/12 text-brass-600">
                    <Icon className="size-4.5" strokeWidth={1.6} />
                  </span>
                  <span className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-ink-muted">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-3xl text-forest-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{copy}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
          <Reveal delay={0.15}>
            <p className="mt-10 max-w-2xl text-ink-muted">
              Banquet spaces, room blocks across 60 rooms &amp; suites, and a
              24×7 desk that has seen every landing time. Capacities and floor
              plans on request.
            </p>
          </Reveal>
        </Container>
      </Section>

      <EnquireBand property={property} wa={wa} />
    </>
  );
}

/* ------------------------------------------------------------------------- */
/* cinderella-farms · The estate wedding — light editorial day-walk           */
/* ------------------------------------------------------------------------- */
function CinderellaWeddings({ property, wa }: P) {
  const day = [
    {
      phase: "Morning",
      title: "The gates close behind you",
      copy: "A private walled estate in Chandbagh — from the first trunk unloaded, the grounds are only yours.",
    },
    {
      phase: "Evening",
      title: "Pheras on the lawns",
      copy: "Open sky, old trees, and room for the ceremony to take its time.",
    },
    {
      phase: "Night",
      title: "Dinner under the lights",
      copy: "Long tables across the grounds, and an in-house team that has run the day with you — not just for you.",
    },
  ];
  return (
    <>
      <section className="relative isolate flex min-h-[75svh] items-end overflow-hidden bg-forest-950 pb-20 text-ivory">
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-forest-800 via-forest-900 to-forest-950" />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 45% at 50% 35%, rgba(176,141,87,0.18), transparent 70%)",
          }}
        />
        <Container className="relative">
          <p className="eyebrow text-brass-300">Weddings at {property.name}</p>
          <AnimatedHeading
            as="h1"
            trigger="mount"
            text="One family. One estate. One day."
            className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.025em] text-ivory"
          />
          <Reveal delay={0.35}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">
              Not a hall with a slot after yours — a private estate given over
              entirely to your wedding.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Editorial day-walk */}
      <Section className="bg-ivory">
        <Container>
          {day.map((d, i) => (
            <div
              key={d.phase}
              className="grid items-center gap-10 border-t border-ink/10 py-14 first:border-t-0 first:pt-0 lg:grid-cols-2 lg:gap-16"
            >
              <Reveal className={i % 2 ? "lg:order-2" : undefined}>
                <div className="relative">
                  <div className="overflow-hidden rounded-lg ring-1 ring-ink/10">
                    <PlaceholderFrame ratio="4/3" label={`${d.phase} — photo to come`} />
                  </div>
                  <div className="pointer-events-none absolute inset-4 border border-brass/40" />
                </div>
              </Reveal>
              <div className={i % 2 ? "lg:order-1" : undefined}>
                <p className="eyebrow text-brass-600">{d.phase}</p>
                <AnimatedHeading
                  as="h2"
                  text={d.title}
                  className="mt-4 max-w-md font-display text-[clamp(1.9rem,3.5vw,3rem)] font-medium leading-[1.05] tracking-[-0.02em] text-forest-900"
                />
                <Reveal delay={0.1}>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-muted">
                    {d.copy}
                  </p>
                </Reveal>
              </div>
            </div>
          ))}
          <Reveal>
            <ul className="mt-4 grid gap-3 border-t border-ink/10 pt-10 sm:grid-cols-3">
              {[
                "Whole-estate exclusivity",
                "In-house planning team",
                "43 rooms for the family",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-forest-900">
                  <Check className="size-4 shrink-0 text-brass-600" /> {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>

      <EnquireBand property={property} wa={wa} />
    </>
  );
}

/* ------------------------------------------------------------------------- */
/* bellanta · First weddings — opening-soon register band                     */
/* ------------------------------------------------------------------------- */
function BellantaWeddings({ property, wa }: P) {
  return (
    <>
      <section className="relative isolate flex min-h-[75svh] items-center overflow-hidden bg-forest-950 text-ivory">
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-forest-950 via-forest-900/80 to-forest-950" />
        <Container className="relative">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="rounded-full border border-brass/40 px-4 py-1.5 text-[0.6rem] uppercase tracking-[0.3em] text-brass-300">
              Opening soon
            </span>
            <AnimatedHeading
              as="h1"
              trigger="mount"
              text="Be married here first."
              className="mt-7 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.025em] text-ivory"
            />
            <Reveal delay={0.35}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/75">
                Bellanta opens with 44 rooms and gardens made for celebrations.
                The first weddings on its lawns are being planned now — yours
                could be among them.
              </p>
            </Reveal>
            <Reveal delay={0.45}>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-2 rounded-sm bg-brass px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-forest-950 transition-colors hover:bg-brass-400"
              >
                Register your date <ArrowRight className="size-4" />
              </a>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section className="bg-ivory">
        <Container>
          <StaggerGrid className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Sparkles, t: "Garden-view rooms", c: "27 deluxe rooms open onto the gardens." },
              { icon: Heart, t: "A fresh canvas", c: "Be the first family to make the lawns theirs." },
              { icon: CalendarDays, t: "First dates, first pick", c: "Early enquiries choose their season first." },
            ].map(({ icon: Icon, t, c }) => (
              <StaggerItem key={t} className="rounded-xl border border-ink/10 bg-white p-7">
                <span className="grid size-10 place-items-center rounded-full border border-ink/12 text-brass-600">
                  <Icon className="size-4.5" strokeWidth={1.6} />
                </span>
                <h3 className="mt-4 font-display text-2xl text-forest-900">{t}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{c}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </Section>

      <EnquireBand property={property} wa={wa} />
    </>
  );
}

/* ------------------------------------------------------------------------- */
/* oodles · The long table — typographic, dining-led                          */
/* ------------------------------------------------------------------------- */
function OodlesWeddings({ property, wa }: P) {
  return (
    <>
      <section className="relative isolate flex min-h-[75svh] items-end overflow-hidden pb-20 text-ivory">
        <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-forest-700 via-forest-900 to-forest-950" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[14%] overflow-hidden opacity-[0.07]">
          <div
            className="rooms-marquee"
            style={{ ["--rooms-duration" as string]: "44s" } as CSSProperties}
          >
            {[0, 1].map((d) => (
              <span
                key={d}
                className="whitespace-nowrap pr-[4vw] font-display text-[13vw] font-semibold uppercase leading-none tracking-tight text-ivory"
              >
                {"The Long Table · ".repeat(4)}
              </span>
            ))}
          </div>
        </div>
        <Container className="relative">
          <p className="eyebrow text-brass-300">Weddings at {property.name}</p>
          <AnimatedHeading
            as="h1"
            trigger="mount"
            text="Small wedding. Serious table."
            className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.025em] text-ivory"
          />
          <Reveal delay={0.35}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">
              For the weddings that are really one unforgettable dinner — an
              intimate guest list, the kitchen at full stretch, and the evening
              running long.
            </p>
          </Reveal>
        </Container>
      </section>

      <Section className="bg-ivory">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="overflow-hidden rounded-2xl ring-1 ring-ink/10">
              <PlaceholderFrame ratio="4/3" label="The long table — photo to come" />
            </Reveal>
            <div>
              <BrassSeam align="left" className="mb-8 w-16" />
              <AnimatedHeading
                as="h2"
                text="The menu is the mandap."
                className="max-w-md font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-forest-900"
              />
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
                  Engagements, receptions, mehndi lunches and the wedding itself
                  — built around a menu you compose with the kitchen, poured
                  long into the night.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-brass-600">
                  <UtensilsCrossed className="size-4" /> Menus on request
                </span>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <EnquireBand property={property} wa={wa} />
    </>
  );
}
