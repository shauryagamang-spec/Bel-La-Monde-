# CONTENT-TODO — Bel-la Monde Riverside

Every real-world value on the site is a labelled placeholder until the client
confirms it. **Nothing here is fabricated** (guardrail #1): no invented reviews,
rates, awards, capacities, or distances. Fill these in, then delete the line.

> Source of truth so far: the live site **bellamonderiverside.com** (rooms,
> services, tagline below were read from it on 2026-06-14).

## Brand / global (`content/site.ts`)
- [ ] **Brand name casing** — live site uses "Bel-La Monde Riverside Resort"; this build uses "Bel-la Monde". Confirm the canonical wordmark.
- [ ] **Tagline / hero line** — using `"The river doesn't take calls."` (draft). Live-site tagline is "Luxury Riverside Escape in the Heart of Jim Corbett." Confirm which to lead with.
- [ ] **Production domain** — `bellamonderiverside.com` (set `NEXT_PUBLIC_SITE_URL`).
- [ ] **WhatsApp business number** (E.164) — set `NEXT_PUBLIC_WHATSAPP_NUMBER`; placeholder is `910000000000`.
- [ ] **Booking-engine URL** — set `NEXT_PUBLIC_BOOKING_ENGINE_URL` (the engine the widget hands off to). Until set, all "Book"/"Check availability" CTAs fall back to WhatsApp.

## Rooms (real names confirmed from live site — Phase 3)
Need: from-rate, inclusions, sqft/occupancy, photos for each.
- [ ] **Tiger Den Suites** — with private swimming pool (lead/anchor room).
- [ ] **River Front Room** — mountain view.
- [ ] **Cottage Room** — mountain view.
- [ ] **Deluxe Room** — garden view.
- [ ] **Mango Tree Rooms.**

## Services / amenities (confirmed from live site)
Swimming pools · dining & restaurant · banquet · weddings & conferences · room service · fast Wi-Fi · smart keys · free parking. Confirm spa/wellness (referenced as "wellness" in site copy — verify it exists).

## Activities (homepage section built — `content/activities.ts`)
Highlighted: Jim Corbett Safari, River Rafting, Zipline, Cycling. Copy is fact-safe; **confirm specifics**: durations, seasonality (rafting is monsoon-dependent), what's on-site vs arranged, pricing, age/safety limits. Add more if offered (kayaking, nature walks, bonfire, fishing).

## Imagery / video
- [ ] **Hero video** — drone-over-Kosi at golden hour → `public/media/hero.mp4` (+ `hero-poster.jpg`). Placeholder is a CSS gradient.
- [ ] **Activity photos** — drop paths into each item's `image` field in `content/activities.ts` (slots are sized; zero layout shift on swap). The homepage **HotelActivities** card currently uses Pexels free-licence stock (safari/deer #247385, rafting #31758766, zipline #1090551, cycling #12328608); replace with the resort's own/licensed photos in `components/sections/HotelActivities.tsx`.
- [ ] **Wildlife reveal (homepage `WildlifeReveal`)** — currently using **Pexels free-licence stock** (tiger #145939, elephant #5373904) as interim, wired in `app/page.tsx`. Replace with the resort's OWN tiger/elephant shoot (or other licensed photos): drop files in `public/media/wildlife/` and point the `before.src` / `after.src` at them. **Do NOT use Pinterest/un-licensed images** (copyright).
- [ ] **Book Direct band parallax background (`BookingInvite`)** — using **Pexels free-licence stock** (misty forest + river bend, #34676607) behind a dark overlay. Swap for a real Kosi-river / property photo by changing the `ParallaxImage src` in `components/sections/BookingInvite.tsx`.
- [ ] **Rooms marquee parallax backdrop (`RoomsCarousel`)** — Pexels free-licence stock (golden-hour river + forest, #1144176) drifting behind the room cards. Swap for a real property/river photo via the `ParallaxImage src` in `components/sections/RoomsCarousel.tsx`.
- [ ] **Hero ambient backdrop (`ScrollExpandHero`)** — Pexels free-licence stock (dark foggy forest, #5868172) drifting behind the expanding video card, heavily darkened. Swap for a real Kosi/jungle photo via the `<img src>` in `components/sections/ScrollExpandHero.tsx`.
- [ ] All other photography is placeholder pending the shoot (image manifest added in Phase 7).

## Pending later phases
- [ ] Wedding & corporate capacities, facts, sample agendas (Phase 5).
- [ ] Offers + real validity windows; real reviews/awards/press for the social-proof band.
- [ ] **Trust bar stats (`TrustBar`, under the hero)** — confirm these client-supplied numbers are accurate before launch: 4.8 guest rating, 30,000+ happy guests, 15+ years, 50+ destination weddings, "Within easy reach of Delhi NCR." Marketing claims must be true/substantiable.

## New funnel scaffolds (homepage) — fill before launch
These sections were scaffolded with placeholder content; replace with real material:
- [ ] **`ValueStack`** — confirm the real list of book-direct inclusions (and any "worth"/₹ figures if you want a true value-stack). No fabricated rates.
- [ ] **`WhyBelLaMonde`** — confirm the four reasons/USPs read true.
- [ ] **`VirtualTour`** — supply a real 360°/video tour (embed URL) to replace the placeholder play button.
- [ ] **`WeddingShowcase`** — real wedding photos (currently placeholder frames); links to `/weddings`.
- [ ] **`CorporateRetreats`** — real offsite photo + confirm copy; links to `/corporate`.
- [ ] **`InstagramUGC`** — connect the real Instagram feed / approved UGC (currently placeholder tiles); CTA already points at the real handle.
- [ ] **`Faqs`** — verify every answer; items marked `[confirm]` need real specifics (safari timings, pool details, policies).
- [ ] **`ExperienceCategories`** — 8 category cards (Stay, Dining, Spa, Pool, Weekend Getaways, Corporate, Weddings, Events) use branded placeholders + icons. Drop a real photo behind each (swap the gradient div for an `<img>`) to activate the hover image-zoom.

## Bellamonde group — other properties (`content/properties.ts`)
Site is now a group portfolio: `/` is the Bellamonde group home, Riverside moved to `/riverside`. The five new properties (`/blu`, `/nh8`, `/cinderella-farms`, `/bellanta`, `/oodles`) now render the **full conversion template** (`components/property/PropertyTemplate.tsx`) with animation built in — hero, booking, horizontal room gallery, experiences, pinned "walk through the place", dining, offers, events, getting-there, story, gallery, contact. Everything visible is a labelled placeholder; send the copy + media and it becomes a real page (no fabrication until then):

### Group showcase (`/occasions` — best work across all properties)
Nine best-work cards (3 per category: meetings / events / weddings), each attributed to a property and cross-linking it. ALL photography is a labelled placeholder — send the strongest real event photos per card (boardroom summit, lit lawns, estate pheras, etc.); captions name no specific client events until real case studies are approved.

### Wedding pages (`/[property]/weddings` — components/property/PropertyWeddings.tsx)
Five custom-designed, enquiry-led pages (in the nav on each property's routes). Fact-safe: no capacities/prices stated ("on request"). Needed per property: **venue capacities & floor plans**, **wedding photography** (all frames placeholders), and confirmation of positioning copy (Blu evening timeline, NH-8 fly-in itinerary, Cinderella estate-exclusivity, Bellanta first-weddings, Oodles menu-led).

### Signature hero media slots (`components/property/PropertyHero.tsx`)
Each hero's motion is already wired — only the plates are placeholders (all marked `SLOT:` in the file):
- [ ] **Blu — `daynight`**: two plates of the SAME frame — an empty daytime lawn/mandap, and the same frame lit for a night celebration. Scroll cross-fades day→night with a warm light-bloom + string-lights. (Highest emotional ROI — the bride is buying this.)
- [ ] **NH-8 — `seam`**: a left plate (motorway/city, "the world you're leaving") and a right plate (still courtyard, "a world away"). The brass seam already opens on load and widens the calm side on scroll.
- [ ] **Oodles — `type`**: one photo/video texture that shows THROUGH the giant "OODLES" letterforms (background-clip:text). Swap the gradient in `TypeMedia` / the headline background for the real asset.
- [ ] **Cinderella Farms — bespoke "capsule" hero** (`components/property/CinderellaHero.tsx`): capsule preloader → rounded hero card with a Ken-Burns backdrop, a compressed smoke overlay (`public/media/cinderella-smoke.mp4`, 344 KB), and masked title/subtitle/description. The backdrop is now the estate's own photo (see `content/propertyMedia.ts`); the subtitle/description/footer copy at the top of that file are still placeholders. The global brass Preloader is skipped on `/cinderella-farms`.
- [ ] **Bellanta — `depth`** (default): a 3-plane parallax hero — set the property's `image` in `content/properties.ts` (fills the background plate) or drop real bg/mid/fg plates into `DepthMedia`.
- [ ] Per property: real **room photos** (RoomGallery), **space photos** (PinnedSpaces — 4 frames), dining/events/gallery frames, and the **map embed** (GettingThere `SLOT`).
- [ ] **Per-property booking + trust content** lives in one file: **`content/propertyContent.ts`** (booking `style`/eyebrow/title/sub/perks, backdrop `image`, and the 5 trust stats — all tailored per property). Each property has its OWN booking-engine DESIGN via `booking.style`: `spotlight` (Blu, frosted bar), `boarding` (NH-8, boarding-pass), `editorial` (Cinderella, light estate), `waitlist` (Bellanta, register-interest), `table` (Oodles, reserve-a-table pill) — the looks live in `components/booking/ReservationWidget.tsx` + `components/property/PropertyBookingBand.tsx`. Edit that one content file per property:
  - Booking-band **copy/perks** are evocative positioning (from the brand brief), not verified fact — confirm before launch.
  - Booking-band **parallax `image`** is a licensed Pexels placeholder (`IMG.*`) — swap for real photography per property.
  - **Trust figures** are all **PLACEHOLDERS** (e.g. Blu 4.9/25,000+/300+; NH-8 4.7/40,000+/24×7; Oodles 4.6/50,000+/40+). Replace with each property's real, verified numbers.
  - **Proof-strip quotes** (`proof` per property) are **PLACEHOLDER testimonials** — written as objection-handlers with anonymous attributions, sitting one scroll under each hero. Replace with REAL guest quotes (keep the objection-handling shape: "I thought X, then Y" beats praise) before launch.
  - The `BookingPanel` widget works today (dates/guests/"Check availability"), falling back to WhatsApp until `NEXT_PUBLIC_BOOKING_ENGINE_URL` is set. Its footer line ("Breakfast included when you book direct") is shared with Riverside — tell me if a property needs its own.

For EACH, send and I'll wire it in (no fabrication until then):
- [x] **Room categories for Blu, Cinderella Farms, NH-8 & Bellanta are REAL** (client sheets 2026-08-25/26) in `content/bookingCatalog.ts` — Blu 49 rooms; Cinderella 43; NH-8 60 (Deluxe ×50 / Premium ×8 / Junior Suite ×2, real Rangapuri address noted); Bellanta 44 (Deluxe GV ×27 / Deluxe ×9 / Premium-bathtub ×7 / Family Suite ×1). Still needed: **nightly RATES** (all placeholders), room **photos**, the **Oodles** room sheet, and two [CONFIRM]s: NH-8 occupancy (not stated; suite sofa-cum-bed → up to 4?) and Bellanta Premium view (sheet says Resort view, doc says non-garden).
- [ ] **Bellamonde Blu** (Chattarpur) — type, one-line pitch. **Photos done 2 Dec 2026:** 31 of the venue's own photos (Drive › Bel-la Monde Data › BEL LA MONDE CHATTARPUR, and NEW DATA › BM BLU › PHOTOS for rooms) in `public/media/blu/`, wired via `content/propertyMedia.ts`. The day→night hero is a dusk/night pair of the same lawn (not a perfect overlay; the night plate has four small distant figures). Room photos are assigned by look — confirm which room is which. [CONFIRM] `bookingCatalog.ts` maps the "be-lamonde chattarpur hotel" room sheet to Cinderella Farms, but on Drive "BEL LA MONDE CHATTARPUR" is Blu.
- [ ] **Bellamonde NH-8** — exact location, type, pitch, photos.
- [ ] **Cinderella Farms** (Chandbagh) — type, pitch; confirm it sits under Bellamonde or as its own brand. **Photos done 2 Dec 2026:** 27 of the estate's own photos (client Drive › REELS DATA › CINDERELLA › CINDERELLA FARMS PICTURES) now fill the hero, booking band, experiences, pinned spaces, dining, events, tagged wall and gallery — files in `public/media/cinderella/`, wiring + captions in `content/propertyMedia.ts` (source DSC number noted per image). Still needed: **room photos** (the Drive folder has none), and an OK that the venue photos can be used on the site.
- [ ] **Bellanta** — location, type, pitch. **Photos done 2 Dec 2026:** 31 of the hotel's own photos (Drive › Bellanta libraries) in `public/media/bellanta/`, wired via `content/propertyMedia.ts`; Deluxe Non-Garden and Family Suite room photos are guesses. [CONFIRM] The photos show an open, operating hotel under a "Bellanta Hotel" sign (formerly signed "Stellar Resorts"), so the "Coming soon / Be first through the doors" copy needs the client's word.
- [ ] **Oodles** — location, type, pitch. **Photos done 2 Dec 2026:** 28 of the venue's own photos (Drive › Oodles libraries: Pamona, Aqua Den, Crystal, Sky Deck, Rooms, Property) in `public/media/oodles/`, wired via `content/propertyMedia.ts`. [CONFIRM] The photos show an open celebration venue + hotel, not a restaurant-first place — the "Keep us a table", "50,000+ plates", "40+ on the menu" and "Coming soon" copy has nothing in the photos behind it.
- [ ] Group hero/portfolio-card photos (currently a stock river + branded gradients).
- [ ] Confirm the umbrella wording ("Bellamonde · Hotels & Resorts") and whether Luxe Opera Hotels & Resorts should appear as the parent company.
- [ ] Follow-ups: nest Riverside sub-routes under `/riverside/*`; group-level footer + metadata/JSON-LD (currently Riverside's); add new property pages to `sitemap.ts`.
- [ ] Analytics IDs: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GADS_ID` (Phase 7).

## PMS integration (security posture — next.config.ts)
Security headers + CSP are live sitewide. When wiring the PMS, only env vars change:
- [ ] `NEXT_PUBLIC_BOOKING_ENGINE_URL` — must be **https**; its origin is auto-allowlisted in `connect-src`, `frame-src` and `form-action` (call it, iframe it, or POST to it). Non-https values are refused by `buildBookingUrl` (hand-off stays inert).
- [ ] `PMS_EMBED_ORIGIN` — set ONLY if the PMS needs to iframe this site (adds it to `frame-ancestors`; otherwise embedding is same-origin only).
- [ ] `ENQUIRY_WEBHOOK_URL` — server-only; the enquiry API now rate-limits per IP (8/10 min), caps bodies at 16 KB, and times out the forward at 5 s. If deployed serverless/multi-instance later, swap the in-memory limiter for a shared store.
- [ ] Restart `view-site.command` after any env change — headers are baked at build/start.
- [ ] **At https deployment set `ASSUME_HTTPS=1`** — enables `upgrade-insecure-requests` (CSP) and HSTS. Deliberately off locally: Safari applies upgrade-insecure-requests even on http://localhost and strips all CSS/JS from the preview.

## Testimonials + "Tagged" wall (group home + 5 templated properties) — added 2 Dec 2026
Content lives in `content/socialProof.ts`; Riverside keeps its own `Testimonials` + `InstagramUGC`.
- [ ] **Guest quotes** — ALL are PLACEHOLDERS (objection-handling shape, anonymous stay-type attributions, no invented names). Replace with REAL reviews used with permission. Bellanta deliberately shows group-pedigree quotes until it opens.
- [ ] **Hashtags** — proposed: #StayBellamonde, #BellamondeBlu, #BellamondeNH8, #CinderellaFarms, #Bellanta, #OodlesAtBellamonde. Confirm or replace.
- [ ] **Instagram handles** — proposed (@bellamonde, @bellamonde.blu, @bellamonde.nh8, @cinderellafarms, @bellanta, @oodles.bellamonde). Only @bellamonderiverside is verified; every "Follow along" link points there until the real accounts are sent.
- [ ] **Tagged tiles** — Pexels stand-ins (Cinderella Farms uses the estate's own photos). Connect the live feed (needs an Instagram Graph API token + `img-src`/`connect-src` CSP update) or send approved UGC.

## "How to reach us" (every site) — added 2 Dec 2026
Data in `content/reach.ts`; component `components/property/ReachUs.tsx`. No drive times are invented — each route opens a live Google Maps route from a real origin. Map is click-to-load (no Google request until the guest asks).
- [ ] **Blu** — exact street address + Google Maps pin (map currently shows Chhatarpur area).
- [ ] **Cinderella Farms** — exact street address + pin (map currently shows Chhatarpur area).
- [ ] **Bellanta** and **Oodles** — address + pin (section shows "Address announced soon" + WhatsApp "Send me the pin").
- [ ] **NH-8** — confirm the map pin lands on the gate (query built from the info-sheet address).
- [ ] **Arrival notes** per property (`note`): parking, gate/landmark, last mile, Riverside's road conditions near Dhikuli.
- [ ] Confirm the nearest airport/rail/metro origins listed per property are the ones you want to promote.
