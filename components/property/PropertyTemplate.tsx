import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  Check,
  Compass,
  Heart,
  MessageCircle,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { BrassSeam } from "@/components/primitives/BrassSeam";
import { Reveal } from "@/components/primitives/Reveal";
import { StaggerGrid, StaggerItem } from "@/components/primitives/Stagger";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { SmartImage } from "@/components/media/SmartImage";
import { PropertyHero } from "@/components/property/PropertyHero";
import { CinderellaHero } from "@/components/property/CinderellaHero";
import { Nh8Hero } from "@/components/property/Nh8Hero";
import { Nh8DecorFilm } from "@/components/property/Nh8DecorFilm";
import { Nh8Reels } from "@/components/property/Nh8Reels";
import { PropertyBookingBand } from "@/components/property/PropertyBookingBand";
import { PropertyTrustBar } from "@/components/property/PropertyTrustBar";
import { RoomGallery } from "@/components/property/RoomGallery";
import { PinnedSpaces } from "@/components/property/PinnedSpaces";
import { GuestVoices } from "@/components/property/GuestVoices";
import { TaggedWall } from "@/components/property/TaggedWall";
import { ReachUs } from "@/components/property/ReachUs";
import { properties, type Property } from "@/content/properties";
import { mediaFor, type Photo, type PropertyMedia } from "@/content/propertyMedia";
import { site } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { propertySchema } from "@/lib/schema";

/**
 * SHARED PROPERTY-SITE TEMPLATE (Bellamonde group).
 *
 * Implements the conversion blueprint every property follows — hero + booking,
 * rooms, experiences, dining, offers, weddings/events, getting-there, story,
 * gallery, contact. It renders on placeholder data so a new property has a full,
 * conversion-shaped site immediately; swap the placeholders for real media,
 * components and animation per property.
 *
 * NOT used by Riverside (that's the bespoke flagship at /riverside). Each section
 * below is a self-contained "slot" — replace its <PlaceholderFrame>/copy, or drop
 * in a richer component, without touching the others. A property's real photos
 * (and the captions on them) come from content/propertyMedia.ts; any section
 * without an entry there keeps its placeholder.
 */
export function PropertyTemplate({ slug }: { slug: string }) {
  const property = properties.find((p) => p.slug === slug);
  if (!property) return null;
  const media = mediaFor(property.slug);
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like to enquire about ${property.name}.`,
  )}`;

  return (
    <>
      <JsonLd data={propertySchema(property)} />
      {/* Bespoke intros: Cinderella's capsule preloader, NH-8's arrival-row
          reveal; every other property uses the shared signature-hero engine. */}
      {property.slug === "cinderella-farms" ? (
        <CinderellaHero property={property} />
      ) : property.slug === "nh8" ? (
        <Nh8Hero property={property} wa={wa} />
      ) : (
        <PropertyHero
          property={property}
          wa={wa}
          variant={property.heroVariant ?? "depth"}
        />
      )}
      {/* Proof strip within one scroll of the hero's claim (claim → proof →
          claim); the booking ask comes after the proof has landed. */}
      <PropertyTrustBar slug={property.slug} />
      {/* NH-8: slow-motion lobby film, the decor moment after the arrival. */}
      {property.slug === "nh8" && <Nh8DecorFilm />}
      <PropertyBookingBand property={property} />
      <RoomGallery slug={property.slug} />
      <Experiences media={media?.experiences} />
      <PinnedSpaces spaces={media?.spaces} />
      <Dining media={media?.dining} />
      {/* Guest voices after the product has been shown, before the offer ask. */}
      <GuestVoices slug={property.slug} />
      <Offers />
      <Events wa={wa} media={media?.events} />
      {/* Tagged wall follows the celebration pitch — guests' own frames. */}
      {/* NH-8: top Instagram reels as short muted previews. */}
      {property.slug === "nh8" && <Nh8Reels />}
      <TaggedWall slug={property.slug} />
      <ReachUs slugs={[property.slug]} />
      <Story property={property} />
      <Gallery photos={media?.gallery} />
      <ContactBand property={property} wa={wa} />
    </>
  );
}

/** A real photo in a locked-ratio frame, or the placeholder when there's none. */
function PhotoFrame({
  photo,
  ratio,
  sizes,
  label,
  hover = false,
}: {
  photo?: Photo;
  ratio: string;
  sizes: string;
  label?: string;
  /** Slow zoom on hover (events + gallery). */
  hover?: boolean;
}) {
  if (!photo) {
    return <PlaceholderFrame ratio={ratio} bare={!label} label={label} />;
  }
  return (
    <SmartImage
      src={photo.src}
      alt={photo.alt}
      ratio={ratio}
      sizes={sizes}
      hover={hover}
      style={photo.position ? { objectPosition: photo.position } : undefined}
    />
  );
}

/* 4 · EXPERIENCES / AMENITIES — the reason people come. */
const EXPERIENCE_ICONS = [Sparkles, Compass, Heart, CalendarDays];

function Experiences({ media }: { media?: PropertyMedia["experiences"] }) {
  const items: { label: string; photo?: Photo }[] = media?.items ?? [
    { label: "Experience one" },
    { label: "Experience two" },
    { label: "Experience three" },
    { label: "Experience four" },
  ];
  return (
    <Section className="bg-ivory-soft">
      <Container>
        <BrassSeam align="left" className="mb-8 w-16" />
        <SectionHeading
          eyebrow={media?.eyebrow ?? "Experiences"}
          title={media?.title ?? "Things to do here."}
          intro={
            media?.intro ??
            "The reason guests choose this property. Swap in the real experiences — and the photos that sell them."
          }
          className="max-w-2xl"
        />
        <StaggerGrid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ label, photo }, i) => {
            const Icon = EXPERIENCE_ICONS[i % EXPERIENCE_ICONS.length];
            return (
              <StaggerItem
                key={label}
                className="relative overflow-hidden rounded-xl ring-1 ring-ink/10"
              >
                <PhotoFrame
                  photo={photo}
                  ratio="4/5"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 to-transparent" />
                <span className="absolute left-4 top-4 grid size-9 place-items-center rounded-full border border-ivory/20 text-brass-300">
                  <Icon className="size-4.5" strokeWidth={1.6} />
                </span>
                <h3 className="absolute inset-x-0 bottom-0 p-5 font-display text-xl text-ivory">
                  {label}
                </h3>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </Container>
    </Section>
  );
}

