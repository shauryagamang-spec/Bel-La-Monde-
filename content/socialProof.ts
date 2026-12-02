/**
 * SOCIAL PROOF — guest testimonials + the "tagged" (Instagram / UGC) wall for
 * the group home and the five templated properties. Riverside keeps its own
 * bespoke Testimonials + InstagramUGC sections and is NOT driven from here.
 *
 * GUARDRAIL: every quote below is a PLACEHOLDER written in the objection-handling
 * shape ("I expected X — got Y"), with anonymous stay-type attributions (no
 * invented names). Replace with REAL guest words, used with permission, before
 * launch. Hashtags and handles are PROPOSALS — confirm the real accounts. Tagged
 * tiles are licensed Pexels stand-ins until the real feed / approved UGC lands.
 * All logged in CONTENT-TODO.md.
 */

export type GuestVoice = {
  quote: string;
  stay: string; // anonymous context, e.g. "Anniversary couple · Suite"
  where?: string; // group home only — which property the guest stayed at
};

/** Layout the testimonial section uses on a given site (contrast per property). */
export type VoicesStyle = "spotlight" | "marquee";

export type Tagged = {
  hashtag: string; // [CONFIRM] proposed
  handle: string; // [CONFIRM] proposed — only @bellamonderiverside is verified
  href: string; // where "Follow along" points (the verified account until confirmed)
  eyebrow: string;
  title: string;
  intro: string;
  tiles: { src: string; alt: string }[];
};

export type SocialProof = {
  voicesStyle: VoicesStyle;
  voicesEyebrow: string;
  voicesTitle: string;
  voicesIntro: string;
  voices: GuestVoice[];
  tagged: Tagged;
};

const VERIFIED_IG = "https://instagram.com/bellamonderiverside";

