import { MapPin, Star } from "lucide-react";
import { Container } from "@/components/primitives/Container";
import { getPropertyContent } from "@/content/propertyContent";

/**
 * PROOF STRIP — sits one scroll from the hero's claim (claim → proof → claim).
 * Numbers first (they beat adjectives), then one objection-handling quote (a
 * testimonial that answers a doubt, never decoration-praise). Everything comes
 * from content/propertyContent.ts and is PLACEHOLDER until the real, verified
 * numbers and real guest quotes land (see CONTENT-TODO).
 */
export function PropertyTrustBar({ slug }: { slug: string }) {
  const { trust, proof } = getPropertyContent(slug);
  return (
    <section className="border-y border-ink/10 bg-ivory">
      <Container>
        <ul className="grid grid-cols-2 gap-y-9 pt-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-y-0 lg:pt-9">
          {trust.map((s) => (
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

        {/* The objection-killer — one line, anonymous placeholder attribution. */}
        <figure className="mx-auto max-w-3xl pb-9 pt-8 text-center">
          <blockquote className="font-display text-xl leading-snug text-forest-900 md:text-2xl">
            “{proof.quote}”
          </blockquote>
          <figcaption className="mt-3 text-[0.66rem] uppercase tracking-[0.22em] text-ink-muted">
            — {proof.attribution}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
