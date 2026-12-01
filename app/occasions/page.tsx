import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { BrassSeam } from "@/components/primitives/BrassSeam";
import { StaggerGrid, StaggerItem } from "@/components/primitives/Stagger";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Occasions — Bellamonde Hotels & Resorts" },
  description:
    "The best of Bellamonde, across the family — meetings, celebrations and weddings at our resorts, hotels and estates across North India.",
  alternates: { canonical: "/occasions" },
};

const enquireWa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hi, I'd like to plan an occasion with Bellamonde.",
)}`;

/**
 * GROUP SHOWCASE — the best work across every property, by occasion. Each card
 * attributes the property where the work happens and links onward, so the group
 * site cross-sells the family both ways. All photography is a labelled
 * placeholder until the real event shoots land (CONTENT-TODO); nothing invents
 * specific client events.
 */
const CATEGORIES = [
  {
    id: "meetings",
    eyebrow: "Meetings & conferences",
    title: "Rooms where decisions land.",
    intro:
      "Boardrooms minutes from the airport, offsites on a riverbank, working lunches that run long — pick the address that fits the agenda.",
    works: [
      {
        label: "The boardroom, mid-summit",
        property: "Bellamonde NH-8",
        place: "Rangapuri, New Delhi",
        href: "/nh8",
      },
      {
        label: "An offsite on the riverbank",
        property: "Bellamonde Riverside",
        place: "Jim Corbett",
        href: "/corporate",
      },
      {
        label: "The working long-table",
        property: "Oodles",
        place: "City-centre",
        href: "/oodles",
      },
    ],
  },
  {
    id: "events",
    eyebrow: "Events & celebrations",
    title: "Evenings people talk about.",
    intro:
      "Lawns that come alive after dark, tables that stay loud past midnight — celebrations sized from fifty to the whole family.",
    works: [
      {
        label: "The lawns, lit after dark",
        property: "Bellamonde Blu",
        place: "Chattarpur, New Delhi",
        href: "/blu",
      },
      {
        label: "One long unforgettable dinner",
        property: "Oodles",
        place: "City-centre",
        href: "/oodles",
      },
      {
        label: "First celebrations — opening soon",
        property: "Bellanta",
        place: "Delhi NCR",
        href: "/bellanta",
      },
    ],
  },
  {
    id: "weddings",
    eyebrow: "Weddings",
    title: "One family's day, done right.",
    intro:
      "A private estate given over entirely, a night-lawn built for the sangeet, pheras by the Kosi — three very different ways to be married well.",
    works: [
      {
        label: "Pheras on the private estate",
        property: "Cinderella Farms",
        place: "Chandbagh, New Delhi",
        href: "/cinderella-farms/weddings",
      },
      {
        label: "The sangeet, running to the minute",
        property: "Bellamonde Blu",
        place: "Chattarpur, New Delhi",
        href: "/blu/weddings",
      },
      {
        label: "Married beside the river",
        property: "Bellamonde Riverside",
        place: "Jim Corbett",
        href: "/weddings",
      },
    ],
  },
];

export default function OccasionsPage() {
  return (
    <>
      {/* Dark header band (the fixed nav sits over this) */}
      <section className="bg-forest-950 pb-16 pt-32 text-ivory md:pb-20 md:pt-40">
        <Container>
          <p className="eyebrow text-brass-300">Across the family</p>
          <AnimatedHeading
            as="h1"
            trigger="mount"
            text="Our best days, in one place."
            className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,6.5vw,5rem)] font-medium leading-[0.98] tracking-[-0.025em] text-ivory"
          />
          <Reveal delay={0.3}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">
              Meetings, celebrations and weddings — the work we&apos;re proudest
              of, from every Bellamonde address, gathered here.
            </p>
          </Reveal>
        </Container>
      </section>

      {CATEGORIES.map((cat, ci) => (
        <Section
          key={cat.id}
          id={cat.id}
          className={ci % 2 ? "bg-ivory-soft" : "bg-ivory"}
        >
          <Container>
            <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div>
                <BrassSeam align="left" className="mb-8 w-16" />
                <p className="eyebrow text-brass-600">{cat.eyebrow}</p>
                <AnimatedHeading
                  as="h2"
                  text={cat.title}
                  className="mt-4 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-forest-900"
                />
              </div>
              <Reveal delay={0.1}>
                <p className="max-w-md text-lg leading-relaxed text-ink-muted lg:ml-auto lg:pb-2">
                  {cat.intro}
                </p>
              </Reveal>
            </div>

            <StaggerGrid className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {cat.works.map((w) => (
                <StaggerItem key={w.label}>
                  <Link href={w.href} className="group block">
                    <div className="overflow-hidden rounded-sm">
                      <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                        <PlaceholderFrame
                          ratio="4/5"
                          label={`${w.label} — photo to come`}
                        />
                      </div>
                    </div>
                    <div className="relative z-10 -mt-12 ml-8 bg-ivory p-6 shadow-soft ring-1 ring-ink/5">
                      <h3 className="font-display text-xl leading-tight text-forest-900">
                        {w.label}
                      </h3>
                      <p className="mt-1.5 text-xs text-ink-muted">
                        {w.property} · {w.place}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-600">
                        Explore
                        <ArrowUpRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </Container>
        </Section>
      ))}

      {/* Enquire */}
      <Section className="bg-forest-950 text-ivory">
        <Container>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <p className="eyebrow text-brass-300">Plan yours</p>
            <AnimatedHeading
              as="h2"
              text="Tell us the occasion."
              className="mt-5 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-ivory"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/70">
                One conversation with the group team — we&apos;ll point you to
                the right address and take it from there.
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
                href={enquireWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-ivory/25 px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-brass hover:text-brass-300"
              >
                <MessageCircle className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
