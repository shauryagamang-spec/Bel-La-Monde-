/**
 * Per-property photography for the shared template's slots. A property with no
 * entry keeps its placeholder frames. Files live in public/media/<slug>/.
 */
export type MediaImage = { src: string; alt: string };

export type PropertyMedia = {
  /** Weddings & events band, 4:3, plus the property's own line. */
  events?: MediaImage;
  eventsCopy?: string;
  /** "A closer look" grid, square tiles (8 reads best on the 4-column grid). */
  gallery?: MediaImage[];
  /** Experiences cards, 4:5 (4 fill the row). */
  experiences?: { intro: string; items: (MediaImage & { label: string })[] };
  /** "A walk through the place" — sticky 4:5 frame swaps with each caption. */
  spaces?: (MediaImage & { name: string; copy: string })[];
  /** Dining band, 4:3 — a muted loop with a poster, or a still. */
  dining?: { intro: string; video?: string; poster: string; alt: string };
  /** Offers cards. Inclusions must be confirmed by the property team. */
  offers?: { intro: string; items: { name: string; title: string; includes: string[] }[] };
  /** Story paragraph. */
  story?: string;
};

export const propertyMedia: Record<string, PropertyMedia> = {
  nh8: {
    events: {
      src: "/media/nh8/events-mandap.webp",
      alt: "Floral mandap lit in blush and gold at Bellamonde NH-8",
    },
    gallery: [
      { src: "/media/nh8/gallery-facade.webp", alt: "Buddha fountain at the NH-8 entrance" },
      { src: "/media/nh8/gallery-stage.webp", alt: "Wedding stage under a canopy of white florals" },
      { src: "/media/nh8/gallery-room.webp", alt: "Deluxe room with a sitting corner" },
      { src: "/media/nh8/gallery-venue.webp", alt: "Draped lawn venue set for an evening function" },
      { src: "/media/nh8/gallery-key.webp", alt: "Bellamonde key card handed over at the front desk" },
      { src: "/media/nh8/gallery-ballroom.webp", alt: "Chandelier-lit banquet hall" },
      { src: "/media/nh8/gallery-night.webp", alt: "Lawn venue glowing after dark" },
      { src: "/media/nh8/gallery-suite.webp", alt: "Twin room with padded headboard and warm wall lights" },
    ],
    eventsCopy:
      "Orchid Hall, the Carnation lawns and the Atrium: weddings, receptions and big nights out, with 60 rooms upstairs when the floor finally empties.",
    experiences: {
      intro:
        "Most guests come for a night near the airport. Plenty stay for what happens here after dark.",
      items: [
        { label: "Weddings & receptions", src: "/media/nh8/exp-weddings.webp", alt: "Draped mandap with crystal chandeliers in Orchid Hall" },
        { label: "Lantern-lit dinners", src: "/media/nh8/exp-lantern-dinners.webp", alt: "Lanterns, candles and florals on the lawn at night" },
        { label: "Festive nights", src: "/media/nh8/exp-festive.webp", alt: "Guests dancing at Rangratri, the Navratri night" },
        { label: "Live match screenings", src: "/media/nh8/exp-screenings.webp", alt: "Crowd watching a live football screening under coloured lights" },
      ],
    },
    spaces: [
      {
        name: "The arrival",
        copy: "Off NH-8, through the gate and round the Buddha fountain. The highway goes quiet about here.",
        src: "/media/nh8/space-arrival.webp",
        alt: "Buddha fountain and flower bed at the NH-8 entrance",
      },
      {
        name: "The lobby",
        copy: "Strands of light over a table of fresh florals. Someone is at the desk whatever time you land.",
        src: "/media/nh8/space-lobby.webp",
        alt: "Bead-strand chandelier above a floral table in the lobby",
      },
      {
        name: "The rooms",
        copy: "Sixty of them: Deluxe, Premium and Junior Suites. A proper bed, warm light and quiet enough to sleep through.",
        src: "/media/nh8/space-rooms.webp",
        alt: "Twin room with padded headboard and warm wall lights",
      },
      {
        name: "The celebrations",
        copy: "Halls and lawns that dress up for weddings, receptions and festive nights, a short drive from the terminal.",
        src: "/media/nh8/space-celebrations.webp",
        alt: "Chandelier aisle under a green canopy in Orchid Hall",
      },
    ],
    dining: {
      intro:
        "Lantern light, long tables and a room that works as well for breakfast before a flight as it does for dinner after one.",
      video: "/media/nh8/nh8-dining.mp4",
      poster: "/media/nh8/nh8-dining-poster.webp",
      alt: "The NH-8 restaurant, lantern-lit with tables set for service",
    },
    offers: {
      intro: "Two reasons to book direct: the night you land, and the weekend everyone flies in for.",
      items: [
        {
          name: "For the red-eye",
          title: "Land, sleep, fly.",
          includes: [
            "Deluxe or Premium room",
            "24×7 front desk, arrive any hour",
            "Minutes from the airport road",
          ],
        },
        {
          name: "The fly-in wedding",
          title: "One address for everyone.",
          includes: [
            "Orchid Hall, Carnation lawns or the Atrium",
            "60 rooms for your guests",
            "One team for the stay and the celebration",
          ],
        },
      ],
    },
    story:
      "A hotel for the in-between: the flight in, the meeting, the wedding weekend. Minutes off NH-8 and a short run from the airport, it pairs sixty quiet rooms with halls and lawns made for celebrating. Part of the Bellamonde family.",
  },
};