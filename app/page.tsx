import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { BrassSeam } from "@/components/primitives/BrassSeam";
import { StaggerGrid, StaggerItem } from "@/components/primitives/Stagger";
import { SmartImage } from "@/components/media/SmartImage";
import { GroupHero } from "@/components/property/GroupHero";
import { GuestVoices } from "@/components/property/GuestVoices";
import { TaggedWall } from "@/components/property/TaggedWall";
import { ReachUs } from "@/components/property/ReachUs";
import { reachOrder } from "@/content/reach";
import { properties, type Property } from "@/content/properties";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Bellamonde — Hotels & Resorts" },
  description:
    "Bellamonde — a family of luxury resorts, retreats and celebration venues across North India, including Bellamonde Riverside at Jim Corbett.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Bellamonde — Hotels & Resorts",
    description:
      "A family of luxury resorts, retreats and celebration venues — one name across North India.",
    url: "/",
    type: "website",
    siteName: "Bellamonde Hotels & Resorts",
  },
};

const enquireWa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hi, I'd like to enquire with the Bellamonde group.",
)}`;

// Each occasion opens the group showcase (/occasions) at its category — the
// best work across ALL properties, which then cross-links each address.
// Photos are the properties' own (square crops in /media/group/).
const occasions = [
  {
    title: "Meetings & conferences",
    venue: "Across the family — led by Bellamonde NH-8",
    href: "/occasions#meetings",
    // Bellanta, Windsor hall (DSC02013)
    photo: {
      src: "/media/group/occasion-meetings.jpg",
      alt: "Delegates at round tables in a ballroom under a gilded ceiling and chandeliers",
    },
  },
  {
    title: "Events & celebrations",
    venue: "Across the family — led by Bellamonde Blu",
    href: "/occasions#events",
    // Blu, the lawn stage at night
    photo: {
      src: "/media/group/occasion-events.jpg",
      alt: "A stage of peach drapes and a rose wall, lit up on the lawn at night",
    },
  },
  {
    title: "Timeless weddings",
    venue: "Across the family — led by Cinderella Farms",
    href: "/occasions#weddings",
    // Cinderella Farms (DSC03375)
    photo: {
      src: "/media/group/occasion-weddings.jpg",
      alt: "A domed floral mandap with a brass bell on the lawn by day",
    },
  },
];

/** Bellamonde group home — the portfolio landing for all six properties. */
export default function GroupHome() {
  return (
    <>
      {/* Group hero — horizon-peel intro */}
      <GroupHero />

      {/* The collection */}
      <Section id="properties" className="bg-ivory">
        <Container>
          <SectionHeading
            eyebrow="The collection"
            title="Six ways to arrive."
            intro="From a riverside resort at Jim Corbett to city estates and celebration venues — every property under one name, one standard of welcome."
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
            {properties.map((p) => (
              <PropertyCard key={p.slug} p={p} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Occasions — cross-branding: each occasion routes to the property that
          owns it. Offset caption-card layout (heading left, intro right). */}
      <Section id="occasions" className="bg-ivory-soft">
        <Container>
          <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <BrassSeam align="left" className="mb-8 w-16" />
              <AnimatedHeading
                as="h2"
                text="Every occasion, one family."
                className="font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-forest-900"
              />
            </div>
            <Reveal delay={0.1}>
              <p className="max-w-md text-lg leading-relaxed text-ink-muted lg:ml-auto lg:pb-2">
                Boardrooms, banquet lawns and wedding grounds — the right
                Bellamonde address for whatever you&apos;re planning.
              </p>
            </Reveal>
          </div>

          <StaggerGrid className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
            {occasions.map((o) => (
              <StaggerItem key={o.title}>
                <Link href={o.href} className="group block">
                  <div className="overflow-hidden rounded-sm">
                    <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                      <SmartImage
                        src={o.photo.src}
                        alt={o.photo.alt}
                        ratio="1/1"
                        sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                  </div>
                  {/* Offset caption card riding the image's bottom edge. */}
                  <div className="relative z-10 -mt-12 ml-8 bg-ivory p-6 shadow-soft ring-1 ring-ink/5">
                    <h3 className="font-display text-2xl leading-tight text-forest-900">
                      {o.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-ink-muted">{o.venue}</p>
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

      {/* Guest words from across the family (spotlight layout). */}
      <GuestVoices slug="group" />

      {/* One family */}
      <Section id="about" className="bg-ivory">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="One family"
            title="Different places, one welcome."
            intro="Whether it's a private-pool suite on the Kosi or a wedding under city stars, every Bellamonde property runs on the same idea — space, ease, and a real person on the other end. Find one, and you've found the rest."
          />
        </Container>
      </Section>

      {/* Tagged — guests' own frames from across the properties. */}
      <TaggedWall slug="group" />

      {/* How to reach us — every property, switchable. */}
      <ReachUs
        slugs={reachOrder}
        title="How to reach us."
      />

      {/* Enquire */}
      <Section id="contact" className="bg-forest-950 text-ivory">
        <Container>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <p className="text-[0.7rem] uppercase tracking-[0.3em] text-brass-300">
              Enquire
            </p>
            <h2 className="mt-5 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-ivory">
              Tell us what you&apos;re planning.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/70">
              A stay, a wedding, an offsite — reach the group team and we&apos;ll
              point you to the right property.
            </p>
            <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
              <a
                href={`tel:${site.phones.reception.replace(/\s/g, "")}`}
                className="rounded-sm bg-brass px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-forest-950 transition-colors hover:bg-brass-400"
              >
                Call {site.phones.reception}
              </a>
              <a
                href={enquireWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-ivory/25 px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-brass hover:text-brass-300"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function PropertyCard({ p }: { p: Property }) {
  return (
    <Link
      href={p.href}
      className="group relative block overflow-hidden rounded-2xl ring-1 ring-ink/10 transition-shadow duration-300 hover:shadow-panel"
    >
      <div className="relative aspect-[4/5]">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-forest-600 via-forest-900 to-forest-950" />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/25 to-transparent"
        />
        {p.flagship && (
          <span className="absolute left-4 top-4 rounded-full bg-brass px-3 py-1 text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-forest-950">
            Flagship
          </span>
        )}
        {!p.ready && (
          <span className="absolute right-4 top-4 rounded-full border border-ivory/25 bg-forest-950/40 px-3 py-1 text-[0.56rem] uppercase tracking-[0.18em] text-ivory/75 backdrop-blur-sm">
            Opening soon
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-6">
          <p className="flex items-center gap-1.5 text-xs text-ivory/70">
            <MapPin className="size-3.5 shrink-0" />
            {p.location}
          </p>
          <h3 className="mt-2 font-display text-3xl leading-tight text-ivory">
            {p.name}
          </h3>
          {p.type && <p className="mt-1 text-sm text-ivory/65">{p.type}</p>}
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-300">
            {p.ready ? "Explore" : "Enquire"}
            <ArrowUpRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
