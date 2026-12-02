import { Check } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { MagneticButton } from "@/components/primitives/MagneticButton";

// Book-direct value stack. Inclusions are sensible defaults — CONFIRM the real
// list (and any "worth" figures) with the client; no fabricated rates.
const includes = [
  "A riverside room for two",
  "Breakfast every morning",
  "Welcome drink on arrival",
  "Swimming pool & riverbank access",
  "Safari & activity desk — we arrange it all",
  "Fast Wi-Fi, smart keys & free parking",
];

/** "Hormozi" value stack — everything bundled into a direct booking. */
export function ValueStack() {
  return (
    <Section className="bg-ivory-soft">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <SectionHeading
            eyebrow="The value"
            title="Everything the river throws in."
            intro="Book direct and it's all here — one rate, no add-ons, no surprises at checkout."
          />
          <div className="rounded-2xl border border-ink/10 bg-ivory p-7 shadow-soft sm:p-9">
            <ul className="flex flex-col divide-y divide-ink/10">
              {includes.map((item) => (
                <li key={item} className="flex items-center gap-4 py-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-forest-700 text-ivory">
                    <Check className="size-4" strokeWidth={2.4} />
                  </span>
                  <span className="text-lg text-forest-900">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col items-start gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-muted">
                All included when you book direct.
              </p>
              <MagneticButton
                href="/stays"
                className="bg-brass text-forest-950 hover:bg-brass-400"
              >
                Check availability
              </MagneticButton>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
