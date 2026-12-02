// The Bellamonde group portfolio. Riverside is the flagship (real content, full
// site). The other five are CLEARLY-LABELLED PLACEHOLDERS — send real location,
// type, one-liner and photos to finish them (see CONTENT-TODO). Nothing about
// them is fabricated: unknown fields say "Coming soon".

// The hero "signature mechanic" a property leads with (each property earns its
// own — contrast is the product). Riverside keeps its bespoke ScrollExpandHero
// and is not in this list.
//   depth    — the default: a 3-plane parallax depth stack.
//   daynight — Chattarpur/Blu: one frame scrubbed empty-lawn → lit celebration.
//   seam     — NH-8: two panels, a lit brass seam opening the calm side wider.
//   type     — Oodles: typography is the subject, imagery is the texture.
export type HeroVariant = "depth" | "daynight" | "seam" | "type";

export type Property = {
  slug: string;
  name: string;
  location: string; // real where known, else "Coming soon"
  type: string; // shown only when confirmed (empty for placeholders)
  tagline: string;
  href: string;
  image?: string; // home-page card photo, 4:5 (/media/<slug>/card.jpg = the property's own photo)
  ready: boolean; // true = full site; false = placeholder page
  flagship?: boolean;
  heroVariant?: HeroVariant; // signature hero mechanic (defaults to "depth")
};

export const properties: Property[] = [
  {
    slug: "riverside",
    name: "Bellamonde Riverside",
    location: "Dhikuli · Jim Corbett",
    type: "Riverside resort",
    tagline:
      "A luxury resort on the banks of the Kosi — private-pool suites, and Corbett a jeep-ride away.",
    href: "/riverside",
    image:
      "https://images.pexels.com/photos/1144176/pexels-photo-1144176.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=1250",
    ready: true,
    flagship: true,
  },
  {
    slug: "blu",
    name: "Bellamonde Blu",
    location: "Chattarpur · New Delhi",
    type: "",
    tagline: "Opening soon on the Bellamonde collection.",
    href: "/blu",
    image: "/media/blu/card.jpg", // the lawn after dark (OPERA DSC04705)
    ready: false,
    heroVariant: "daynight", // the day-to-night celebration scrub
  },
  {
    slug: "nh8",
    name: "Bellamonde NH-8",
    // Real address (NH8 info sheet): NH 8, Gurgaon–Delhi Expressway, Near Shiv
    // Murti Service Lane, Westend Green, Rangapuri, New Delhi 110038.
    location: "NH-8 · Rangapuri, New Delhi",
    type: "",
    tagline: "Opening soon on the Bellamonde collection.",
    href: "/nh8",
    image: "/media/nh8/card.jpg", // the arrival court (PROPRTY SHOOT DSC02724)
    ready: false,
    heroVariant: "seam", // motorway ↔ courtyard, brass seam opens the calm side
  },
  {
    slug: "cinderella-farms",
    name: "Cinderella Farms",
    location: "Chandbagh · Chhatarpur, New Delhi",
    type: "",
    tagline: "Opening soon on the Bellamonde collection.",
    href: "/cinderella-farms",
    image: "/media/cinderella/card.jpg", // the glass hall at dusk (DSC03116)
    ready: false,
  },
  {
    slug: "bellanta",
    name: "Bellanta",
    location: "Coming soon",
    type: "",
    tagline: "Opening soon on the Bellamonde collection.",
    href: "/bellanta",
    image: "/media/bellanta/card.jpg", // the Oakwood lawn at dusk (DSC08777)
    ready: false,
  },
  {
    slug: "oodles",
    name: "Oodles",
    location: "Coming soon",
    type: "",
    tagline: "Opening soon on the Bellamonde collection.",
    href: "/oodles",
    image: "/media/oodles/card.jpg", // the Pamona ballroom (DSC06899)
    ready: false,
    heroVariant: "type", // typographic hero — type is the subject
  },
];

export const groupBrand = {
  name: "Bellamonde",
  descriptor: "Hotels & Resorts",
  tagline:
    "A family of luxury resorts, retreats and celebration venues — one name across North India.",
};

// Group-level nav (used on the group home + placeholder property pages).
export const groupNav = [
  { label: "Properties", href: "/#properties" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

// Routes that belong to the Riverside property; everything else is group-level.
// Shared by TopNav + Footer so the chrome (nav, footer) adapts consistently.
export const RIVERSIDE_PREFIXES = [
  "/riverside",
  "/stays",
  "/experiences",
  "/dining",
  "/weddings",
  "/corporate",
  "/offers",
  "/gallery",
  "/contact",
];

export function isRiversidePath(pathname: string): boolean {
  return RIVERSIDE_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
}
