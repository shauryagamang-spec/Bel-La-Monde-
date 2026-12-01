import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { Container } from "@/components/primitives/Container";
import { properties } from "@/content/properties";
import { site } from "@/content/site";

/**
 * Landing for a Bellamonde property whose full site isn't built yet. Honest
 * "opening soon" — no fabricated detail. Send location/type/pitch/photos to turn
 * it into a real property page (see CONTENT-TODO).
 */
export function PropertyPlaceholder({ slug }: { slug: string }) {
  const p = properties.find((x) => x.slug === slug);
  if (!p) return null;
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like to enquire about ${p.name}.`,
  )}`;

  return (
    <section className="relative flex min-h-[86svh] items-center justify-center overflow-hidden bg-forest-950 text-ivory">
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-forest-600 via-forest-900 to-forest-950"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 40%, rgba(176,141,87,0.14), transparent 70%)",
        }}
      />
      <Container className="relative flex flex-col items-center text-center">
        <p className="flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.28em] text-brass-300">
          <MapPin className="size-3.5" />
          {p.location}
        </p>
        <h1 className="mt-6 font-display text-[clamp(2.75rem,8vw,6rem)] font-medium leading-[0.95] tracking-[-0.03em] text-ivory">
          {p.name}
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ivory/70">
          A Bellamonde property. Its full page is on the way — reach us and we&apos;ll
          share dates, spaces and rates.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-brass px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-forest-950 transition-colors hover:bg-brass-400"
          >
            Enquire on WhatsApp
          </a>
          <Link
            href="/#properties"
            className="inline-flex items-center gap-2 rounded-sm border border-ivory/25 px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-brass hover:text-brass-300"
          >
            <ArrowLeft className="size-4" /> All properties
          </Link>
        </div>
        <p className="mt-10 text-[0.62rem] uppercase tracking-[0.28em] text-ivory/35">
          Bellamonde · Hotels &amp; Resorts
        </p>
      </Container>
    </section>
  );
}
