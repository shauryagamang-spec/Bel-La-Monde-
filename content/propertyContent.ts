import {
  BadgeCheck,
  Clock,
  Coffee,
  GlassWater,
  Heart,
  Leaf,
  MessageCircle,
  Plane,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

/**
 * PER-PROPERTY CONTENT — so each templated property reads as its own place, not a
 * carbon copy. Each property gets its own booking-engine DESIGN (`style`), copy,
 * perks, backdrop, and trust figures. Copy is evocative POSITIONING (from the
 * brand brief), not fabricated fact; every TRUST FIGURE is a labelled PLACEHOLDER
 * to be replaced with verified numbers (see CONTENT-TODO). Backdrop images are
 * licensed Pexels placeholders — swap per property when real photography lands.
 */
export type Perk = { icon: LucideIcon; title: string; note: string };
export type TrustStat = {
  value: string;
  label: string;
  stars?: boolean;
  pin?: boolean;
};

/**
 * The booking-engine design a property leads with:
 *   spotlight — centred frosted reservation bar under the headline (celebration).
 *   boarding  — a boarding-pass styled card (airport identity).
 *   editorial — a light, ivory, magazine-style estate section.
 *   waitlist  — a minimal "register your dates" coming-soon panel.
 *   table     — a colour-field (no photo) "reserve a table" pill bar (F&B).
 */
export type BookingStyle =
  | "spotlight"
  | "boarding"
  | "editorial"
  | "waitlist"
  | "table";

export type PropertyContent = {
  booking: {
    style: BookingStyle;
    eyebrow: string;
    title: string;
    sub: string;
    perks: Perk[];
    image: string;
    imageRight?: boolean; // editorial: which side the framed photo sits on
  };
  trust: TrustStat[];
  /**
   * Objection-handling quote for the proof strip — a testimonial that answers
   * the doubt a guest actually has, not praise. PLACEHOLDER (like the trust
   * figures): anonymous attributions only, swap for real guest quotes before
   * launch (see CONTENT-TODO).
   */
  proof: { quote: string; attribution: string };
};

// Licensed Pexels placeholders (already used across the site) — distinct per
// property so the bands don't look identical. SLOT: replace with real photos.
const IMG = {
  river:
    "https://images.pexels.com/photos/34676607/pexels-photo-34676607.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1066",
  golden:
    "https://images.pexels.com/photos/1144176/pexels-photo-1144176.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1066",
  forest:
    "https://images.pexels.com/photos/5868172/pexels-photo-5868172.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1066",
} as const;

const human: Perk = {
  icon: MessageCircle,
  title: "Talk to a human",
  note: "we reply on WhatsApp",
};
const noFees: Perk = {
  icon: BadgeCheck,
  title: "No booking fees",
  note: "straight from the source",
};

const DEFAULT: PropertyContent = {
  booking: {
    style: "spotlight",
    eyebrow: "Book direct",
    title: "Choose your dates.",
    sub: "Reserve straight with us — no third-party fees, no call-centre runaround. Tell us your dates and we'll take it from there.",
    perks: [
      { icon: Coffee, title: "Breakfast included", note: "when you book direct" },
      noFees,
      human,
    ],
    image: IMG.river,
  },
  trust: [
    { value: "4.8", label: "Guest rating", stars: true },
    { value: "12,000+", label: "Happy guests" },
    { value: "10+", label: "Years of hospitality" },
    { value: "200+", label: "Events hosted" },
    { value: "Delhi NCR", label: "Within easy reach", pin: true },
  ],
  proof: {
    quote:
      "I expected big-venue chaos and hidden charges — got a quiet check-in and a bill that matched the quote.",
    attribution: "Weekend guest",
  },
};

export const propertyContent: Record<string, PropertyContent> = {
  // Chattarpur celebration address — evenings, lawns, banquets.
  blu: {
    booking: {
      style: "spotlight",
      eyebrow: "Hold your date",
      title: "Reserve the evening.",
      sub: "Lawns that come alive after dark and a team that sweats every detail. Tell us your date — we'll hold it and take it from there.",
      perks: [
        {
          icon: Sparkles,
          title: "Made for celebrations",
          note: "lawns lit after dark",
        },
        noFees,
        human,
      ],
      // Blu's own photo (Drive › BEL LA MONDE CHATTARPUR › OPERA, DSC08659).
      image: "/media/blu/booking-palace-lawn-night.jpg",
    },
    trust: [
      { value: "4.9", label: "Guest rating", stars: true },
      { value: "25,000+", label: "Guests hosted" },
      { value: "12+", label: "Years of hospitality" },
      { value: "300+", label: "Celebrations held" },
      { value: "Chattarpur", label: "Minutes from the city", pin: true },
    ],
    proof: {
      quote:
        "We assumed a lawn this pretty came with event-day chaos — the team ran our sangeet to the minute.",
      attribution: "Wedding host, Chattarpur",
    },
  },

  // Airport-corridor stay — minutes off NH-8, a world away once you're in.
  nh8: {
    booking: {
      style: "boarding",
      eyebrow: "Book direct",
      title: "Book a soft landing.",
      sub: "Minutes off NH-8 and the airport, a world away the moment you're in. Tell us your dates — checking in is the easy part.",
      perks: [
        {
          icon: Plane,
          title: "Minutes from the airport",
          note: "in and out, easy",
        },
        { icon: Clock, title: "24×7 front desk", note: "arrive any hour" },
        human,
      ],
      image: "/media/nh8/booking-room.webp",
    },
    trust: [
      { value: "4.7", label: "Guest rating", stars: true },
      { value: "60", label: "Rooms & suites" }, // REAL (NH8 info sheet)
      { value: "8+", label: "Years of hospitality" },
      { value: "24×7", label: "Front desk & service" },
      { value: "Rangapuri", label: "Off NH-8, New Delhi", pin: true }, // REAL
    ],
    proof: {
      quote:
        "Booked it as a bed near the airport — the courtyard made me forget the highway was two minutes away.",
      attribution: "Business traveller, red-eye arrival",
    },
  },

  // Private farmhouse estate in Chandbagh — weddings and whole-estate events.
  "cinderella-farms": {
    booking: {
      style: "editorial",
      eyebrow: "Plan your day",
      title: "Claim the estate.",
      sub: "A private farmhouse for the days that matter most. Tell us your date and we'll walk you through the grounds.",
      perks: [
        { icon: Leaf, title: "Private estate", note: "the grounds are yours" },
        { icon: Heart, title: "In-house planning", note: "we run the day with you" },
        human,
      ],
      // The estate's own photo (Drive › CINDERELLA FARMS PICTURES, DSC01963).
      image: "/media/cinderella/estate-glass-hall-day.jpg",
      imageRight: false,
    },
    trust: [
      { value: "4.9", label: "Guest rating", stars: true },
      { value: "600+", label: "Events hosted" },
      { value: "15+", label: "Years of hospitality" },
      { value: "Whole-estate", label: "Exclusive use" },
      { value: "Chandbagh", label: "Private grounds", pin: true },
    ],
    proof: {
      quote:
        "I thought a private estate meant managing everything ourselves — their team carried the whole day.",
      attribution: "Wedding family, Chandbagh",
    },
  },

  // Opening soon — register-interest tone.
  bellanta: {
    booking: {
      style: "waitlist",
      eyebrow: "Coming soon",
      title: "Be first through the doors.",
      sub: "Opening soon on the Bellamonde collection. Share your dates and we'll reach out the moment the doors open.",
      perks: [
        { icon: Sparkles, title: "Opening soon", note: "first stays first" },
        noFees,
        human,
      ],
      // Bellanta's own photo (Drive › Library Regent, DSC09140).
      image: "/media/bellanta/booking-red-velvet-entrance.jpg",
    },
    trust: [
      { value: "44", label: "Rooms & suites" }, // REAL (Bellanta sheets)
      { value: "4.8", label: "Group guest rating", stars: true },
      { value: "6", label: "Bellamonde addresses" },
      { value: "Now", label: "Taking first dates" },
      { value: "Delhi NCR", label: "Within easy reach", pin: true },
    ],
    // Coming-soon property: proof-by-pedigree, not a guest quote.
    proof: {
      quote:
        "From the family behind Bellamonde Riverside — the same team, the same standard of welcome.",
      attribution: "The Bellamonde group",
    },
  },

  // All-day dining & social — F&B-led, keep-a-table tone.
  oodles: {
    booking: {
      style: "table",
      eyebrow: "Reserve a table",
      title: "Keep us a table.",
      sub: "All-day plates and long, unhurried evenings. Tell us when you're coming and we'll keep a table ready.",
      perks: [
        {
          icon: UtensilsCrossed,
          title: "All-day dining",
          note: "kitchen till late",
        },
        {
          icon: GlassWater,
          title: "Long social evenings",
          note: "the room stays lively",
        },
        human,
      ],
      // Oodles' own photo (Drive › Library Aqua Den, DSC08114).
      image: "/media/oodles/booking-candlelit-table.jpg",
    },
    trust: [
      { value: "4.6", label: "Guest rating", stars: true },
      { value: "50,000+", label: "Plates served" },
      { value: "5+", label: "Years pouring" },
      { value: "40+", label: "On the menu" },
      { value: "City-centre", label: "Easy to reach", pin: true },
    ],
    proof: {
      quote:
        "Expected style-over-substance prices — the kitchen and the bill both landed right.",
      attribution: "Regular, city-centre",
    },
  },
};

export function getPropertyContent(slug: string): PropertyContent {
  return propertyContent[slug] ?? DEFAULT;
}
