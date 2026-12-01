import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { site } from "@/content/site";

/** Instagram / UGC wall — placeholder tiles until the real feed is connected. */
export function InstagramUGC() {
  return (
    <Section className="bg-ivory">
      <Container>
        <SectionHeading
          eyebrow="@bellamonderiverside"
          title="Tagged on the river."
          intro="Real moments from real guests — the feed fills in once we connect it."
          align="center"
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-lg">
              <PlaceholderFrame ratio="1/1" bare />
            </div>
          ))}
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
