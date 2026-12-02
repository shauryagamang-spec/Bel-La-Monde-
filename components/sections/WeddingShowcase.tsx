import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";

/** Wedding showcase — teaser to the /weddings page (real photos to come). */
export function WeddingShowcase() {
  return (
    <Section className="bg-ivory">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Weddings"
            title="The river for a backdrop."
            intro="Lawns, lights and the Kosi behind the mandap — destination weddings the jungle remembers."
            className="max-w-xl"
          />
          <Link
            href="/weddings"
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-brass-600 transition-colors hover:text-brass"
          >
            Plan a wedding
            <ArrowUpRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <div className="overflow-hidden rounded-xl sm:col-span-2">
            <PlaceholderFrame ratio="16/10" bare />
          </div>
          <div className="overflow-hidden rounded-xl">
            <PlaceholderFrame ratio="4/5" bare />
          </div>
        </div>
      </Container>
    </Section>
  );
}
