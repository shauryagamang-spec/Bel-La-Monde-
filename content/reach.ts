import { site } from "@/content/site";

/**
 * "HOW TO REACH US" — per-property arrival data.
 *
 * GUARDRAIL: no invented distances or drive times. Each route is an ORIGIN
 * (a real airport / station / metro) and the guest gets a live Google Maps route
 * with the real, current drive time. Addresses are real where we have them:
 *   - Riverside: site.address (from bellamonderiverside.com)
 *   - NH-8: the NH8 info sheet
 *   - Blu / Cinderella Farms: AREA only (exact address [CONFIRM]) → the map shows
 *     the locality and says so.
 *   - Bellanta / Oodles: location not yet supplied → no map, "ask for the pin".
 * `note` is the slot for the property's own arrival tips (parking, gate, last
 * mile) — send them and they render under the routes. Logged in CONTENT-TODO.md.
 */

export type RouteMode = "air" | "rail" | "metro" | "road";

export type ReachRoute = {
  mode: RouteMode;
  label: string; // "By air"
  from: string; // shown: "Indira Gandhi International Airport (T3)"
  origin: string; // Google Maps origin query
};

export type Reach = {
  slug: string;
  name: string;
  address: string | null; // null = not yet supplied
  exactPin: boolean; // false = map shows the area, not the gate
  mapQuery: string | null; // Google Maps destination / embed query
  routes: ReachRoute[];
  note?: string;
};

const IGI_T3: Omit<ReachRoute, "mode" | "label"> = {
  from: "Indira Gandhi International Airport (T3)",
  origin: "Indira Gandhi International Airport Terminal 3, New Delhi",
};
const NDLS: Omit<ReachRoute, "mode" | "label"> = {
  from: "New Delhi Railway Station",
  origin: "New Delhi Railway Station",
};

export const reach: Record<string, Reach> = {
  riverside: {
    slug: "riverside",
    name: "Bellamonde Riverside",
    address: site.address.full,
    exactPin: true,
    mapQuery: `Bel-La Monde Riverside Resort, ${site.address.full}`,
    routes: [
      {
        mode: "road",
        label: "By road",
        from: "From Delhi",
        origin: "New Delhi",
      },
      {
        mode: "rail",
        label: "By rail",
        from: "Ramnagar Railway Station",
        origin: "Ramnagar Railway Station, Uttarakhand",
      },
      {
        mode: "air",
        label: "By air",
        from: "Pantnagar Airport",
        origin: "Pantnagar Airport, Uttarakhand",
      },
    ],
  },
  nh8: {
    slug: "nh8",
    name: "Bellamonde NH-8",
    address:
      "NH 8, Gurgaon–Delhi Expressway, Near Shiv Murti Service Lane, Westend Green, Rangapuri, New Delhi 110038",
    exactPin: true,
    mapQuery:
      "Near Shiv Murti, Westend Green, Rangapuri, New Delhi 110038",
    routes: [
      { mode: "air", label: "By air", ...IGI_T3 },
      {
        mode: "metro",
        label: "By metro",
        from: "Delhi Aerocity Metro (Airport Express)",
        origin: "Delhi Aerocity Metro Station",
      },
      {
        mode: "road",
        label: "By road",
        from: "From Gurugram, Cyber City",
        origin: "Cyber City, Gurugram",
      },
      { mode: "rail", label: "By rail", ...NDLS },
    ],
  },
  blu: {
    slug: "blu",
    name: "Bellamonde Blu",
    address: "Chattarpur, New Delhi",
    exactPin: false,
    mapQuery: "Chhatarpur, New Delhi",
    routes: [
      { mode: "air", label: "By air", ...IGI_T3 },
      {
        mode: "metro",
        label: "By metro",
        from: "Chhatarpur Metro (Yellow Line)",
        origin: "Chhatarpur Metro Station, New Delhi",
      },
      { mode: "rail", label: "By rail", ...NDLS },
    ],
  },
  "cinderella-farms": {
    slug: "cinderella-farms",
    name: "Cinderella Farms",
    address: "Chandbagh, Chhatarpur, New Delhi",
    exactPin: false,
    mapQuery: "Chhatarpur, New Delhi",
    routes: [
      { mode: "air", label: "By air", ...IGI_T3 },
      {
        mode: "metro",
        label: "By metro",
        from: "Chhatarpur Metro (Yellow Line)",
        origin: "Chhatarpur Metro Station, New Delhi",
      },
      { mode: "rail", label: "By rail", ...NDLS },
    ],
  },
  bellanta: {
    slug: "bellanta",
    name: "Bellanta",
    address: null,
    exactPin: false,
    mapQuery: null,
    routes: [],
  },
  oodles: {
    slug: "oodles",
    name: "Oodles",
    address: null,
    exactPin: false,
    mapQuery: null,
    routes: [],
  },
};

/** Group-home order: flagship first, then the collection. */
export const reachOrder = [
  "riverside",
  "blu",
  "nh8",
  "cinderella-farms",
  "bellanta",
  "oodles",
];

export const mapsDirections = (destination: string, origin?: string) =>
  `https://www.google.com/maps/dir/?api=1${
    origin ? `&origin=${encodeURIComponent(origin)}` : ""
  }&destination=${encodeURIComponent(destination)}&travelmode=driving`;

export const mapsSearch = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/** Keyless Google Maps embed (loaded only after the guest asks for it). */
export const mapsEmbed = (q: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