/* 5 · DINING — its own photographed moment. */
function Dining({ media }: { media?: PropertyMedia["dining"] }) {
  return (
    <Section className="bg-ivory">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="overflow-hidden rounded-2xl ring-1 ring-ink/10">
            <PhotoFrame
              photo={media?.photo}
              ratio="4/3"
              sizes="(min-width: 1024px) 50vw, 100vw"
              label="Dining photo to come"
            />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Dining"
              title="At the table."
              intro={
                media?.intro ??
                "A kitchen worth staying in for. Add the restaurant, the signature dishes, the long-evening photography."
              }
              className="max-w-xl"
            />
            <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-brass-600">
              <UtensilsCrossed className="size-4" /> See the menu
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* 6 · OFFERS & PACKAGES — the direct-booking driver. */
function Offers() {
  return (
    <Section className="bg-ivory-soft">
      <Container>
        <BrassSeam className="mx-auto mb-8 w-24" />
        <SectionHeading
          eyebrow="Offers"
          title="Packages & offers."
          align="center"
          intro="Honeymoon, festive, weekend — the reasons to book now, and to book direct."
        />
        <StaggerGrid className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
          {[0, 1].map((i) => (
            <StaggerItem
              key={i}
              className="flex flex-col rounded-2xl border border-ink/10 bg-ivory p-8 shadow-soft"
            >
              <p className="eyebrow text-brass-600">Package name</p>
              <h3 className="mt-3 font-display text-3xl text-forest-900">
                What&apos;s included.
              </h3>
              <ul className="mt-5 flex flex-col gap-2.5 text-ink-muted">
                {[0, 1, 2].map((n) => (
                  <li key={n} className="flex items-center gap-3">
                    <Check className="size-4 text-brass-600" /> Inclusion line
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-600">
                Book this offer <ArrowRight className="size-4" />
              </span>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </Section>
  );
}

/* 7 · WEDDINGS & EVENTS — high-ticket, enquiry-driven. */
function Events({
  wa,
  media,
}: {
  wa: string;
  media?: PropertyMedia["events"];
}) {
  return (
    <Section className="bg-forest-950 text-ivory">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow text-brass-300">Weddings & events</p>
            <h2 className="mt-5 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-ivory">
              A place to celebrate.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/70">
              {media?.intro ??
                "Weddings, offsites and events. Add the venues, the capacities and the gallery — then send enquiries straight to the team."}
            </p>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-brass px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-forest-950 transition-colors hover:bg-brass-400"
            >
              Enquire about your event
            </a>
          </div>
          <Reveal className="overflow-hidden rounded-2xl ring-1 ring-ivory/10">
            <PhotoFrame
              photo={media?.photo}
              ratio="4/3"
              sizes="(min-width: 1024px) 50vw, 100vw"
              hover
            />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* 9 · STORY — short, atmospheric. */
function Story({ property }: { property: Property }) {
  return (
    <Section className="bg-ivory-soft">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-brass-600">Our story</p>
          <h2 className="mt-5 font-display text-display font-medium leading-[1.05] tracking-[-0.025em] text-forest-900">
            The idea behind {property.name}.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            A few atmospheric lines about the place, the people and the feeling —
            short, honest, unhurried. Part of the Bellamonde family.
          </p>
        </div>
      </Container>
    </Section>
  );
}

/* 10 · GALLERY. */
function Gallery({ photos }: { photos?: Photo[] }) {
  const tiles: (Photo | undefined)[] = photos ?? Array.from({ length: 8 });
  return (
    <Section className="bg-ivory">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="A closer look."
          align="center"
        />
        <StaggerGrid
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
          stagger={0.06}
        >
          {tiles.map((photo, i) => (
            <StaggerItem key={photo?.src ?? i} className="overflow-hidden rounded-lg">
              <PhotoFrame
                photo={photo}
                ratio="1/1"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                hover
              />
            </StaggerItem>
          ))}
        </StaggerGrid>
        {!photos && (
          <p className="mt-6 flex items-center justify-center gap-2 text-[0.62rem] uppercase tracking-[0.28em] text-ink-muted">
            <Camera className="size-3.5" /> Real photography to come
          </p>
        )}
      </Container>
    </Section>
  );
}

/* 11 · CONTACT + WHATSAPP. */
function ContactBand({ property, wa }: { property: Property; wa: string }) {
  return (
    <Section className="bg-forest-950 text-ivory">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="eyebrow text-brass-300">Contact</p>
          <h2 className="mt-5 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-ivory">
            Come stay with us.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/70">
            Reach {property.name} directly — we&apos;ll help with dates, spaces
            and everything in between.
          </p>
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href={`tel:${site.phones.reservations.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-sm bg-brass px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-forest-950 transition-colors hover:bg-brass-400"
            >
              <Phone className="size-4" /> Call us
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
            href="/#properties"
            className="mt-10 text-[0.62rem] uppercase tracking-[0.28em] text-ivory/40 transition-colors hover:text-brass-300"
          >
            ← All Bellamonde properties
          </Link>
        </div>
      </Container>
    </Section>
  );
}
