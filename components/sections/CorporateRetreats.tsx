import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";

/** Corporate retreats — teaser to the /corporate page. */
export function CorporateRetreats() {
  return (
    <Section className="bg-ivory-soft">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="overflow-hidden rounded-2xl">
            <PlaceholderFrame ratio="4/3" bare />
          </div>
          <div>
            <SectionHeading
              eyebrow="Corporate"
              title="Offsites that don't feel like work."
              intro="Conference hall by morning, a jeep into Corbett by noon, a bonfire by night — teams leave looser than they came."
              className="max-w-xl"
            />
            <Link
              href="/corporate"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-brass-600 transition-colors hover:text-brass"
            >
              Plan an offsite
              <ArrowUpRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
