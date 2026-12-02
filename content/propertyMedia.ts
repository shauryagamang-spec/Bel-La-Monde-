/**
 * REAL PHOTOGRAPHY per templated property, plus the captions that sit on it.
 *
 * The shared PropertyTemplate renders placeholder frames for any section a
 * property has no entry for here, so properties can be finished one at a time.
 *
 * Each property's own photography from the client's Drive, exported to
 * /public/media/<folder>/. The Drive source of each image is noted beside it.
 * NH-8's room photos live on its rooms in content/bookingCatalog.ts (`image`).
 */

export type Photo = {
  src: string;
  alt: string;
  /** CSS object-position / background-position, when the centre crop misses. */
  position?: string;
};

/** Earlier name for a photo entry, kept for existing imports. */
export type MediaImage = Photo;

export type PropertyMedia = {
  hero?: Photo;
  /** Night plate for the day→night hero scrub (Blu): same view as `hero`, lit. */
  heroNight?: Photo;
  /** Room photos keyed by the room slug in content/bookingCatalog.ts. */
  rooms?: Record<string, Photo>;
  experiences?: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { label: string; photo: Photo }[];
  };
  /** The sticky "walk through the place" tour. */
  spaces?: { name: string; copy: string; photo: Photo }[];
  /** `intro` replaces the section's placeholder copy when given. */
  dining?: { intro?: string; photo: Photo };
  events?: { intro?: string; photo: Photo };
  gallery?: Photo[];
};

/** Photo helper for one property's folder under /public/media/. */
const inFolder =
  (dir: string) =>
  (file: string, alt: string, position?: string): Photo => ({
    src: `/media/${dir}/${file}`,
    alt,
    position,
  });

const cf = inFolder("cinderella");
const blu = inFolder("blu");
const ood = inFolder("oodles");
const bel = inFolder("bellanta");
const nh8 = inFolder("nh8");

