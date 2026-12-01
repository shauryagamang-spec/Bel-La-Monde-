import { MapPin, Sparkles, Trees, Waves } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";

const reasons = [
  {
    icon: Waves,
    title: "On the Kosi, literally",
    text: "Rooms on the bank — the river is the view, the soundtrack, and the whole point.",
  },
  {
    icon: Trees,
    title: "Corbett at the gate",
    text: "India's oldest national park is a jeep-ride away; dawn safaris start from here.",
  },
  {
    icon: Sparkles,
    title: "Quiet luxury",
    text: "The wilderness is the luxury — refined rooms, unhurried service, nothing fussy.",
  },
  {
    icon: MapPin,
    title: "Within easy reach",
    text: "A comfortable drive from Delhi NCR — close enough for a weekend on the water.",
  },
];

/** "Why Bel-la Monde" — the reasons-to-choose-us band. */
export function WhyBelLaMonde() {
  return (
    <Section className="bg-ivory">
      <Container>
        <SectionHeading
          eyebrow="Why Bel-la Monde"
          title="A different kind of riverside."
          align="center"
        />
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <span className="grid size-14 place-items-center rounded-full border border-brass/30 text-brass-600">
                <Icon className="size-6" strokeWidth={1.6} />
              </span>
              <h3 className="mt-5 font-display text-2xl text-forest-900">
                {title}
              </h3>
              <p className="mt-2.5 leading-relaxed text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
