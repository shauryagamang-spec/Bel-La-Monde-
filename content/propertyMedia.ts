/**
 * Per-property photography for the shared template's slots. A property with no
 * entry keeps its placeholder frames. Files live in public/media/<slug>/.
 */
export type MediaImage = { src: string; alt: string };

/** A photo, with an optional CSS object-position for when the centre crop misses. */
export type Photo = MediaImage & { position?: string };

export type PropertyMedia = {
  /** Hero plate (depth/type heroes; the DAY plate of the day→night scrub). */
  hero?: Photo;
  /** Night plate for the day→night hero scrub (Blu): same view as `hero`, lit. */
  heroNight?: Photo;
  /** Room photos keyed by the room slug in content/bookingCatalog.ts. */
  rooms?: Record<string, Photo>;
  /** Weddings & events band, 4:3, plus the property's own line. */
  events?: MediaImage;
  eventsCopy?: string;
  /** "A closer look" grid, square tiles (8 reads best on the 4-column grid). */
  gallery?: MediaImage[];
  /** Experiences cards, 4:5 (4 fill the row). */
  experiences?: {
    /** Section eyebrow / title, when the property has its own. */
    eyebrow?: string;
    title?: string;
    intro: string;
    items: (MediaImage & { label: string })[];
  };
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
  "cinderella-farms": {
    hero:
      // CINDERELLA FARMS PICTURES › DSC03116
      { src: "/media/cinderella/hero-glass-hall-dusk.jpg", alt: "The glass hall lit up at dusk, with dinner tables set out on the lawn" },
    experiences: {
      eyebrow: "Celebrations",
      title: "Day to night, one estate.",
      intro:
        "Ceremonies on the lawns by day, receptions under the chandeliers after dark — every space dressed for your occasion.",
      items: [
        // CINDERELLA FARMS PICTURES › DSC03375
        { label: "Ceremonies by day", src: "/media/cinderella/celebrate-day-mandap.jpg", alt: "A domed floral mandap on the lawn by day, with rows of gold chairs" },
        // CINDERELLA FARMS PICTURES › DSC03538
        { label: "Evenings on the lawn", src: "/media/cinderella/celebrate-lawn-evening.jpg", alt: "Round tables under pink drapes on the lawn at night" },
        // CINDERELLA FARMS PICTURES › DSC03537
        { label: "Floral aisles", src: "/media/cinderella/celebrate-floral-aisle.jpg", alt: "A lit aisle lined with roses, leading to a floral pavilion at night" },
        // CINDERELLA FARMS PICTURES › DSC03531
        { label: "Receptions in the halls", src: "/media/cinderella/celebrate-pink-hall.jpg", alt: "A hall under a pink flower ceiling and crystal chandeliers, with lounge seating" },
      ],
    },
    spaces: [
      // CINDERELLA FARMS PICTURES › DSC03343
      {
        name: "The arrival",
        copy: "Through the Cinderella gate and down a long, hedge-lined drive — the road noise drops away behind you.",
        src: "/media/cinderella/space-arrival-gate.jpg",
        alt: "The Cinderella Farms gate by day",
      },
      // CINDERELLA FARMS PICTURES › DSC03349
      {
        name: "The glass conservatory",
        copy: "A domed glass room under a crystal chandelier, where the sun draws patterns across the floor.",
        src: "/media/cinderella/space-glass-conservatory.jpg",
        alt: "The domed glass conservatory with its crystal chandelier, by day",
      },
      // CINDERELLA FARMS PICTURES › DSC08283
      {
        name: "The halls",
        copy: "Two grand halls, dressed with flower ceilings and crystal chandeliers for each celebration.",
        src: "/media/cinderella/space-gold-hall.jpg",
        alt: "A hall dressed in gold, with a flower ceiling and crystal chandeliers",
      },
      // CINDERELLA FARMS PICTURES › DSC03390
      {
        name: "The grounds",
        copy: "Open lawns ringed with palms and old trees — set for a ceremony by day, or lit for the night.",
        src: "/media/cinderella/space-lawns.jpg",
        alt: "The lawn by day, with a glass hall beyond the trees",
      },
    ],
    // CINDERELLA FARMS PICTURES › DSC00744
    dining: {
      intro:
        "Live food counters out on the lawns, long dinners in the halls — the kitchen keeps pace with the celebration.",
      poster: "/media/cinderella/dining-live-counters.jpg",
      alt: "Lit food counters with desserts and platters on the lawn at night",
    },
    events:
      // CINDERELLA FARMS PICTURES › DSC03144
      { src: "/media/cinderella/events-lit-stage.jpg", alt: "A lit floral stage on the lawn at night, with candles along the walkway" },
    eventsCopy:
      "Weddings, receptions and haldi mornings — on the lawns or in the halls, with the whole estate dressed for your day.",
    gallery: [
      // CINDERELLA FARMS PICTURES › DSC00713
      { src: "/media/cinderella/gallery-glass-room-chandelier.jpg", alt: "A crystal chandelier in a glass room at night" },
      // CINDERELLA FARMS PICTURES › DSC03118
      { src: "/media/cinderella/gallery-floral-pavilion-dusk.jpg", alt: "A floral pavilion over a fountain on the lawn at dusk" },
      // CINDERELLA FARMS PICTURES › DSC08276
      { src: "/media/cinderella/gallery-gold-stage.jpg", alt: "A round gold stage framed by a wall of roses" },
      // CINDERELLA FARMS PICTURES › DSC01953
      { src: "/media/cinderella/gallery-hall-chandelier.jpg", alt: "A hall under a crystal chandelier and flower ceiling" },
      // CINDERELLA FARMS PICTURES › DSC06742
      { src: "/media/cinderella/gallery-lawn-tables-day.jpg", alt: "Tables in pink on the lawn by day, in front of a white pavilion" },
      // CINDERELLA FARMS PICTURES › DSC08259
      { src: "/media/cinderella/gallery-gold-corridor.jpg", alt: "A mirrored corridor lined with flower urns and chandeliers" },
      // CINDERELLA FARMS PICTURES › DSC00739
      { src: "/media/cinderella/gallery-glass-hall-night.jpg", alt: "The glass hall lit pink at night" },
      // CINDERELLA FARMS PICTURES › DSC09968
      { src: "/media/cinderella/gallery-lawn-night.jpg", alt: "The lawn set for dinner at night, with a lit stage beyond" },
    ],
  },
  "blu": {
    hero:
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC04692.JPG
      { src: "/media/blu/hero-lawn-day.jpg", alt: "The lawn at dusk: a black-and-white runway leads to a gold gazebo, with the white palace building on the right" },
    heroNight:
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC04705.JPG
      { src: "/media/blu/hero-lawn-night.jpg", alt: "The same lawn after dark, its carpet of fairy lights and the gold gazebo lit under a deep blue sky" },
    rooms: {
      "deluxe-room":
        // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC05994.JPG
        { src: "/media/blu/room-deluxe.jpg", alt: "A guest room with a double bed, navy cushions and a dark panelled headboard" },
      "junior-suite":
        // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC05982.JPG
        { src: "/media/blu/room-junior-suite.jpg", alt: "A bedroom with an upholstered headboard, globe pendant lights and a sofa by the curtains" },
      "suite":
        // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC06010.JPG
        { src: "/media/blu/room-suite-living.jpg", alt: "A sitting room with cream sofas around a glass coffee table" },
    },
    experiences: {
      eyebrow: "Celebrations",
      title: "Lawns by day, halls by night.",
      intro:
        "Ceremonies on the palace lawn, receptions in the halls and cocktail nights under the lights — each space dressed for your occasion.",
      items: [
        // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC02494.JPG
        { label: "Ceremonies by day", src: "/media/blu/celebrate-day-mandap.jpg", alt: "A rose-covered mandap with two carved chairs on a grass platform, by day" },
        // BLU › 9 › DSC03443.JPG (same file in Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › PROPERTY SHOOT)
        { label: "Grand entrances", src: "/media/blu/celebrate-arched-entrance.jpg", alt: "The palace archway at night, opening onto a lit floral tunnel and a long carpet" },
        // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › SOIR › PHOTOS › DSC03174.JPG
        { label: "Cocktail nights", src: "/media/blu/celebrate-cocktail-lounge.jpg", alt: "Velvet chairs at a gold table on a black-and-white floor, under red neon and blue lights" },
        // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › WALTZ › PHOTOS › DSC08701.JPG
        { label: "Receptions in the halls", src: "/media/blu/celebrate-hall-stage.jpg", alt: "A stage of swagged gold drapes and a carved sofa, under the hall’s chandeliers" },
      ],
    },
    spaces: [
      // BLU › 9 › DSC03405.JPG (same file in Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › PROPERTY SHOOT)
      {
        name: "The lobby",
        copy: "A curved reception desk under a tiered crystal chandelier, where every stay begins.",
        src: "/media/blu/space-lobby.jpg",
        alt: "The hotel reception desk under a tiered crystal chandelier",
      },
      // BLU › 9 › DSC03421.JPG (same file in Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › PROPERTY SHOOT)
      {
        name: "The ballroom",
        copy: "A domed ceiling hung with crystal chandeliers, over a black-and-white marble floor.",
        src: "/media/blu/space-ballroom.jpg",
        alt: "The ballroom’s domed ceiling and crystal chandeliers above a chequered marble floor, set with round tables",
      },
      // BLU › 9 › DSC03426.JPG (same file in Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › PROPERTY SHOOT)
      {
        name: "The palace lawn",
        copy: "An open lawn before the white palace, set with tables as the sky turns blue.",
        src: "/media/blu/space-palace-lawn.jpg",
        alt: "Round tables with draped gold chairs on the lawn at dusk, the white palace behind",
      },
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › BALLAD › DSC02825.JPG
      {
        name: "The garden room",
        copy: "A glass-sided room under a ceiling of hanging greenery, with the lawn just beyond.",
        src: "/media/blu/space-garden-room.jpg",
        alt: "Tables and velvet chairs under a ceiling of hanging greenery, beside a glass wall",
      },
    ],
    // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC05964.JPG
    dining: {
      intro:
        "Set tables in the hotel’s dining room, and food counters out on the lawns when there’s a celebration.",
      poster: "/media/blu/dining-room.jpg",
      alt: "The hotel dining room, with round tables dressed in teal and velvet chairs beneath framed paintings",
    },
    events:
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC01037.JPG
      { src: "/media/blu/events-lawn-stage-night.jpg", alt: "A stage of peach drapes and a rose wall, lit up on the lawn at night" },
    eventsCopy:
      "Weddings, receptions and cocktail nights — on the palace lawn, in the ballroom or in the halls, dressed for your day.",
    gallery: [
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC04696.JPG
      { src: "/media/blu/gallery-gold-gazebo-dusk.jpg", alt: "A gold gazebo on a grass platform, lit at dusk" },
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC02491.JPG
      { src: "/media/blu/gallery-floral-stage-day.jpg", alt: "A stage of floral arches with a white sofa and a flower-lined aisle, by day" },
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › WALTZ › PHOTOS › DSC02809.JPG
      { src: "/media/blu/gallery-banquet-hall.jpg", alt: "A banquet hall with crystal chandeliers and rows of pink sofas" },
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › WALTZ › PHOTOS › DSC04742.JPG
      { src: "/media/blu/gallery-hall-floral-stage.jpg", alt: "A stage under hanging white florals and a flower wall, with a carved sofa" },
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › SOIR › PHOTOS › DSC08949.JPG
      { src: "/media/blu/gallery-red-drape-lounge.jpg", alt: "Cream chesterfield sofas under red drapes and a chandelier, before an arched glass wall at night" },
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › SOIR › PHOTOS › DSC08956.JPG
      { src: "/media/blu/gallery-lawn-dinner-night.jpg", alt: "Red-covered dinner tables on a lawn lit green at night, with palms behind" },
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › BALLAD › DSC03201.JPG
      { src: "/media/blu/gallery-glass-room-lights.jpg", alt: "A glass room strung with fairy lights at night, with a chevron path leading to it" },
      // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC05974.JPG
      { src: "/media/blu/gallery-hotel-lobby.jpg", alt: "The hotel lobby lounge, with velvet armchairs beneath three framed paintings" },
    ],
  },
  "oodles": {
    hero:
      // Library Pamona › DSC06899.JPG
      { src: "/media/oodles/hero-pamona-ballroom.jpg", alt: "The Pamona ballroom lit gold, with crystal chandeliers over velvet chairs and marble-topped tables" },
    rooms: {
      "stay-room":
        // Library Rooms › DSC07102.JPG
        { src: "/media/oodles/room-stay-room.jpg", alt: "A bedroom with a made-up double bed and patterned cushions, between carved lattice panels and a wood-panelled wall" },
    },
    experiences: {
      eyebrow: "Celebrations",
      title: "Every celebration, its own setting.",
      intro:
        "Mandaps under chandeliers, marigolds by the pool, dinners on the lawn and lounges after dark — each space is dressed for your occasion.",
      items: [
        // Library Pamona › DSC04467.JPG
        { label: "Mandaps in the hall", src: "/media/oodles/celebrate-hall-mandap.jpg", alt: "A white floral mandap under a crystal chandelier in a marble-floored hall, with rows of velvet chairs" },
        // Library Crystal › DSC02924.JPG
        { label: "Colour by day", src: "/media/oodles/celebrate-marigold-seat.jpg", alt: "A marigold and rose arch over a red-cushioned seat on a gold lotus base, with the pool behind" },
        // Library Pamona › DSC04384.JPG
        { label: "Evenings on the lawn", src: "/media/oodles/celebrate-lawn-evening.jpg", alt: "Round tables in ivory linen under draped fabric and fairy lights on the lawn at night" },
        // Library Aqua Den › DSC09421.JPG
        { label: "Lounges after dark", src: "/media/oodles/celebrate-lantern-lounge.jpg", alt: "A tree wrapped in warm lights and hung with lanterns and stars, above black lounge seating at night" },
      ],
    },
    spaces: [
      // Library Pamona › DSC04390.JPG
      {
        name: "Pamona",
        copy: "The ballroom, under tiered crystal chandeliers — dressed here with a floral aisle leading to the stage.",
        src: "/media/oodles/space-pamona.jpg",
        alt: "A floral aisle leading to a stage of white and pink florals under a gold crystal chandelier",
      },
      // Library Aqua Den › DSC04351.JPG
      {
        name: "Aqua Den",
        copy: "The poolside venue, with walkways along the water — lit at dusk with floral arches and chandeliers.",
        src: "/media/oodles/space-aqua-den.jpg",
        alt: "A white floral arch hung with chandeliers over a walkway beside the water at dusk",
      },
      // Library Crystal › DSC02947.JPG
      {
        name: "Crystal",
        copy: "A courtyard pool ringed by trees and glass walls, with a white sculpture standing in the water.",
        src: "/media/oodles/space-crystal.jpg",
        alt: "The courtyard pool by day, with a white sculpture in the water and trees along the glass walls",
      },
      // Library Skydeck › DSC03026.JPG
      {
        name: "Sky Deck",
        copy: "An open-air deck for the evening — set here with black drapes, curtains of fairy lights and chandeliers over the aisle.",
        src: "/media/oodles/space-sky-deck.jpg",
        alt: "A patterned aisle between black drapes and fairy-light curtains, lined with white flowers, under crystal chandeliers at night",
      },
    ],
    // Library Skydeck › DSC03017.JPG
    dining: {
      intro:
        "Tables laid under the fairy lights on the Sky Deck, with the food counters set out alongside — the kitchen keeps pace with the evening.",
      poster: "/media/oodles/dining-sky-deck-tables.jpg",
      alt: "Round tables in black sequinned cloths under a fairy-light canopy on the Sky Deck, with food counters behind",
    },
    events:
      // Library Pamona › DSC07129.JPG
      { src: "/media/oodles/events-floral-stage.jpg", alt: "A stage of gold floral arches and candle lights in a hall, with petal-strewn steps" },
    eventsCopy:
      "Weddings, receptions and cocktail nights — in the ballroom, by the pool or out on the deck, with each space dressed for the day.",
    gallery: [
      // Library Pamona › DSC07128.JPG
      { src: "/media/oodles/gallery-pink-drapes-chandeliers.jpg", alt: "Crystal chandeliers under a fairy-light ceiling, framed by pink and ivory drapes" },
      // Library Pamona › DSC07498.JPG
      { src: "/media/oodles/gallery-white-floral-stage.jpg", alt: "A stage of white florals and crystal strands with a black sofa, edged with flowers" },
      // Library Pamona › DSC07489.JPG
      { src: "/media/oodles/gallery-chevron-chandeliers.jpg", alt: "Gold chandeliers over white lattice planters of flowers on a black-and-white chevron floor" },
      // Library Aqua Den › DSC08109.JPG
      { src: "/media/oodles/gallery-floral-arches-night.jpg", alt: "Floral arches with chandeliers and strings of lights behind a teal sofa on a stage at night" },
      // Library Aqua Den › DSC09186.JPG
      { src: "/media/oodles/gallery-pool-walkway-day.jpg", alt: "A flower-covered arch and draped walkway hung with chandeliers between pools by day" },
      // Library Aqua Den › DSC08046.JPG
      { src: "/media/oodles/gallery-long-table-night.jpg", alt: "A long table under black drapes and hanging floral chandeliers on the lawn at night" },
      // Library Crystal › DSC02933.JPG
      { src: "/media/oodles/gallery-orange-canopy.jpg", alt: "Round tables in pink and orange under an orange-draped canopy" },
      // Library Crystal › DSC06627.JPG
      { src: "/media/oodles/gallery-umbrella-swing.jpg", alt: "A swing seat framed by sunflowers, orange and pink drapes and painted umbrellas" },
    ],
  },
  "bellanta": {
    hero:
      // Library Oakwood › DSC08777.JPG
      { src: "/media/bellanta/hero-oakwood-lawn-dusk.jpg", alt: "The Oakwood lawn at dusk, set with sofas and tables between the hotel buildings, a white lattice arch beyond" },
    rooms: {
      "deluxe-garden-view":
        // Library Property › DSC04669.JPG
        { src: "/media/bellanta/room-deluxe-garden-view.jpg", alt: "A king room with a balcony door looking out onto trees" },
      "deluxe-room":
        // Library Property › DSC04686.JPG
        { src: "/media/bellanta/room-deluxe-twin.jpg", alt: "A twin room with a balcony door facing another wing of the hotel" },
      "premium-bathtub":
        // Library Property › DSC04701.JPG
        { src: "/media/bellanta/room-premium-bathtub.jpg", alt: "A corner bathtub beside the washbasin in a guest bathroom" },
      "family-suite":
        // Library Property › DSC04636.JPG
        { src: "/media/bellanta/room-family-suite-living.jpg", alt: "A living area with leather sofas, a desk and a balcony door onto greenery" },
    },
    experiences: {
      eyebrow: "Celebrations",
      title: "Mornings to late nights.",
      intro:
        "Haldi mornings on the lawns, mandaps after dark, flower-dressed stages and full-day conferences, each in a space set up for it.",
      items: [
        // Library William 2 › DSC09115.JPG
        { label: "Haldi mornings", src: "/media/bellanta/experience-haldi-morning.jpg", alt: "A haldi stage under striped orange drapes on a lawn by day" },
        // Library Mayfair › DSC03520.JPG
        { label: "Mandaps under the stars", src: "/media/bellanta/experience-lawn-mandap.jpg", alt: "A pink-draped floral mandap on the lawn at night" },
        // Library Crystal › DSC04915.JPG
        { label: "Floral stages", src: "/media/bellanta/experience-floral-stage.jpg", alt: "A sofa on a white stage framed with roses and rows of candles" },
        // Library Windsor › DSC02013.JPG
        { label: "Conferences", src: "/media/bellanta/experience-conference.jpg", alt: "Delegates at round tables in a ballroom under a gilded ceiling and chandeliers" },
      ],
    },
    spaces: [
      // Library Property › DSC04689.JPG
      {
        name: "The lobby",
        copy: "A double-height lobby with marble inlays underfoot, fresh flowers at its centre and the reception desk to one side.",
        src: "/media/bellanta/space-lobby.jpg",
        alt: "The double-height lobby with a marble-inlaid floor, a flower table and a Bellanta sign",
      },
      // Library Mayfair › DSC03322.JPG
      {
        name: "Mayfair",
        copy: "A long hall hung with crystal chandeliers and flowers, set here with round tables before a lit stage.",
        src: "/media/bellanta/space-mayfair.jpg",
        alt: "Mayfair set with round tables under hanging crystal chandeliers, a lit stage at the far end",
      },
      // Library Windsor › DSC02037.JPG
      {
        name: "Windsor",
        copy: "A ballroom under a carved gold ceiling and a great chandelier, dressed here with a wall of flowers.",
        src: "/media/bellanta/space-windsor.jpg",
        alt: "Windsor's carved gold ceiling and chandelier above a flower-wall stage with a sofa",
      },
      // Library Icon › DSC09129.JPG
      {
        name: "Icon",
        copy: "A pale, panelled hall under a blue crystal chandelier, set here with low seating and floor mats.",
        src: "/media/bellanta/space-icon.jpg",
        alt: "Icon under a blue crystal chandelier, set with low white sofas and pink floor mats",
      },
    ],
    // Library Crystal › DSC04920.JPG
    dining: {
      intro:
        "Tables laid with brass, candlelight and fresh flowers, with the buffet set out along the wall, in whichever hall your occasion is held.",
      poster: "/media/bellanta/dining-set-table.jpg",
      alt: "A round table laid with brass plates, goblets, candles and flowers, buffet counters behind",
    },
    events:
      // Library Oakwood › DSC08778.JPG
      { src: "/media/bellanta/events-oakwood-lawn-night.jpg", alt: "The Oakwood lawn at night from above, with lit lattice arches, a dance floor and tables" },
    eventsCopy:
      "Weddings, receptions, haldis and conferences, on the lawns or in the halls, with the space dressed for your day.",
    gallery: [
      // Library Property › DSC04576.JPG
      { src: "/media/bellanta/gallery-hotel-front.jpg", alt: "The front of the hotel by day, under the Bellanta Hotel sign" },
      // Library Mayfair › DSC02233.JPG
      { src: "/media/bellanta/gallery-glasshouse-florals.jpg", alt: "White flowers and candles before a lit glasshouse at night" },
      // Library William 2 › DSC09142.JPG
      { src: "/media/bellanta/gallery-haldi-pergola.jpg", alt: "A yellow haldi stage beyond a draped wooden pergola on the lawn by day" },
      // Library Property › DSC04718.JPG
      { src: "/media/bellanta/gallery-lounge.jpg", alt: "A lounge with velvet sofas, table lamps and a wall screen" },
      // Library Mayfair › DSC03510.JPG
      { src: "/media/bellanta/gallery-lawn-tree-canopy.jpg", alt: "Long pink tables under a tree hung with lights, on the lawn at night" },
      // Library Crystal › DSC08236.JPG
      { src: "/media/bellanta/gallery-crystal-hall.jpg", alt: "A hall with a chequered marble floor, round tables and chandeliers" },
      // Library Oakwood › DSC08772.JPG
      { src: "/media/bellanta/gallery-lattice-arch-dusk.jpg", alt: "A white lattice arch with patterned panels outside the hotel at dusk" },
      // Library Regent › DSC09139.JPG
      { src: "/media/bellanta/gallery-velvet-backdrop.jpg", alt: "A red velvet backdrop with gold finials and brass vases of flowers" },
    ],
  },
};

export function mediaFor(slug: string): PropertyMedia | undefined {
  return propertyMedia[slug];
}
