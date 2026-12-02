/**
 * Per-property photography for the shared template's slots. A property with no
 * entry keeps its placeholder frames. Files live in public/media/<slug>/.
 */
export type MediaImage = { src: string; alt: string };

export type PropertyMedia = {
  /** Weddings & events band, 4:3. */
  events?: MediaImage;
  /** "A closer look" grid, square tiles (8 reads best on the 4-column grid). */
  gallery?: MediaImage[];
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
  },
};