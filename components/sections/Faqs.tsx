import { Plus } from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";

// Placeholder Q&As — CONFIRM real answers with the client (timings, policies,
// what's bookable). Items marked [confirm] need verified specifics.
const faqs = [
  {
    q: "How far is Jim Corbett from the resort?",
    a: "The resort sits at Dhikuli on the Kosi, with the Corbett gates a short drive away — we'll confirm exact timings and arrange your safari. [confirm]",
  },
  {
    q: "What time is check-in and check-out?",
    a: "Check-in is from 2:00 PM and check-out by 11:00 AM. Early check-in or late check-out can be requested, subject to availability.",
  },
  {
    q: "Do the suites really have a private pool?",
    a: "Yes — the Tiger Den Suites open onto their own pool, with the river beyond. [confirm details]",
  },
  {
    q: "Can you arrange safaris, rafting and other activities?",
    a: "Our activity desk arranges Corbett safaris, river rafting, ziplining and cycling — just tell us what you'd like. [confirm]",
  },
  {
    q: "How do I get the best rate?",
    a: "Book direct with us — breakfast is included, there are no third-party fees, and a real person answers on WhatsApp.",
  },
];

/** FAQs — no-JS accordion (native <details>) with placeholder answers. */
export function Faqs() {
  return (
    <Section className="bg-ivory-soft">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Good to know"
            title="Questions, answered."
            align="center"
          />
          <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-forest-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-brass-600 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