export const propertyMedia: Record<string, PropertyMedia> = {
  // NH-8: the graded shoot photography (added with the NH-8 hero and lobby film).
  nh8: {
    events: {
      photo: nh8(
        "events-mandap.webp",
        "Floral mandap lit in blush and gold at Bellamonde NH-8",
      ),
    },
    gallery: [
      nh8("gallery-facade.webp", "Buddha fountain at the NH-8 entrance"),
      nh8("gallery-stage.webp", "Wedding stage under a canopy of white florals"),
      nh8("gallery-room.webp", "Deluxe room with a sitting corner"),
      nh8("gallery-venue.webp", "Draped lawn venue set for an evening function"),
      nh8("gallery-key.webp", "Bellamonde key card handed over at the front desk"),
      nh8("gallery-ballroom.webp", "Chandelier-lit banquet hall"),
      nh8("gallery-night.webp", "Lawn venue glowing after dark"),
      nh8("gallery-suite.webp", "Twin room with padded headboard and warm wall lights"),
    ],
  },
  "cinderella-farms": {
    // DSC03116
    hero: cf(
      "hero-glass-hall-dusk.jpg",
      "The glass hall lit up at dusk, with dinner tables set out on the lawn",
    ),
    experiences: {
      eyebrow: "Celebrations",
      title: "Day to night, one estate.",
      intro:
        "Ceremonies on the lawns by day, receptions under the chandeliers after dark — every space dressed for your occasion.",
      items: [
        {
          label: "Ceremonies by day",
          // DSC03375
          photo: cf(
            "celebrate-day-mandap.jpg",
            "A domed floral mandap on the lawn by day, with rows of gold chairs",
          ),
        },
        {
          label: "Evenings on the lawn",
          // DSC03538
          photo: cf(
            "celebrate-lawn-evening.jpg",
            "Round tables under pink drapes on the lawn at night",
          ),
        },
        {
          label: "Floral aisles",
          // DSC03537
          photo: cf(
            "celebrate-floral-aisle.jpg",
            "A lit aisle lined with roses, leading to a floral pavilion at night",
          ),
        },
        {
          label: "Receptions in the halls",
          // DSC03531
          photo: cf(
            "celebrate-pink-hall.jpg",
            "A hall under a pink flower ceiling and crystal chandeliers, with lounge seating",
          ),
        },
      ],
    },
    spaces: [
      {
        name: "The arrival",
        copy: "Through the Cinderella gate and down a long, hedge-lined drive — the road noise drops away behind you.",
        // DSC03343
        photo: cf("space-arrival-gate.jpg", "The Cinderella Farms gate by day"),
      },
      {
        name: "The glass conservatory",
        copy: "A domed glass room under a crystal chandelier, where the sun draws patterns across the floor.",
        // DSC03349
        photo: cf(
          "space-glass-conservatory.jpg",
          "The domed glass conservatory with its crystal chandelier, by day",
        ),
      },
      {
        name: "The halls",
        copy: "Two grand halls, dressed with flower ceilings and crystal chandeliers for each celebration.",
        // DSC08283
        photo: cf(
          "space-gold-hall.jpg",
          "A hall dressed in gold, with a flower ceiling and crystal chandeliers",
        ),
      },
      {
        name: "The grounds",
        copy: "Open lawns ringed with palms and old trees — set for a ceremony by day, or lit for the night.",
        // DSC03390
        photo: cf(
          "space-lawns.jpg",
          "The lawn by day, with a glass hall beyond the trees",
        ),
      },
    ],
    dining: {
      intro:
        "Live food counters out on the lawns, long dinners in the halls — the kitchen keeps pace with the celebration.",
      // DSC00744
      photo: cf(
        "dining-live-counters.jpg",
        "Lit food counters with desserts and platters on the lawn at night",
      ),
    },
    events: {
      intro:
        "Weddings, receptions and haldi mornings — on the lawns or in the halls, with the whole estate dressed for your day.",
      // DSC03144
      photo: cf(
        "events-lit-stage.jpg",
        "A lit floral stage on the lawn at night, with candles along the walkway",
      ),
    },
    gallery: [
      // DSC00713
      cf("gallery-glass-room-chandelier.jpg", "A crystal chandelier in a glass room at night"),
      // DSC03118
      cf("gallery-floral-pavilion-dusk.jpg", "A floral pavilion over a fountain on the lawn at dusk"),
      // DSC08276
      cf("gallery-gold-stage.jpg", "A round gold stage framed by a wall of roses"),
      // DSC01953
      cf("gallery-hall-chandelier.jpg", "A hall under a crystal chandelier and flower ceiling"),
      // DSC06742
      cf("gallery-lawn-tables-day.jpg", "Tables in pink on the lawn by day, in front of a white pavilion"),
      // DSC08259
      cf("gallery-gold-corridor.jpg", "A mirrored corridor lined with flower urns and chandeliers"),
      // DSC00739
      cf("gallery-glass-hall-night.jpg", "The glass hall lit pink at night"),
      // DSC09968
      cf("gallery-lawn-night.jpg", "The lawn set for dinner at night, with a lit stage beyond"),
    ],
  },
  "bellanta": {
    hero:
      // Library Oakwood › DSC08777.JPG
      bel("hero-oakwood-lawn-dusk.jpg", "The Oakwood lawn at dusk, set with sofas and tables between the hotel buildings, a white lattice arch beyond"),
    rooms: {
      "deluxe-garden-view":
        // Library Property › DSC04669.JPG
        bel("room-deluxe-garden-view.jpg", "A king room with a balcony door looking out onto trees"),
      "deluxe-room":
        // Library Property › DSC04686.JPG
        bel("room-deluxe-twin.jpg", "A twin room with a balcony door facing another wing of the hotel"),
      "premium-bathtub":
        // Library Property › DSC04701.JPG
        bel("room-premium-bathtub.jpg", "A corner bathtub beside the washbasin in a guest bathroom"),
      "family-suite":
        // Library Property › DSC04636.JPG
        bel("room-family-suite-living.jpg", "A living area with leather sofas, a desk and a balcony door onto greenery"),
    },
    experiences: {
      eyebrow: "Celebrations",
      title: "Mornings to late nights.",
      intro:
        "Haldi mornings on the lawns, mandaps after dark, flower-dressed stages and full-day conferences, each in a space set up for it.",
      items: [
        {
          label: "Haldi mornings",
          photo:
            // Library William 2 › DSC09115.JPG
            bel("experience-haldi-morning.jpg", "A haldi stage under striped orange drapes on a lawn by day"),
        },
        {
          label: "Mandaps under the stars",
          photo:
            // Library Mayfair › DSC03520.JPG
            bel("experience-lawn-mandap.jpg", "A pink-draped floral mandap on the lawn at night"),
        },
        {
          label: "Floral stages",
          photo:
            // Library Crystal › DSC04915.JPG
            bel("experience-floral-stage.jpg", "A sofa on a white stage framed with roses and rows of candles"),
        },
        {
          label: "Conferences",
          photo:
            // Library Windsor › DSC02013.JPG
            bel("experience-conference.jpg", "Delegates at round tables in a ballroom under a gilded ceiling and chandeliers"),
        },
      ],
    },
    spaces: [
      {
        name: "The lobby",
        copy: "A double-height lobby with marble inlays underfoot, fresh flowers at its centre and the reception desk to one side.",
        photo:
          // Library Property › DSC04689.JPG
          bel("space-lobby.jpg", "The double-height lobby with a marble-inlaid floor, a flower table and a Bellanta sign"),
      },
      {
        name: "Mayfair",
        copy: "A long hall hung with crystal chandeliers and flowers, set here with round tables before a lit stage.",
        photo:
          // Library Mayfair › DSC03322.JPG
          bel("space-mayfair.jpg", "Mayfair set with round tables under hanging crystal chandeliers, a lit stage at the far end"),
      },
      {
        name: "Windsor",
        copy: "A ballroom under a carved gold ceiling and a great chandelier, dressed here with a wall of flowers.",
        photo:
          // Library Windsor › DSC02037.JPG
          bel("space-windsor.jpg", "Windsor's carved gold ceiling and chandelier above a flower-wall stage with a sofa"),
      },
      {
        name: "Icon",
        copy: "A pale, panelled hall under a blue crystal chandelier, set here with low seating and floor mats.",
        photo:
          // Library Icon › DSC09129.JPG
          bel("space-icon.jpg", "Icon under a blue crystal chandelier, set with low white sofas and pink floor mats"),
      },
    ],
    dining: {
      intro:
        "Tables laid with brass, candlelight and fresh flowers, with the buffet set out along the wall, in whichever hall your occasion is held.",
      photo:
        // Library Crystal › DSC04920.JPG
        bel("dining-set-table.jpg", "A round table laid with brass plates, goblets, candles and flowers, buffet counters behind"),
    },
    events: {
      intro:
        "Weddings, receptions, haldis and conferences, on the lawns or in the halls, with the space dressed for your day.",
      photo:
        // Library Oakwood › DSC08778.JPG
        bel("events-oakwood-lawn-night.jpg", "The Oakwood lawn at night from above, with lit lattice arches, a dance floor and tables"),
    },
    gallery: [
      // Library Property › DSC04576.JPG
      bel("gallery-hotel-front.jpg", "The front of the hotel by day, under the Bellanta Hotel sign"),
      // Library Mayfair › DSC02233.JPG
      bel("gallery-glasshouse-florals.jpg", "White flowers and candles before a lit glasshouse at night"),
      // Library William 2 › DSC09142.JPG
      bel("gallery-haldi-pergola.jpg", "A yellow haldi stage beyond a draped wooden pergola on the lawn by day"),
      // Library Property › DSC04718.JPG
      bel("gallery-lounge.jpg", "A lounge with velvet sofas, table lamps and a wall screen"),
      // Library Mayfair › DSC03510.JPG
      bel("gallery-lawn-tree-canopy.jpg", "Long pink tables under a tree hung with lights, on the lawn at night"),
      // Library Crystal › DSC08236.JPG
      bel("gallery-crystal-hall.jpg", "A hall with a chequered marble floor, round tables and chandeliers"),
      // Library Oakwood › DSC08772.JPG
      bel("gallery-lattice-arch-dusk.jpg", "A white lattice arch with patterned panels outside the hotel at dusk"),
      // Library Regent › DSC09139.JPG
      bel("gallery-velvet-backdrop.jpg", "A red velvet backdrop with gold finials and brass vases of flowers"),
    ],
  },
  "oodles": {
    hero:
      // Library Pamona › DSC06899.JPG
      ood("hero-pamona-ballroom.jpg", "The Pamona ballroom lit gold, with crystal chandeliers over velvet chairs and marble-topped tables"),
    rooms: {
      "stay-room":
        // Library Rooms › DSC07102.JPG
        ood("room-stay-room.jpg", "A bedroom with a made-up double bed and patterned cushions, between carved lattice panels and a wood-panelled wall"),
    },
    experiences: {
      eyebrow: "Celebrations",
      title: "Every celebration, its own setting.",
      intro:
        "Mandaps under chandeliers, marigolds by the pool, dinners on the lawn and lounges after dark — each space is dressed for your occasion.",
      items: [
        {
          label: "Mandaps in the hall",
          photo:
            // Library Pamona › DSC04467.JPG
            ood("celebrate-hall-mandap.jpg", "A white floral mandap under a crystal chandelier in a marble-floored hall, with rows of velvet chairs"),
        },
        {
          label: "Colour by day",
          photo:
            // Library Crystal › DSC02924.JPG
            ood("celebrate-marigold-seat.jpg", "A marigold and rose arch over a red-cushioned seat on a gold lotus base, with the pool behind"),
        },
        {
          label: "Evenings on the lawn",
          photo:
            // Library Pamona › DSC04384.JPG
            ood("celebrate-lawn-evening.jpg", "Round tables in ivory linen under draped fabric and fairy lights on the lawn at night"),
        },
        {
          label: "Lounges after dark",
          photo:
            // Library Aqua Den › DSC09421.JPG
            ood("celebrate-lantern-lounge.jpg", "A tree wrapped in warm lights and hung with lanterns and stars, above black lounge seating at night"),
        },
      ],
    },
    spaces: [
      {
        name: "Pamona",
        copy: "The ballroom, under tiered crystal chandeliers — dressed here with a floral aisle leading to the stage.",
        photo:
          // Library Pamona › DSC04390.JPG
          ood("space-pamona.jpg", "A floral aisle leading to a stage of white and pink florals under a gold crystal chandelier"),
      },
      {
        name: "Aqua Den",
        copy: "The poolside venue, with walkways along the water — lit at dusk with floral arches and chandeliers.",
        photo:
          // Library Aqua Den › DSC04351.JPG
          ood("space-aqua-den.jpg", "A white floral arch hung with chandeliers over a walkway beside the water at dusk"),
      },
      {
        name: "Crystal",
        copy: "A courtyard pool ringed by trees and glass walls, with a white sculpture standing in the water.",
        photo:
          // Library Crystal › DSC02947.JPG
          ood("space-crystal.jpg", "The courtyard pool by day, with a white sculpture in the water and trees along the glass walls"),
      },
      {
        name: "Sky Deck",
        copy: "An open-air deck for the evening — set here with black drapes, curtains of fairy lights and chandeliers over the aisle.",
        photo:
          // Library Skydeck › DSC03026.JPG
          ood("space-sky-deck.jpg", "A patterned aisle between black drapes and fairy-light curtains, lined with white flowers, under crystal chandeliers at night"),
      },
    ],
    dining: {
      intro:
        "Tables laid under the fairy lights on the Sky Deck, with the food counters set out alongside — the kitchen keeps pace with the evening.",
      photo:
        // Library Skydeck › DSC03017.JPG
        ood("dining-sky-deck-tables.jpg", "Round tables in black sequinned cloths under a fairy-light canopy on the Sky Deck, with food counters behind"),
    },
    events: {
      intro:
        "Weddings, receptions and cocktail nights — in the ballroom, by the pool or out on the deck, with each space dressed for the day.",
      photo:
        // Library Pamona › DSC07129.JPG
        ood("events-floral-stage.jpg", "A stage of gold floral arches and candle lights in a hall, with petal-strewn steps"),
    },
    gallery: [
      // Library Pamona › DSC07128.JPG
      ood("gallery-pink-drapes-chandeliers.jpg", "Crystal chandeliers under a fairy-light ceiling, framed by pink and ivory drapes"),
      // Library Pamona › DSC07498.JPG
      ood("gallery-white-floral-stage.jpg", "A stage of white florals and crystal strands with a black sofa, edged with flowers"),
      // Library Pamona › DSC07489.JPG
      ood("gallery-chevron-chandeliers.jpg", "Gold chandeliers over white lattice planters of flowers on a black-and-white chevron floor"),
      // Library Aqua Den › DSC08109.JPG
      ood("gallery-floral-arches-night.jpg", "Floral arches with chandeliers and strings of lights behind a teal sofa on a stage at night"),
      // Library Aqua Den › DSC09186.JPG
      ood("gallery-pool-walkway-day.jpg", "A flower-covered arch and draped walkway hung with chandeliers between pools by day"),
      // Library Aqua Den › DSC08046.JPG
      ood("gallery-long-table-night.jpg", "A long table under black drapes and hanging floral chandeliers on the lawn at night"),
      // Library Crystal › DSC02933.JPG
      ood("gallery-orange-canopy.jpg", "Round tables in pink and orange under an orange-draped canopy"),
      // Library Crystal › DSC06627.JPG
      ood("gallery-umbrella-swing.jpg", "A swing seat framed by sunflowers, orange and pink drapes and painted umbrellas"),
    ],
  },
  "blu": {
    hero:
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC04692.JPG
      blu("hero-lawn-day.jpg", "The lawn at dusk: a black-and-white runway leads to a gold gazebo, with the white palace building on the right"),
    heroNight:
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC04705.JPG
      blu("hero-lawn-night.jpg", "The same lawn after dark, its carpet of fairy lights and the gold gazebo lit under a deep blue sky"),
    rooms: {
      "deluxe-room":
        // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC05994.JPG
        blu("room-deluxe.jpg", "A guest room with a double bed, navy cushions and a dark panelled headboard"),
      "junior-suite":
        // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC05982.JPG
        blu("room-junior-suite.jpg", "A bedroom with an upholstered headboard, globe pendant lights and a sofa by the curtains"),
      "suite":
        // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC06010.JPG
        blu("room-suite-living.jpg", "A sitting room with cream sofas around a glass coffee table"),
    },
    experiences: {
      eyebrow: "Celebrations",
      title: "Lawns by day, halls by night.",
      intro:
        "Ceremonies on the palace lawn, receptions in the halls and cocktail nights under the lights — each space dressed for your occasion.",
      items: [
        {
          label: "Ceremonies by day",
          photo:
            // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC02494.JPG
            blu("celebrate-day-mandap.jpg", "A rose-covered mandap with two carved chairs on a grass platform, by day"),
        },
        {
          label: "Grand entrances",
          photo:
            // BLU › 9 › DSC03443.JPG (same file in Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › PROPERTY SHOOT)
            blu("celebrate-arched-entrance.jpg", "The palace archway at night, opening onto a lit floral tunnel and a long carpet"),
        },
        {
          label: "Cocktail nights",
          photo:
            // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › SOIR › PHOTOS › DSC03174.JPG
            blu("celebrate-cocktail-lounge.jpg", "Velvet chairs at a gold table on a black-and-white floor, under red neon and blue lights"),
        },
        {
          label: "Receptions in the halls",
          photo:
            // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › WALTZ › PHOTOS › DSC08701.JPG
            blu("celebrate-hall-stage.jpg", "A stage of swagged gold drapes and a carved sofa, under the hall’s chandeliers"),
        },
      ],
    },
    spaces: [
      {
        name: "The lobby",
        copy: "A curved reception desk under a tiered crystal chandelier, where every stay begins.",
        photo:
          // BLU › 9 › DSC03405.JPG (same file in Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › PROPERTY SHOOT)
          blu("space-lobby.jpg", "The hotel reception desk under a tiered crystal chandelier"),
      },
      {
        name: "The ballroom",
        copy: "A domed ceiling hung with crystal chandeliers, over a black-and-white marble floor.",
        photo:
          // BLU › 9 › DSC03421.JPG (same file in Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › PROPERTY SHOOT)
          blu("space-ballroom.jpg", "The ballroom’s domed ceiling and crystal chandeliers above a chequered marble floor, set with round tables"),
      },
      {
        name: "The palace lawn",
        copy: "An open lawn before the white palace, set with tables as the sky turns blue.",
        photo:
          // BLU › 9 › DSC03426.JPG (same file in Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › PROPERTY SHOOT)
          blu("space-palace-lawn.jpg", "Round tables with draped gold chairs on the lawn at dusk, the white palace behind"),
      },
      {
        name: "The garden room",
        copy: "A glass-sided room under a ceiling of hanging greenery, with the lawn just beyond.",
        photo:
          // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › BALLAD › DSC02825.JPG
          blu("space-garden-room.jpg", "Tables and velvet chairs under a ceiling of hanging greenery, beside a glass wall"),
      },
    ],
    dining: {
      intro:
        "Set tables in the hotel’s dining room, and food counters out on the lawns when there’s a celebration.",
      photo:
        // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC05964.JPG
        blu("dining-room.jpg", "The hotel dining room, with round tables dressed in teal and velvet chairs beneath framed paintings"),
    },
    events: {
      intro:
        "Weddings, receptions and cocktail nights — on the palace lawn, in the ballroom or in the halls, dressed for your day.",
      photo:
        // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC01037.JPG
        blu("events-lawn-stage-night.jpg", "A stage of peach drapes and a rose wall, lit up on the lawn at night"),
    },
    gallery: [
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC04696.JPG
      blu("gallery-gold-gazebo-dusk.jpg", "A gold gazebo on a grass platform, lit at dusk"),
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › OPERA › PHOTOS › DSC02491.JPG
      blu("gallery-floral-stage-day.jpg", "A stage of floral arches with a white sofa and a flower-lined aisle, by day"),
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › WALTZ › PHOTOS › DSC02809.JPG
      blu("gallery-banquet-hall.jpg", "A banquet hall with crystal chandeliers and rows of pink sofas"),
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › WALTZ › PHOTOS › DSC04742.JPG
      blu("gallery-hall-floral-stage.jpg", "A stage under hanging white florals and a flower wall, with a carved sofa"),
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › SOIR › PHOTOS › DSC08949.JPG
      blu("gallery-red-drape-lounge.jpg", "Cream chesterfield sofas under red drapes and a chandelier, before an arched glass wall at night"),
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › SOIR › PHOTOS › DSC08956.JPG
      blu("gallery-lawn-dinner-night.jpg", "Red-covered dinner tables on a lawn lit green at night, with palms behind"),
      // Bel-la Monde Data › BEL LA MONDE GROUP OF HOTELS › BEL LA MONDE CHATTARPUR › BALLAD › DSC03201.JPG
      blu("gallery-glass-room-lights.jpg", "A glass room strung with fairy lights at night, with a chevron path leading to it"),
      // Bel-la Monde Data › NEW DATA › BM BLU › PHOTOS › DSC05974.JPG
      blu("gallery-hotel-lobby.jpg", "The hotel lobby lounge, with velvet armchairs beneath three framed paintings"),
    ],
  },
};

export function mediaFor(slug: string): PropertyMedia | undefined {
  return propertyMedia[slug];
}
