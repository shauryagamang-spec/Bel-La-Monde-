"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { Section } from "@/components/primitives/Section";
import { Container } from "@/components/primitives/Container";
import { BrassSeam } from "@/components/primitives/BrassSeam";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { SmartImage } from "@/components/media/SmartImage";
import type { PropertyMedia } from "@/content/propertyMedia";
import { cn } from "@/lib/utils";

/**
 * Pinned spaces — a single sticky image while captions scroll past beside it,
 * the active caption swapping the frame's label. Used ONCE per property page
 * (the brief's rule). Given a property's real `spaces` (content/propertyMedia),
 * the frame crossfades to each space's photo and it becomes a guided tour.
 */
type Space = NonNullable<PropertyMedia["spaces"]>[number];

const PLACEHOLDER_SPACES: Omit<Space, "photo">[] = [
  {
    name: "The arrival",
    copy: "The first turn off the road — the gate, the drive, the moment the noise drops away.",
  },
  {
    name: "The suites",
    copy: "Where guests actually stay. Light, a good bed, and a view worth waking up to.",
  },
  {
    name: "The table",
    copy: "Long lunches and later evenings — the kitchen and the room built around it.",
  },
  {
    name: "The grounds",
    copy: "Lawns, water and the space to gather — the canvas for every celebration here.",
  },
];

export function PinnedSpaces({ spaces }: { spaces?: Space[] }) {
  const [active, setActive] = useState(0);
  const SPACES: Omit<Space, "photo">[] = spaces ?? PLACEHOLDER_SPACES;

  return (
    <Section className="bg-ivory-soft">
      <Container>
        <BrassSeam align="left" className="mb-8 w-16" />
        <p className="eyebrow text-brass-600">The property</p>
        <h2 className="mt-5 max-w-2xl font-display text-display font-medium leading-[1.02] tracking-[-0.025em] text-forest-900">
          A walk through the place.
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Sticky frame — stays put, its label follows the active caption. */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-2xl ring-1 ring-ink/10">
              {spaces ? (
                // All photos stacked; the active one fades in over the rest.
                <div className="relative" style={{ aspectRatio: "4/5" }}>
                  {spaces.map((s, i) => (
                    <div
                      key={s.name}
                      aria-hidden={i !== active || undefined}
                      className={cn(
                        "absolute inset-0 transition-opacity duration-700 ease-out",
                        i === active ? "opacity-100" : "opacity-0",
                      )}
                    >
                      <SmartImage
                        src={s.photo.src}
                        alt={s.photo.alt}
                        ratio="4/5"
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        style={
                          s.photo.position
                            ? { objectPosition: s.photo.position }
                            : undefined
                        }
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <PlaceholderFrame
                  ratio="4/5"
                  label={`${SPACES[active].name} — photo to come`}
                />
              )}
            </div>
            <div className="mt-4 flex gap-2">
              {SPACES.map((s, i) => (
                <span
                  key={s.name}
                  className={cn(
                    "h-0.5 flex-1 rounded-full transition-colors duration-500",
                    i === active ? "bg-brass" : "bg-ink/10",
                  )}
                />
              ))}
            </div>
          </div>

          {/* Scrolling captions — each sets itself active as it enters view. */}
          <div>
            {SPACES.map((s, i) => (
              <SpaceCaption
                key={s.name}
                index={i}
                name={s.name}
                copy={s.copy}
                active={active === i}
                onEnter={setActive}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

function SpaceCaption({
  index,
  name,
  copy,
  active,
  onEnter,
}: {
  index: number;
  name: string;
  copy: string;
  active: boolean;
  onEnter: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.7, margin: "-20% 0px -30% 0px" });

  useEffect(() => {
    if (inView) onEnter(index);
  }, [inView, index, onEnter]);

  return (
    <div
      ref={ref}
      className={cn(
        "flex min-h-[52vh] flex-col justify-center border-l-2 pl-8 transition-colors duration-500 lg:min-h-[60vh]",
        active ? "border-brass" : "border-ink/10",
      )}
    >
      <span className="font-display text-6xl text-forest-900/15">
        0{index + 1}
      </span>
      <h3
        className={cn(
          "mt-3 font-display text-3xl transition-colors duration-500 sm:text-4xl",
          active ? "text-forest-900" : "text-forest-900/45",
        )}
      >
        {name}
      </h3>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-muted">
        {copy}
      </p>
    </div>
  );
}
