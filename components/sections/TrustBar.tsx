import { MapPin, Star } from "lucide-react";
import { Container } from "@/components/primitives/Container";

type Stat = { value: string; label: string; stars?: boolean; pin?: boolean };

// Client-provided trust stats — CONFIRM accuracy before launch (see CONTENT-TODO).
const stats: Stat[] = [
  { value: "4.8", label: "Guest rating", stars: true },
  { value: "30,000+", label: "Happy guests" },
  { value: "15+", label: "Years of hospitality" },
  { value: "50+", label: "Destination weddings" },
  { value: "Delhi NCR", label: "Within easy reach", pin: true },
];

/** Trust bar under the hero — social proof at a glance to lift conversion. */
export function TrustBar() {
  return (
    <section className="border-y border-ink/10 bg-ivory">
      <Container>
        <ul className="grid grid-cols-2 gap-y-9 py-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-y-0 lg:py-9">
          {stats.map((s) => (
            <li
              key={s.label}
              className="flex flex-col items-center px-4 text-center lg:border-l lg:border-ink/10 lg:first:border-l-0"
            >
              {/* Fixed-height slot keeps every value on the same baseline. */}
              <span className="flex h-5 items-center justify-center gap-0.5 text-brass">
                {s.stars &&
                  Array.from({ length: 5 }).map((_, n) => (
                    <Star
                      key={n}
                      className="size-3.5 fill-current"
                      strokeWidth={0}
                    />
                  ))}
                {s.pin && (
                  <MapPin className="size-5 text-brass-600" strokeWidth={1.6} />
                )}
              </span>
              <span className="mt-1.5 font-display text-3xl font-medium leading-none tracking-[-0.01em] text-forest-900 md:text-4xl">
                {s.value}
              </span>
              <span className="mt-2 text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                {s.label}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
