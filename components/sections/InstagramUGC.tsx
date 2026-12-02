import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { SmartImage } from "@/components/media/SmartImage";
import { riversideMedia } from "@/content/riversideMedia";
import { site } from "@/content/site";

/** Instagram / UGC wall — the resort's own photos (content/riversideMedia.ts)
 *  until the real feed is connected; placeholders for any empty tile. */
export function InstagramUGC() {
  return (
    <Section className="bg-ivory">
      <Container>
        <SectionHeading
          eyebrow="@bellamonderiverside"
          title="Tagged on the river."
          intro={
            riversideMedia.instagram.length
              ? "Moments on the river — guests' own tagged posts fill in once we connect the feed."
              : "Real moments from real guests — the feed fills in once we connect it."
          }
          align="center"
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => {
            const photo = riversideMedia.instagram[i];
            return (
              <div key={photo?.src ?? i} className="overflow-hidden rounded-lg">
                {photo ? (
                  <SmartImage
                    src={photo.src}
                    alt={photo.alt}
                    ratio="1/1"
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                    hover
                  />
                ) : (
                  <PlaceholderFrame ratio="1/1" bare />
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-forest-900 transition-colors hover:border-brass hover:text-brass-600"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
              aria-hidden
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>{" "}
            Follow along
          </a>
        </div>
      </Container>
    </Section>
  );
}
