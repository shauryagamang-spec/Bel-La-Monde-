import Link from "next/link";
import {
  ArrowRight,
  Bed,
  Briefcase,
  CalendarDays,
  Flower2,
  Heart,
  Sparkles,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { AnimatedHeading } from "@/components/primitives/AnimatedHeading";
import { Reveal } from "@/components/primitives/Reveal";
import { SpotlightLink } from "@/components/primitives/SpotlightLink";
import Image from "next/image";
import { riversideMedia } from "@/content/riversideMedia";

type Category = {
  /** Key into riversideMedia.categories for the card's photo. */
  key: string;
  title: string;
  desc: string;
  href: string;
  icon: typeof Bed;
};

// Visual category cards. Each shows its real photo from
// content/riversideMedia.ts (with the hover zoom), or a branded placeholder.
const categories: Category[] = [
  { key: "stay", title: "Stay", desc: "Five rooms on the bank, from cottages to private-pool suites.", href: "/stays", icon: Bed },
  { key: "dining", title: "Dining", desc: "Long riverside meals from a kitchen that follows the season.", href: "/experiences/dining", icon: UtensilsCrossed },
  { key: "spa", title: "Spa", desc: "Slow mornings and unhurried treatments by the water.", href: "/experiences", icon: Flower2 },
  { key: "swimming-pool", title: "Swimming Pool", desc: "Pools above the Kosi, the river just beyond.", href: "/stays", icon: Waves },
  { key: "weekend-getaways", title: "Weekend Getaways", desc: "Two nights on the river — an easy escape from the city.", href: "/offers", icon: CalendarDays },
  { key: "corporate-retreats", title: "Corporate Retreats", desc: "Offsites that don't feel like work.", href: "/corporate", icon: Briefcase },
  { key: "destination-weddings", title: "Destination Weddings", desc: "The lawn, the lights, and the river behind the mandap.", href: "/weddings", icon: Heart },
  { key: "events", title: "Events", desc: "Celebrations big and small, under the open sky.", href: "/weddings", icon: Sparkles },
];

/**
 * Experience categories — left intro + a right-hand row of cards that FLOAT in a
 * seamless loop (CSS marquee; the list is rendered twice). Each card keeps the
 * reference's hover reveal: image lifts, title holds, description + "Learn more"
 * slide up. Pauses on hover so the reveal is readable. No JS (pure CSS + links).
 */
export function ExperienceCategories() {
  return (
    <Section className="bg-ivory-soft">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          {/* Left — intro */}
          <div>
            <p className="eyebrow text-brass-600">Experiences</p>
            <AnimatedHeading
              as="h2"
              text="Every way to spend a day."
              className="mt-5 font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-forest-900"
            />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
                From the room to the river to the wedding lawn — pick a thread
                and pull. Hover any card to see more.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <Link
                href="/experiences"
                className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-brass-600 transition-colors hover:text-brass"
              >
                Explore all experiences
                <span
                  aria-hidden
                  className="grid size-9 place-items-center rounded-full border border-brass/40 text-brass-600 transition-colors duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-forest-950"
                >
                  <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          </div>

          {/* Right — floating loop of category cards */}
          <div
            role="region"
            aria-label="Experience categories"
            className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
          >
            <ul className="exp-marquee m-0 list-none p-0">
              {categories.map((c) => (
                <CategoryCard key={c.title} category={c} />
              ))}
              {categories.map((c) => (
                <CategoryCard key={`dup-${c.title}`} category={c} duplicate />
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function CategoryCard({
  category,
  duplicate = false,
}: {
  category: Category;
  duplicate?: boolean;
}) {
  const Icon = category.icon;
  const photo = riversideMedia.categories[category.key];
  return (
    <li className="mr-4 shrink-0" aria-hidden={duplicate || undefined}>
      <SpotlightLink
        href={category.href}
        tabIndex={duplicate ? -1 : undefined}
        className="group relative block h-[16rem] w-[13rem] overflow-hidden rounded-xl ring-1 ring-ink/10 transition-shadow duration-300 hover:shadow-panel sm:h-[18rem] sm:w-[14.5rem]"
      >
        {/* The category's real photo (hover zoom), or a branded placeholder. */}
        {photo ? (
          <Image
            src={photo.src}
            alt={duplicate ? "" : photo.alt}
            fill
            sizes="15rem"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            style={photo.position ? { objectPosition: photo.position } : undefined}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-forest-600 via-forest-900 to-forest-950 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute left-4 top-4 grid size-9 place-items-center rounded-full border border-ivory/20 bg-forest-950/55 text-brass-300">
          <Icon className="size-5" strokeWidth={1.6} />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="font-display text-2xl leading-tight text-ivory">
            {category.title}
          </h3>
          {/* Description + CTA reveal on hover (smooth height via grid-rows). */}
          <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100">
            <div className="overflow-hidden">
              <p className="pt-2 text-sm leading-relaxed text-ivory/80">
                {category.desc}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-brass-300">
                Learn more
                <ArrowRight className="size-3.5" />
              </span>
            </div>
          </div>
        </div>
      </SpotlightLink>
    </li>
  );
}
