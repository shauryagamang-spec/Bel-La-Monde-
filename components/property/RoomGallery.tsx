"use client";
import { type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { BrassSeam } from "@/components/primitives/BrassSeam";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { SmartImage } from "@/components/media/SmartImage";
import { spotlightMove } from "@/components/primitives/SpotlightLink";
import { roomsFor, type BookableRoom } from "@/content/bookingCatalog";
import { mediaFor, type Photo } from "@/content/propertyMedia";

/**
 * Rooms marquee — the property's ACTUAL room categories (content/bookingCatalog:
 * real for Blu & Cinderella Farms, placeholders elsewhere) drifting on a
 * seamless, always-on loop. The list is rendered twice so translateX(-50%) is
 * exactly one copy → no seam; keeps drifting under the cursor (keyboard focus
 * pauses), freezes for reduced motion. Cards link into /book/[slug]. Photos come
 * from content/propertyMedia.ts (`rooms`, keyed by room slug); a room without
 * one keeps its placeholder frame.
 */
export function RoomGallery({ slug }: { slug: string }) {
  const rooms = roomsFor(slug);
  const photos = mediaFor(slug)?.rooms;
  if (rooms.length === 0) return null;
  // Short lists loop too tight — double up before duplicating for the seam.
  const strip = rooms.length < 3 ? [...rooms, ...rooms] : rooms;
  return (
    <Section className="bg-ivory">
      <Container>
        <BrassSeam align="left" className="mb-8 w-16" />
        <SectionHeading
          eyebrow="Stays"
          title="Rooms & suites."
          intro="Space, light, and a bed you won't want to leave — every room type drifting past on a loop."
          className="max-w-2xl"
        />
      </Container>

      <div className="mt-12 overflow-hidden">
        <div
          className="rooms-marquee"
          style={{ ["--rooms-duration" as string]: "50s" } as CSSProperties}
        >
          {[...strip, ...strip].map((room, i) => (
            <div
              key={`${room.slug}-${i}`}
              aria-hidden={i >= strip.length || undefined}
              className="mr-6 w-[80vw] shrink-0 sm:w-[22rem]"
            >
              <RoomCard
                room={room}
                photo={
                  photos?.[room.slug] ??
                  (room.image ? { src: room.image, alt: room.name } : undefined)
                }
                bookHref={`/book/${slug}`}
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function RoomCard({
  room,
  photo,
  bookHref,
}: {
  room: BookableRoom;
  photo?: Photo;
  bookHref: string;
}) {
  return (
    <article
      onPointerMove={spotlightMove}
      className="spotlight-card group relative overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10"
    >
      <div className="overflow-hidden">
        <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
          {photo ? (
            <SmartImage
              src={photo.src}
              alt={photo.alt}
              ratio="3/4"
              sizes="(min-width: 640px) 22rem, 80vw"
              style={
                photo.position ? { objectPosition: photo.position } : undefined
              }
            />
          ) : (
            <PlaceholderFrame
              ratio="3/4"
              label={`${room.name} — photo to come`}
            />
          )}
        </div>
      </div>
      <div className="p-6">
        <p className="eyebrow text-brass-600">
          {room.sqft} sq ft · {room.bedType}
        </p>
        <h3 className="mt-2 font-display text-2xl text-forest-900">
          {room.name}
        </h3>
        <p className="mt-2 text-sm text-ink-muted">{room.blurb}</p>
        <p className="mt-2 text-xs text-ink-muted">
          {room.occupancyLabel}
          {room.view ? ` · ${room.view}` : ""}
        </p>
        <Link
          href={bookHref}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-600"
        >
          View &amp; book <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
