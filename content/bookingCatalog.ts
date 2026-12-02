/**
 * BOOKING CATALOG — rooms + rate plans per property for the room galleries and
 * the internal booking flow (/book/[property]).
 *
 * BLU, CINDERELLA FARMS, NH-8 and BELLANTA room categories are REAL — from the
 * client's sheets (Hotel_Room_Categories 2026-08-25; NH8 Information Sheet +
 * Bellanta room details 2026-08-26): names, sizes, beds, occupancy, views,
 * features, room counts and descriptions. ("be-lamonde chattarpur hotel" =
 * Cinderella Farms, per client.) NH-8's street address: NH 8, Gurgaon–Delhi
 * Expressway, Near Shiv Murti Service Lane, Westend Green, Rangapuri,
 * New Delhi 110038.
 *
 * Still PLACEHOLDER: ALL RATES (no sheet carries any), the Oodles room list,
 * and NH-8 occupancy (not stated — using 2 adults, suite [CONFIRM]). Nothing is
 * charged from this data; the server re-prices from this file and the team
 * confirms the final rate.
 */
export type RatePlan = {
  id: string;
  name: string;
  inclusions: string[];
  /** ₹ per night — PLACEHOLDER. */
  rate: number;
  /** Optional struck-through comparison rate — PLACEHOLDER. */
  compareAt?: number;
  note?: string;
};

export type BookableRoom = {
  slug: string;
  name: string;
  /** Real where stated on the sheet. */
  sqft: number;
  /** Number of rooms in this category (real for Blu / Cinderella Farms). */
  count?: number;
  bedType: string;
  occupancyLabel: string;
  maxGuests: number;
  view?: string;
  features: string[];
  blurb: string;
  plans: RatePlan[];
  /** Real photo (public/media); a placeholder frame renders when absent. */
  image?: string;
};

const DIRECT_NOTE =
  "No payment is taken online yet — the reservations team confirms availability and payment on WhatsApp or phone.";

function plans(base: number): RatePlan[] {
  return [
    {
      id: "direct-breakfast",
      name: "Direct Rate — Breakfast Inclusive",
      inclusions: [
        "Daily breakfast for two",
        "Best-rate promise when you book direct",
        "Flexible dates on request",
      ],
      rate: base,
      compareAt: Math.round(base * 1.2),
      note: DIRECT_NOTE,
    },
    {
      id: "room-only",
      name: "Room Only",
      inclusions: ["Accommodation on room-only basis"],
      rate: Math.round(base * 0.88),
      note: DIRECT_NOTE,
    },
  ];
}

// Real feature sets from the sheet, tidied for display.
const DELUXE_FEATURES = [
  "Air conditioning",
  "TV",
  "Wi-Fi",
  "Writing table",
  "In-room locker",
  "Mini fridge",
  "Washroom amenities",
];
const JUNIOR_FEATURES = [...DELUXE_FEATURES, "Bathtub"];
const SUITE_FEATURES = [
  "Separate living area",
  "Air conditioning",
  "TV",
  "Wi-Fi",
  "In-room locker",
  "Mini fridge",
  "Premium washroom amenities",
  "Bathtub",
];

