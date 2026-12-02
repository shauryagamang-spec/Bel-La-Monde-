import type { Photo } from "@/content/propertyMedia";

/**
 * REAL PHOTOGRAPHY for the Riverside flagship page (/riverside) and the
 * sections it owns. Files live in /public/media/riverside/; the source of each
 * (Drive library photo, or a frame of the G:\Bellamond Edit shoot) is noted
 * beside it. A slot left out here keeps what the section showed before.
 */

export type TileKey = "stays" | "weddings" | "safari" | "dining" | "corporate";

export type WildlifePhoto = Photo & { name: string; tag: string };

export type RiversideMedia = {
  /** Drifts, darkened, behind the hero's expanding video card. */
  heroBackdrop?: Photo;
  /** Parallax behind the "Book direct" band. */
  bookingBand?: Photo;
  /** Parallax behind the rooms carousel. */
  roomsBackdrop?: Photo;
  /** ExperienceTiles, by tile. */
  tiles: Partial<Record<TileKey, Photo>>;
  /** ExperienceCategories cards, by category key. */
  categories: Partial<Record<string, Photo>>;
  /** "Tagged on the river" squares. */
  instagram: Photo[];
  /** HotelActivities cards, by activity slug (content/activities.ts). */
  activities: Partial<Record<string, Photo>>;
  /** WildlifeReveal pair — only real Corbett footage. */
  wildlife: { before?: WildlifePhoto; after?: WildlifePhoto };
};

const rv = (file: string, alt: string, position?: string): Photo => ({
  src: `/media/riverside/${file}`,
  alt,
  position,
});

export const riversideMedia: RiversideMedia = {
  heroBackdrop:
    // G:\Bellamond Edit\Drone\DJI_20260612213700_0036_D.MP4 @ 125 s (4K frame, 2400 w)
    rv("backdrop-hero.jpg", "Blue-hour view from above the Corbett hills: layered forested ridges under a pale evening sky, with the braided Kosi riverbed in the valley below"),
  bookingBand:
    // G:\Bellamond Edit\Drone\DJI_20260612203758_0025_D.MP4 @ 75 s (4K frame, 2000 w, slight contrast lift)
    rv("backdrop-booking.jpg", "Aerial view down the Kosi at evening: the river channel and pale gravel bed between a forested sandstone cliff and the resort's tree-lined grounds"),
  roomsBackdrop:
    // G:\Bellamond Edit\Drone\DJI_20260612212807_0032_D.MP4 @ 30 s (4K frame, 2000 w)
    rv("backdrop-rooms.jpg", "Sunset over the hills at Dhikuli, the sun on the ridge line and the Kosi curving silver through the darkened valley below"),
  tiles: {
    "stays":
      // Library photos › DSC01642.JPG
      rv("tile-stays.jpg", "Glass-fronted cottages and a two-storey block beside a strip of lawn, with the Kosi riverbed and wooded cliffs beyond"),
    "weddings":
      // Library photos › DSC02074.JPG
      rv("tile-weddings.jpg", "A white domed mandap hung with pink drapes and flower garlands on the lawn, the cliffs across the river behind it"),
    "safari":
      // Shoot 29 › DSC03060.JPG
      rv("tile-safari.jpg", "A green open-top safari jeep parked under fruit trees on the grounds"),
    "dining":
      // Library photos › DSC02245.JPG
      rv("tile-dining.jpg", "A round table laid with a white cloth and flowers on the riverside lawn, cream-draped chairs around it and the cliffs across the Kosi behind"),
    "corporate":
      // Library edited › DSC01610.jpg
      rv("tile-corporate.jpg", "A conference hall under a woven-cane ceiling, rows of red chairs facing a lectern and a flip-chart stand"),
  },
  categories: {
    "stay":
      // Library photos › DSC02174.JPG
      rv("cat-stay.jpg", "A Mongolian cottage bedroom under a conical timber-ribbed ceiling, with lattice walls, pendant lamps and a double bed"),
    "dining":
      // Library photos › DSC01650.JPG
      rv("cat-dining.jpg", "A table for four by a wide restaurant window, looking out over the terrace to the cliffs"),
    "swimming-pool":
      // Library edited › DSC01577.jpg
      rv("cat-swimming-pool.jpg", "The pool beside tall pines and a hedge, with the riverbed and cliffs beyond"),
    "weekend-getaways":
      // Library edited › DSC01618.jpg
      rv("cat-weekend-getaways.jpg", "Wicker armchairs with leaf-print cushions round a glass table on the riverside terrace, facing the cliffs"),
    "corporate-retreats":
      // Library edited › DSC01536.jpg
      rv("cat-corporate-retreats.jpg", "The open ground below the cliffs, with a few people playing cricket in the distance"),
    "destination-weddings":
      // Library Glass House › DSC00072.JPG
      rv("cat-destination-weddings.jpg", "An orange-and-white draped mandap on the lawn, with sofas, flower-lined tables and wooded hills behind"),
    "events":
      // Shoot 29 › DSC03123.JPG
      rv("cat-events.jpg", "A lawn marquee at night under swags of gold fabric and crystal chandeliers, a long table set behind a bank of flowers"),
  },
  instagram: [
    // Shoot 24 › DSC00101.JPG
    rv("ig-1-loungers.jpg", "Guests stretched out on sunloungers on the riverbank, the cliffs across the water"),
    // Library photos › DSC02151.JPG
    rv("ig-2-courtyard.jpg", "A private open-air courtyard with a jacuzzi tub and a tree growing up through the floor, blue walls around it"),
    // Library photos › DSC01647.JPG
    rv("ig-3-reflection.jpg", "The cliffs and the terrace's cushioned seats reflected in a glass tabletop"),
    // Shoot 29 › DSC03097.JPG
    rv("ig-4-marigold.jpg", "A pink chaise under a marigold-strung backdrop at dusk, with lanterns and pampas-grass urns around it and the cliff behind"),
    // Shoot 24 › DSC00013.JPG
    rv("ig-5-dome-night.jpg", "The white domed pavilion lit up at night, a floral ring inside and fairy lights in the trees"),
    // Shoot 24 › DSC00032.JPG
    rv("ig-6-arches.jpg", "A paved garden path under floral arches, lined with rose arrangements and marigold petals, leading to a pink-draped doorway"),
  ],
  activities: {
    "river-rafting":
      // Drive › Library Riverview › DSC00109.JPG (Sony A7 III still, 4:3 centre crop to 1440×1080)
      rv("activity-river-rafting.jpg", "Guests paddling an inflatable raft on a calm, clear stretch of the Kosi below the sandstone cliffs"),
    "zipline":
      // G:\Bellamond Edit\BellaMond Day 3\C0367.MP4 @ 11.4 s (4K frame, 4:3 crop x 192–3072)
      rv("activity-zipline.jpg", "A rider in a helmet and harness on the zipline, crossing in front of the forested cliff at dusk"),
    "cycling":
      // G:\Bellamond Edit\BellaMond Day 3\C0432.MP4 @ 4.5 s (4K frame, 4:3 crop x 402–3282)
      rv("activity-cycling.jpg", "A guest cycling across the riverside lawn past picnic tables, with the Kosi cliffs behind"),
  },
  wildlife: {
  },
};

