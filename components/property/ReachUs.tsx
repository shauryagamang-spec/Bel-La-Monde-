"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Car,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Plane,
  TrainFront,
  TramFront,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { BrassSeam } from "@/components/primitives/BrassSeam";
import {
  mapsDirections,
  mapsEmbed,
  mapsSearch,
  reach,
  type Reach,
  type RouteMode,
} from "@/content/reach";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const MODE_ICON: Record<RouteMode, LucideIcon> = {
  air: Plane,
  rail: TrainFront,
  metro: TramFront,
  road: Car,
};

/**
 * "How to reach us" — one component for every site.
 *   • Property pages pass one slug; the group home passes several and gets a
 *     property switcher (tabs).
 *   • Routes are ORIGINS (airport / station / metro). Each opens a live Google
 *     Maps route, so the guest sees the real, current drive time — nothing is
 *     estimated or invented here (content/reach.ts).
 *   • The map is a click-to-load FACADE: no Google request, cookie or ~1 MB of
 *     map JS until the guest asks for it (privacy + page weight). Once they opt
 *     in, switching properties swaps the embed in place.
 */
export function ReachUs({
  slugs,
  eyebrow = "Getting there",
  title = "How to reach us.",
  intro,
  tone = "ivory",
}: {
  slugs: string[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: "ivory" | "soft";
}) {
  const entries = slugs.map((s) => reach[s]).filter(Boolean) as Reach[];
  const [active, setActive] = useState(entries[0]?.slug);
  const [mapOn, setMapOn] = useState(false);
  const r = entries.find((e) => e.slug === active) ?? entries[0];
  if (!r) return null;
  const multi = entries.length > 1;

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi, could you share the location pin for ${r.name}?`,
  )}`;

  return (
    <section
      id="getting-there"
      className={cn(
        "relative scroll-mt-24 py-20 md:py-28",
        tone === "soft" ? "bg-ivory-soft" : "bg-ivory",
      )}
    >
      <Container>
        <BrassSeam align="left" className="mb-8 w-16" />
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          intro={
            intro ??
            (multi
              ? "Pick a property for its address, the routes in, and a live map."
              : "The address, the ways in, and a live route from wherever you're starting.")
          }
          className="max-w-2xl"
        />

        {multi && (
          <div
            role="tablist"
            aria-label="Choose a property"
            className="no-scrollbar -mx-6 mt-10 flex gap-2 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:px-0"
          >
            {entries.map((e) => (
              <button
                key={e.slug}
                type="button"
                role="tab"
                aria-selected={e.slug === r.slug}
                onClick={() => setActive(e.slug)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
                  e.slug === r.slug
                    ? "border-forest-900 bg-forest-900 text-ivory"
                    : "border-ink/15 text-forest-900 hover:border-brass hover:text-brass-600",
                )}
              >
                {e.name}
              </button>
            ))}
          </div>
        )}

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Address + routes */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={r.slug}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transitionEnd: { filter: "none" },
                  }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-brass-600" />
                <div>
                  <p className="eyebrow text-ink-muted">{r.name}</p>
                  <address className="mt-2 font-display text-2xl not-italic leading-snug text-forest-900">
                    {r.address ?? "Address announced soon."}
                  </address>
                  {r.address && !r.exactPin && (
                    <p className="mt-2 text-sm text-ink-muted">
                      Area shown — we&apos;ll send the exact gate pin with your
                      booking.
                    </p>
                  )}
                </div>
              </div>

              {r.routes.length > 0 ? (
                <ul className="mt-9 flex flex-col divide-y divide-ink/10 border-y border-ink/10">
                  {r.routes.map((rt) => {
                    const Icon = MODE_ICON[rt.mode];
                    return (
                      <li key={rt.from}>
                        <a
                          href={mapsDirections(r.mapQuery!, rt.origin)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-4 py-4"
                        >
                          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/10 text-brass-600 transition-colors group-hover:border-brass group-hover:bg-brass/10">
                            <Icon className="size-4.5" strokeWidth={1.6} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                              {rt.label}
                            </span>
                            <span className="mt-0.5 block font-display text-lg leading-snug text-forest-900">
                              {rt.from}
                            </span>
                          </span>
                          <span className="hidden shrink-0 items-center gap-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-brass-600 sm:inline-flex">
                            Live route
                            <ExternalLink className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-9 max-w-md text-lg leading-relaxed text-ink-muted">
                  Routes and a live map go up with the address. Until then, the
                  team will send you the pin on WhatsApp.
                </p>
              )}

              {r.note && (
                <p className="mt-6 text-sm leading-relaxed text-ink-muted">
                  {r.note}
                </p>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                {r.mapQuery && (
                  <a
                    href={mapsDirections(r.mapQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-forest-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-forest-800"
                  >
                    <Navigation className="size-4" /> Directions from me
                  </a>
                )}
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest-900 transition-colors hover:border-brass hover:text-brass-600"
                >
                  <MessageCircle className="size-4" /> Send me the pin
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Map — facade until the guest opts in */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-forest-950 ring-1 ring-ink/10">
            {r.mapQuery && mapOn ? (
              <iframe
                key={r.slug}
                title={`Map — ${r.name}`}
                src={mapsEmbed(r.mapQuery)}
                className="absolute inset-0 size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              />
            ) : (
              <MapFacade
                name={r.name}
                hasMap={!!r.mapQuery}
                onLoad={() => setMapOn(true)}
                openHref={r.mapQuery ? mapsSearch(r.mapQuery) : undefined}
              />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Static, on-brand stand-in for the map: contour lines + a pulsing brass pin.
 *  Pure SVG/CSS — zero third-party requests until "Show live map". */
function MapFacade({
  name,
  hasMap,
  onLoad,
  openHref,
}: {
  name: string;
  hasMap: boolean;
  onLoad: () => void;
  openHref?: string;
}) {
  return (
    <div className="absolute inset-0">
      <svg
        aria-hidden
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full text-brass/15"
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M-20 ${40 + i * 30} C 80 ${10 + i * 32}, 160 ${80 + i * 26}, 240 ${
              40 + i * 30
            } S 380 ${20 + i * 34}, 430 ${60 + i * 28}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
        <path
          d="M0 210 L120 170 L200 185 L300 120 L420 95"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-ivory/10"
        />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />

      <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2">
        <span className="reach-pulse absolute inset-0 rounded-full bg-brass/40" />
        <span className="relative grid size-12 place-items-center rounded-full bg-brass text-forest-950 shadow-panel">
          <MapPin className="size-5" />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <p className="font-display text-xl leading-tight text-ivory">{name}</p>
        {hasMap ? (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onLoad}
              className="inline-flex items-center gap-2 rounded-sm bg-brass px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-forest-950 transition-colors hover:bg-brass-400"
            >
              Show live map
            </button>
            <a
              href={openHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-ivory/25 px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-brass hover:text-brass-300"
            >
              Google Maps <ExternalLink className="size-3.5" />
            </a>
          </div>
        ) : (
          <span className="text-[0.62rem] uppercase tracking-[0.28em] text-ivory/45">
            Map with the address
          </span>
        )}
      </div>
    </div>
  );
}
