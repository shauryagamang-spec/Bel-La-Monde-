import { Play } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";

/** Virtual tour — placeholder until the real 360°/video tour is supplied. */
export function VirtualTour() {
  return (
    <Section className="bg-ivory-soft">
      <Container>
        <SectionHeading
          eyebrow="Virtual tour"
          title="Walk the riverbank before you arrive."
          intro="A 360° tour of the rooms, pools and the deck on the Kosi — coming soon."
          align="center"
        />
        <div className="relative mt-12 overflow-hidden rounded-2xl ring-1 ring-ink/10">
          <PlaceholderFrame ratio="16/9" bare />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="grid size-20 place-items-center rounded-full bg-ivory/90 text-forest-900 shadow-panel backdrop-blur">
              <Play className="size-7 translate-x-0.5 fill-current" strokeWidth={0} />
            </span>
          </div>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[0.62rem] uppercase tracking-[0.3em] text-ivory-soft/70">
            Tour coming soon
          </span>
        </div>
      </Container>
    </Section>
  );
}