export const bookingCatalog: Record<string, BookableRoom[]> = {
  // REAL categories (client sheet). Rates placeholder.
  blu: [
    {
      slug: "deluxe-room",
      name: "Deluxe Room",
      sqft: 250,
      count: 46,
      bedType: "King / Twin",
      occupancyLabel: "2 adults",
      maxGuests: 2,
      view: "Garden view",
      features: DELUXE_FEATURES,
      blurb: "Comfortable room suitable for business and leisure stays.",
      plans: plans(7500),
    },
    {
      slug: "junior-suite",
      name: "Junior Suite",
      sqft: 350,
      count: 1,
      bedType: "King",
      occupancyLabel: "2 adults + 1 child",
      maxGuests: 3,
      view: "Garden view",
      features: JUNIOR_FEATURES,
      blurb: "Spacious room with enhanced comfort and modern amenities.",
      plans: plans(9500),
    },
    {
      slug: "suite",
      name: "Suite",
      sqft: 550,
      count: 2,
      bedType: "King",
      occupancyLabel: "2 adults + 2 children",
      maxGuests: 4,
      view: "Garden view",
      features: SUITE_FEATURES,
      blurb: "Spacious suite offering a separate living area and enhanced comfort.",
      plans: plans(12500),
    },
  ],

  // REAL categories (client sheet — "be-lamonde chattarpur hotel"). Rates placeholder.
  "cinderella-farms": [
    {
      slug: "deluxe-room",
      name: "Deluxe Room",
      sqft: 250,
      count: 35,
      bedType: "King / Twin",
      occupancyLabel: "2 adults",
      maxGuests: 2,
      features: DELUXE_FEATURES,
      blurb: "Comfortable room suitable for business and leisure stays.",
      plans: plans(8500),
    },
    {
      slug: "junior-suite",
      name: "Junior Suite",
      sqft: 350,
      count: 6,
      bedType: "King",
      occupancyLabel: "2 adults + 1 child",
      maxGuests: 3,
      // Sheet lists NO bathtub for this hotel's Junior Suite (unlike Blu's).
      features: DELUXE_FEATURES,
      blurb: "Spacious room with enhanced comfort and modern amenities.",
      plans: plans(10500),
    },
    {
      slug: "presidential-suite",
      name: "Presidential Suite",
      sqft: 500,
      count: 2,
      bedType: "King",
      occupancyLabel: "2 adults + 2 children",
      maxGuests: 4,
      features: SUITE_FEATURES,
      blurb: "Spacious suite offering a separate living area and enhanced comfort.",
      plans: plans(15500),
    },
  ],

  // REAL categories (NH8 Information Sheet, 2026-08-26). 60 rooms total.
  // Occupancy is NOT stated on the sheet — 2 adults assumed; suite [CONFIRM]
  // (its living room has a sofa-cum-bed, suggesting up to 4).
  nh8: [
    {
      slug: "deluxe-room",
      name: "Deluxe Room",
      sqft: 240,
      count: 50,
      bedType: "King / Twin",
      occupancyLabel: "2 adults",
      maxGuests: 2,
      view: "Some rooms pool-facing",
      features: [
        "Premium bedding",
        "55-inch LED TV",
        "Working desk & chair",
        "Room-controlled AC",
        "Hospitality tray & water bottles",
        "Wi-Fi",
        "Electronic door key & safe",
        "Hair dryer",
        "Bathroom amenities",
      ],
      blurb:
        "A refined retreat with elegant interiors, warm wooden finishes and a large window — some rooms look over the pool.",
      plans: plans(8500),
      image: "/media/nh8/room-deluxe.webp",
    },
    {
      slug: "premium-room",
      name: "Premium Room",
      sqft: 340,
      count: 8,
      bedType: "King",
      occupancyLabel: "2 adults",
      maxGuests: 2,
      features: [
        "Premium bedding",
        "65-inch LED TV",
        "Lounge seating",
        "Ceiling decorative lighting",
        "Working desk & chair",
        "Room-controlled AC",
        "Wi-Fi",
        "Electronic door key & safe",
        "Hair dryer",
      ],
      blurb:
        "A modern, spacious retreat with neutral décor, ambient lighting, rich wooden flooring and a 65-inch TV.",
      plans: plans(10500),
      image: "/media/nh8/room-premium.webp",
    },
    {
      slug: "junior-suite",
      name: "Junior Suite",
      sqft: 620,
      count: 2,
      bedType: "King",
      occupancyLabel: "2 adults", // [CONFIRM] sofa-cum-bed may allow more
      maxGuests: 4,
      view: "Pool view",
      features: [
        "Separate living room with sofa-cum-bed & TV",
        "Marble bathroom with bathtub & glass shower",
        "55-inch LED TV",
        "Room-controlled AC",
        "Wi-Fi",
        "Electronic door key & safe",
        "Hospitality tray & water bottles",
      ],
      blurb:
        "A separate living area, abundant natural light and pool views, with a marble-finished bathroom, bathtub and glass-enclosed shower.",
      plans: plans(14500),
      image: "/media/nh8/room-junior-suite.webp",
    },
  ],

  // REAL categories (Bellanta room details + categories sheets, 2026-08-26).
  // 44 rooms total. Premium view: categories sheet says "Resort view", the
  // details doc says non-garden — using the sheet; [CONFIRM].
  bellanta: [
    {
      slug: "deluxe-garden-view",
      name: "Deluxe Room — Garden View",
      sqft: 340,
      count: 27,
      bedType: "King / Twin",
      occupancyLabel: "2 adults",
      maxGuests: 2,
      view: "Garden view · balcony",
      features: [
        "Air conditioning",
        "Flat-screen TV",
        "Wi-Fi",
        "Work desk & chair",
        "Safe locker",
        "Wardrobe",
        "Tea & coffee facilities",
        "Hot & cold water",
        "Daily housekeeping",
        "Room service",
      ],
      blurb:
        "A comfortable, well-appointed room with a balcony over the gardens — ideal for short and extended stays.",
      plans: plans(7500),
    },
    {
      slug: "deluxe-room",
      name: "Deluxe Room — Non-Garden View",
      sqft: 340,
      count: 9,
      bedType: "King / Twin",
      occupancyLabel: "2 adults",
      maxGuests: 2,
      features: [
        "Air conditioning",
        "Flat-screen TV",
        "Wi-Fi",
        "Work desk & chair",
        "Safe locker",
        "Wardrobe",
        "Tea & coffee facilities",
        "Hot & cold water",
        "Daily housekeeping",
        "Room service",
      ],
      blurb:
        "The same well-appointed comfort, facing away from the gardens — the value pick.",
      plans: plans(7000),
    },
    {
      slug: "premium-bathtub",
      name: "Premium Room with Bathtub",
      sqft: 340,
      count: 7,
      bedType: "King / Twin",
      occupancyLabel: "2 adults",
      maxGuests: 2,
      view: "Resort view",
      features: [
        "Bathtub",
        "Air conditioning",
        "Flat-screen TV",
        "Wi-Fi",
        "Work desk & chair",
        "Safe locker",
        "Wardrobe",
        "Tea & coffee facilities",
        "Daily housekeeping",
        "Room service",
      ],
      blurb:
        "The Deluxe comforts plus a bathtub — for guests who end the day with a long soak.",
      plans: plans(9000),
    },
    {
      slug: "family-suite",
      name: "Family Suite",
      sqft: 600,
      count: 1,
      bedType: "King",
      occupancyLabel: "2 adults",
      maxGuests: 2,
      view: "Garden view · balcony",
      features: [
        "Separate living & seating area",
        "Sofa seating",
        "Air conditioning",
        "Flat-screen TV",
        "Wi-Fi",
        "Work desk",
        "Wardrobe",
        "Tea & coffee facilities",
        "Safe locker",
        "Daily housekeeping",
      ],
      blurb:
        "An elevated 600 sq ft suite with a separate living area and a balcony over the gardens — for leisure, business and special occasions.",
      plans: plans(12500),
    },
  ],
  oodles: [
    {
      slug: "stay-room",
      name: "Stay Room",
      sqft: 320,
      bedType: "Queen",
      occupancyLabel: "2 adults",
      maxGuests: 2,
      features: DELUXE_FEATURES,
      blurb: "Simple rooms above the dining room — stay where you ate.",
      plans: plans(7000),
    },
  ],
};

export function roomsFor(slug: string): BookableRoom[] {
  return bookingCatalog[slug] ?? [];
}