const px = (id: string, alt: string) => ({
  src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=900`,
  alt,
});

// Licensed Pexels stand-ins, chosen per property's character (lawns & lights,
// rooms & lobbies, mandaps, plates). SLOT: real UGC / live feed.
// A property's own photography (public/media/<dir>).
const inMedia = (dir: string) => (file: string, alt: string) => ({
  src: `/media/${dir}/${file}`,
  alt,
});
const cf = inMedia("cinderella");
const belT = inMedia("bellanta");
const oodT = inMedia("oodles");
const bluT = inMedia("blu");
const nh8T = inMedia("nh8");
const groupT = inMedia("group");

const P = {
  // Riverside (already used sitewide)
  riverGold: px("1144176", "Placeholder — golden hour on the river"),
  river: px("34676607", "Placeholder — riverside view"),
  // Evening lawns & celebrations
  lawnLights: px("10994594", "Placeholder — lawn lit with hanging lights and florals"),
  firstDance: px("15964966", "Placeholder — couple dancing under string lights"),
  marigoldStage: px("39820649", "Placeholder — marigold stage with lanterns"),
  lanternTable: px("9816246", "Placeholder — table under fairy lights"),
  fairyLights: px("30198271", "Placeholder — cascade of warm fairy lights"),
  bananaLeaf: px("12718058", "Placeholder — floral arrangement on banana leaves"),
  outdoorSetup: px("33485973", "Placeholder — outdoor wedding setup with florals"),
  // Estate weddings
  pinkFloral: px("31307953", "Placeholder — outdoor wedding with pink florals"),
  mandap: px("33417236", "Placeholder — ornate outdoor mandap"),
  marigold: px("11255470", "Placeholder — marigold garland detail"),
  courtyard: px("33485963", "Placeholder — sunlit courtyard wedding setup"),
  haldi: px("37331187", "Placeholder — haldi decor detail"),
  nightCeremony: px("13434426", "Placeholder — outdoor ceremony at night"),
  garlands: px("20626529", "Placeholder — floral garlands on banana leaves"),
  // Rooms & lobbies
  room: px("34496702", "Placeholder — spacious hotel room"),
  roomBreakfast: px("6466281", "Placeholder — in-room breakfast"),
  lobbyGreen: px("40258716", "Placeholder — sunlit lobby seating"),
  linens: px("2736384", "Placeholder — crisp white bed linens"),
  sheerRoom: px("7507131", "Placeholder — softly lit room, sheer curtains"),
  lobby: px("12284844", "Placeholder — hotel lobby"),
  palmLounge: px("31264600", "Placeholder — lounge with palms beyond the glass"),
  roomModern: px("237371", "Placeholder — contemporary hotel room"),
  roomWhite: px("39338444", "Placeholder — bright bedroom"),
  lobbyFloral: px("40624159", "Placeholder — lobby with floral arrangements"),
  roomWood: px("5379062", "Placeholder — room with classic wooden furniture"),
  lobbyLight: px("28999497", "Placeholder — lobby in natural light"),
  turndown: px("6466496", "Placeholder — pillows being arranged"),
  chandelier: px("15404887", "Placeholder — room with chandelier"),
  // Plates & tables
  plate: px("23644633", "Placeholder — plated starter"),
  plateGourmet: px("1327393", "Placeholder — plated main course"),
  tableWine: px("7627418", "Placeholder — served table with wine"),
  cocktails: px("15326834", "Placeholder — cocktail toast"),
  platesTop: px("12018270", "Placeholder — plates from above"),
  candleBar: px("16300405", "Placeholder — candlelit bar"),
  toast: px("8922187", "Placeholder — table raising a toast"),
};

export const socialProof: Record<string, SocialProof> = {
  group: {
    voicesStyle: "spotlight",
    voicesEyebrow: "Guest words",
    voicesTitle: "Said across the family.",
    voicesIntro:
      "Six addresses, one standard of welcome — in the words of the people who stayed, celebrated and dined with us.",
    voices: [
      {
        quote:
          "I worried a resort this far out would feel cut off — the river was the only thing I didn't want to leave.",
        stay: "Couple · private-pool suite",
        where: "Riverside",
      },
      {
        quote:
          "We assumed a lawn this pretty came with event-day chaos — the team ran our sangeet to the minute.",
        stay: "Wedding host",
        where: "Blu",
      },
      {
        quote:
          "Booked it as a bed near the airport — the courtyard made me forget the highway was two minutes away.",
        stay: "Business traveller",
        where: "NH-8",
      },
      {
        quote:
          "I thought a private estate meant managing everything ourselves — their team carried the whole day.",
        stay: "Wedding family",
        where: "Cinderella Farms",
      },
      {
        quote:
          "Expected style-over-substance prices — the kitchen and the bill both landed right.",
        stay: "Regular",
        where: "Oodles",
      },
    ],
    tagged: {
      hashtag: "#StayBellamonde",
      handle: "@bellamonde",
      href: VERIFIED_IG,
      eyebrow: "Tagged",
      title: "Seen through your lens.",
      intro:
        "Tag your stay, your celebration, your long lunch — the best moments from across the family end up here.",
      // One real frame from every property in the family, until tagged guest
      // posts are approved for this wall.
      tiles: [
        cf("tagged-floral-arches.jpg", "A tunnel of floral arches across the lawn at night · Cinderella Farms"),
        groupT("tagged-riverside-breakfast.jpg", "Breakfast laid on a table by the river · Bellamonde Riverside"),
        bluT("tagged-gold-lanterns.jpg", "Gold lanterns and tealights around an ornate mirror · Bellamonde Blu"),
        oodT("tagged-white-floral-ring.jpg", "A white floral ring around gold candle stands · Oodles"),
        nh8T("gallery-stage.webp", "Wedding stage under a canopy of white florals · Bellamonde NH-8"),
        belT("tagged-candles-roses.jpg", "Candles, lanterns and red roses along a velvet-draped walkway · Bellanta"),
        bluT("tagged-pink-cabana.jpg", "A round pink cabana with ribbon walls on the lawn, by day · Bellamonde Blu"),
      ],
    },
  },

  blu: {
    voicesStyle: "marquee",
    voicesEyebrow: "After the last dance",
    voicesTitle: "What the evenings left behind.",
    voicesIntro:
      "Hosts and guests on the lawns at Chattarpur — what they worried about going in, and what they'll remember.",
    voices: [
      {
        quote:
          "We assumed a lawn this pretty came with event-day chaos — the team ran our sangeet to the minute.",
        stay: "Wedding host · lawns",
      },
      {
        quote:
          "I was nervous about rain on the night — the backup plan was ready before we'd even asked.",
        stay: "Engagement party",
      },
      {
        quote:
          "Expected a banquet-hall feel. It felt like a garden party that happened to seat four hundred.",
        stay: "Reception guest",
      },
      {
        quote:
          "Our outstation family needed rooms close by — a Deluxe upstairs meant nobody missed the pheras.",
        stay: "Bride's family · Deluxe Room",
      },
      {
        quote:
          "I thought the decor would be cookie-cutter. They built ours from a Pinterest board and a sketch.",
        stay: "Mehendi host",
      },
      {
        quote:
          "Worried the bill would grow after the event — it matched the quote to the rupee.",
        stay: "Corporate anniversary",
      },
    ],
    tagged: {
      hashtag: "#BellamondeBlu",
      handle: "@bellamonde.blu",
      href: VERIFIED_IG,
      eyebrow: "Tagged at Blu",
      title: "The lawns, after dark.",
      intro:
        "Tag your evening at Blu — first dances, phuljhadi exits and the lights coming up over the lawn.",
      // Blu's own photographs (Drive › BEL LA MONDE CHATTARPUR) until tagged
      // guest posts are approved for this wall.
      tiles: [
        bluT("tagged-lantern-table.jpg", "A copper lantern, a tealight and a posy of flowers on a teal velvet table"),
        bluT("tagged-candles-roses.jpg", "Candles and red roses on a red tablecloth at night"),
        bluT("tagged-arched-window-florals.jpg", "A tall arrangement of roses on a round table in front of an arched window"),
        bluT("tagged-floral-swing.jpg", "A swing wound with white and lilac flowers, by day"),
        bluT("tagged-gold-table-candles.jpg", "White flowers in silver vases and candles on a gold table, before arched windows"),
        bluT("tagged-gold-lanterns.jpg", "Gold lanterns and tealights around an ornate mirror, among palms"),
        bluT("tagged-pink-cabana.jpg", "A round pink cabana with ribbon walls and red cushions on the lawn, by day"),
      ],
    },
  },

  nh8: {
    voicesStyle: "spotlight",
    voicesEyebrow: "Arrivals board",
    voicesTitle: "Landed, and glad of it.",
    voicesIntro:
      "Red-eyes, layovers and short work trips — guests on what made the stay worth more than a bed near the airport.",
    voices: [
      {
        quote:
          "Booked it as a bed near the airport — the courtyard made me forget the highway was two minutes away.",
        stay: "Business traveller · red-eye arrival",
      },
      {
        quote:
          "I landed at 3 a.m. expecting a sleepy front desk. Someone was waiting with the key and a hot cup.",
        stay: "Late arrival · Deluxe Room",
      },
      {
        quote:
          "Thought the rooms would hear the traffic — slept straight through until the alarm.",
        stay: "Layover guest · Premium Room",
      },
      {
        quote:
          "Needed to work between flights; the Junior Suite gave me a proper desk and a door to close.",
        stay: "Consultant · Junior Suite",
      },
      {
        quote:
          "Worried about cutting it fine for a morning flight — the airport run took less time than breakfast.",
        stay: "Family of four",
      },
    ],
    tagged: {
      hashtag: "#BellamondeNH8",
      handle: "@bellamonde.nh8",
      href: VERIFIED_IG,
      eyebrow: "Tagged at NH-8",
      title: "Between flights.",
      intro:
        "Show us the soft landing — courtyard coffee, a late check-in, the last calm hour before the gate.",
      tiles: [P.room, P.roomBreakfast, P.lobbyGreen, P.linens, P.palmLounge, P.sheerRoom, P.lobby],
    },
  },

  "cinderella-farms": {
    voicesStyle: "spotlight",
    voicesEyebrow: "From the estate",
    voicesTitle: "The day, in their words.",
    voicesIntro:
      "Families who claimed the whole estate — on the worries they arrived with and the day the team gave them back.",
    voices: [
      {
        quote:
          "I thought a private estate meant managing everything ourselves — their team carried the whole day.",
        stay: "Wedding family · whole estate",
      },
      {
        quote:
          "We were afraid two hundred guests would swamp a farmhouse. It never once felt crowded.",
        stay: "Haldi & sangeet hosts",
      },
      {
        quote:
          "The bride wanted a quiet room to get ready in — the Presidential Suite was a world away from the noise.",
        stay: "Bride's party · Presidential Suite",
      },
      {
        quote:
          "Expected to chase vendors all week. One planner, one WhatsApp thread, done.",
        stay: "Mother of the groom",
      },
      {
        quote:
          "Worried the grounds would look bare by day — the morning ceremony photos are our favourites.",
        stay: "Day wedding · lawns",
      },
    ],
    tagged: {
      hashtag: "#CinderellaFarms",
      handle: "@cinderellafarms",
      href: VERIFIED_IG,
      eyebrow: "Tagged at the estate",
      title: "Your day, your frame.",
      intro:
        "Tag the estate — entries, varmalas, the grounds lit for the night. Our favourites end up here.",
      // The estate's own photographs (Drive › CINDERELLA FARMS PICTURES) until
      // tagged guest posts are approved for this wall.
      tiles: [
        cf("tagged-floral-arches.jpg", "A tunnel of floral arches across the lawn at night"),
        cf("tagged-pavilion-aisle.jpg", "A rose-lined aisle up to the lit pavilion stage"),
        cf("tagged-glass-dome-chandelier.jpg", "A crystal chandelier under the glass dome at night"),
        cf("tagged-dome-mandap-night.jpg", "A domed mandap in pink drapes on the lawn at night"),
        cf("tagged-floral-ring.jpg", "A floral ring backdrop in the garden at night"),
        cf("tagged-gold-conservatory.jpg", "The glass conservatory lit gold under its chandelier"),
        cf("tagged-white-floral-pillars.jpg", "White floral pillars on the lawn by day"),
      ],
    },
  },

  // Coming soon — proof-by-pedigree: voices from across the group, not fake
  // Bellanta reviews.
  bellanta: {
    voicesStyle: "marquee",
    voicesEyebrow: "Before we open",
    voicesTitle: "The welcome you'll walk into.",
    voicesIntro:
      "Bellanta isn't open yet — so here's what guests say about the Bellamonde family it belongs to.",
    voices: [
      {
        quote:
          "I worried a resort this far out would feel cut off — the river was the only thing I didn't want to leave.",
        stay: "Couple · Bellamonde Riverside",
      },
      {
        quote:
          "We assumed a lawn this pretty came with event-day chaos — the team ran our sangeet to the minute.",
        stay: "Wedding host · Bellamonde Blu",
      },
      {
        quote:
          "Booked it as a bed near the airport — the courtyard made me forget the highway was two minutes away.",
        stay: "Business traveller · Bellamonde NH-8",
      },
      {
        quote:
          "I thought a private estate meant managing everything ourselves — their team carried the whole day.",
        stay: "Wedding family · Cinderella Farms",
      },
      {
        quote:
          "Expected style-over-substance prices — the kitchen and the bill both landed right.",
        stay: "Regular · Oodles",
      },
      {
        quote:
          "Different properties, same feeling at check-in. That's why we keep coming back to the family.",
        stay: "Returning guest · three properties",
      },
    ],
    tagged: {
      hashtag: "#Bellanta",
      handle: "@bellanta",
      href: VERIFIED_IG,
      eyebrow: "Opening soon",
      title: "Be the first frame.",
      intro:
        "The wall fills up when the doors open — tag your first stay at Bellanta and you might lead it.",
      // Bellanta's own photographs (Drive › Bellanta libraries) until tagged
      // guest posts are approved for this wall.
      tiles: [
        belT("tagged-candles-roses.jpg", "Candles, lanterns and red roses along a velvet-draped walkway"),
        belT("tagged-fan-wall.jpg", "A wall of colourful fans and flowers, lit at dusk"),
        belT("tagged-floral-console.jpg", "A pink and white flower ball above a console of candles and lanterns"),
        belT("tagged-marigold-entrance.jpg", "An entrance dressed with marigold garlands and brass lamps"),
        belT("tagged-pink-table.jpg", "A pink-clothed table with gold chargers and flowers on the lawn"),
        belT("tagged-velvet-sofa.jpg", "A velvet sofa between gold ring tables, before a lace-patterned backdrop"),
        belT("tagged-vintage-car.jpg", "A vintage-style car on a red carpet behind brass stanchions, beside the hotel doors"),
      ],
    },
  },

  oodles: {
    voicesStyle: "marquee",
    voicesEyebrow: "Overheard at the table",
    voicesTitle: "Plates people talk about.",
    voicesIntro:
      "Regulars, first-timers and long-table birthdays — what brought them in, and what keeps them coming back.",
    voices: [
      {
        quote:
          "Expected style-over-substance prices — the kitchen and the bill both landed right.",
        stay: "Regular · weeknight dinner",
      },
      {
        quote:
          "I thought a table for twelve on a Saturday was a lost cause. They had it laid when we walked in.",
        stay: "Birthday table",
      },
      {
        quote:
          "Came for a quick lunch, stayed till the evening crowd — nobody hurried us out.",
        stay: "Long lunch",
      },
      {
        quote:
          "Worried a lively room meant shouting across the table. We could actually talk.",
        stay: "Date night",
      },
      {
        quote:
          "One vegetarian, one vegan, one 'just chips' — the kitchen sorted all three without a sigh.",
        stay: "Family dinner",
      },
      {
        quote:
          "Thought late-night meant a cut-down menu. The kitchen was still firing the full card.",
        stay: "After-work group",
      },
    ],
    tagged: {
      hashtag: "#OodlesAtBellamonde",
      handle: "@oodles.bellamonde",
      href: VERIFIED_IG,
      eyebrow: "Tagged at Oodles",
      title: "Shot before the first bite.",
      intro:
        "We know you photograph the food first. Tag it — the best plates (and the best tables) end up here.",
      // Oodles' own photographs (Drive › Oodles libraries) until tagged guest
      // posts are approved for this wall.
      tiles: [
        oodT("tagged-pink-floral-arch.jpg", "A pink and white floral arch around gold candle stands"),
        oodT("tagged-colour-drapes.jpg", "Orange, pink and yellow drapes with crystal chandeliers, hanging kites and flowers by day"),
        oodT("tagged-ivory-drapes-chandelier.jpg", "Ivory drapes and a crystal chandelier above white lattice planters of flowers"),
        oodT("tagged-rose-petals-candles.jpg", "Rose petals, candles and a vase of flowers on a mirrored table"),
        oodT("tagged-sunflower-arch.jpg", "Sunflower and rose arches over a marble corridor lined with flower stands"),
        oodT("tagged-white-floral-ring.jpg", "A white floral ring around gold candle stands against black drapes"),
        oodT("tagged-green-drapes-florals.jpg", "White flowers in gold planters along green drapes, with crystal strands above a chevron floor"),
      ],
    },
  },
};

export function getSocialProof(slug: string): SocialProof | null {
  return socialProof[slug] ?? null;
}
