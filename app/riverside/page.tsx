import { ScrollExpandHero } from "@/components/sections/ScrollExpandHero";
import { TrustBar } from "@/components/sections/TrustBar";
import { RoomsCarousel } from "@/components/sections/RoomsCarousel";
import { ExperienceTiles } from "@/components/sections/ExperienceTiles";
import { ExperienceCategories } from "@/components/sections/ExperienceCategories";
import { ValueStack } from "@/components/sections/ValueStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { WildlifeReveal } from "@/components/sections/WildlifeReveal";
import { HotelActivities } from "@/components/sections/HotelActivities";
import { OfferStrip } from "@/components/sections/OfferStrip";
import { InstagramUGC } from "@/components/sections/InstagramUGC";
import { Faqs } from "@/components/sections/Faqs";
import { ReachUs } from "@/components/property/ReachUs";
import { BookingInvite } from "@/components/sections/BookingInvite";
import { JsonLd } from "@/components/seo/JsonLd";
import { lodgingSchema } from "@/lib/schema";
import { riversideMedia } from "@/content/riversideMedia";

/** Bellamonde Riverside — the flagship property home (moved here from / when the
 *  group site went live; / is now the Bellamonde group landing). */
export default function RiversideHome() {
  return (
    <>
      {/* Riverside's Resort schema, scoped to this page (the group Organization
          schema in the layout covers everywhere else). */}
      <JsonLd data={lodgingSchema()} />
      {/* Hero video — web-compressed (27MB vs the 99MB master) + poster. */}
      <ScrollExpandHero
        videoSrc="/media/BellaMond-web.mp4"
        posterSrc="/media/hero-poster.jpg"
      />
      <BookingInvite />
      <TrustBar />
      <RoomsCarousel />
      <ExperienceTiles />
      <ExperienceCategories />
      <ValueStack />
      <Testimonials />
      {/* Real Corbett wildlife from the resort's footage where we have it
          (content/riversideMedia.ts); licensed stock otherwise. */}
      <WildlifeReveal
        before={
          riversideMedia.wildlife.before ?? {
            src: "https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900",
            alt: "A Bengal tiger wading through water",
            name: "Tiger",
            tag: "Royal Bengal · Corbett",
          }
        }
        after={
          riversideMedia.wildlife.after ?? {
            src: "https://images.pexels.com/photos/5373904/pexels-photo-5373904.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=900",
            alt: "An elephant bathing in a river",
            name: "Elephant",
            tag: "Asiatic · Corbett",
          }
        }
      />
      <HotelActivities />
      <OfferStrip />
      <InstagramUGC />
      <Faqs />
      {/* Added section — existing Riverside content unchanged. */}
      <ReachUs slugs={["riverside"]} intro="On the Kosi at Dhikuli, a short drive from Ramnagar — the address, the ways in, and a live route from wherever you're starting." />
    </>
  );
}
