import { Fragment, type CSSProperties } from "react";
import { Star } from "lucide-react";
import { Container } from "@/components/primitives/Container";
import { SectionHeading } from "@/components/primitives/SectionHeading";
import { VoicesSpotlight } from "@/components/property/VoicesSpotlight";
import { getSocialProof, type GuestVoice } from "@/content/socialProof";

/**
 * Guest testimonials for the group home + templated properties (Riverside keeps
 * its own). Two layouts so neighbouring properties don't read as copies:
 *   spotlight — dark, one big quote at a time, auto-advancing (client island).
 *   marquee   — light, two rows of cards drifting in opposite directions
 *               (pure CSS, zero JS per frame — this file stays a server component).
 * Content + placeholder guardrail: content/socialProof.ts.
 */
export function GuestVoices({ slug }: { slug: string }) {
  const sp = getSocialProof(slug);
  if (!sp) return null;
  if (sp.voicesStyle === "spotlight") {
    return (
      <VoicesSpotlight
        eyebrow={sp.voicesEyebrow}
        title={sp.voicesTitle}
        intro={sp.voicesIntro}
        voices={sp.voices}
      />
    );
  }

  const half = Math.ceil(sp.voices.length / 2);
  const rowA = sp.voices.slice(0, half);
  const rowB = sp.voices.slice(half);

  return (
    <section
      aria-labelledby={`voices-${slug}`}
      className="relative overflow-hidden bg-ivory py-20 md:py-28"
    >
      <Container>
        <div id={`voices-${slug}`}>
          <SectionHeading
            eyebrow={sp.voicesEyebrow}
            title={sp.voicesTitle}
            intro={sp.voicesIntro}
            align="center"
          />
        </div>
      </Container>

      <div
        role="region"
        aria-label="Guest testimonials"
        className="mt-14 flex flex-col gap-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] md:mt-16"
      >
        <Row list={rowA} duration={58} />
        <Row list={rowB} duration={66} reverse />
      </div>

      <p className="mt-10 text-center text-[0.62rem] uppercase tracking-[0.28em] text-ink-muted/70">
        Sample quotes · real guest reviews to come
      </p>
    </section>
  );
}

/** One drifting row. Rendered twice; each card carries its own right margin so
 *  translateX(-50%) is exactly one copy → seamless loop (see .voices-marquee). */
function Row({
  list,
  duration,
  reverse,
}: {
  list: GuestVoice[];
  duration: number;
  reverse?: boolean;
}) {
  return (
    <ul
      style={{ "--voices-duration": `${duration}s` } as CSSProperties}
      className={`voices-marquee m-0 list-none p-0 ${reverse ? "voices-marquee--rev" : ""}`}
    >
      {[0, 1].map((dup) => (
        <Fragment key={dup}>
          {list.map((v, i) => (
            <li
              key={`${dup}-${i}`}
              aria-hidden={dup === 1}
              className="mr-6 w-[19rem] shrink-0 rounded-2xl border border-ink/10 bg-ivory-soft p-7 shadow-soft transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:w-[23rem]"
            >
              <blockquote className="m-0 flex h-full flex-col">
                <Stars />
                <p className="mt-4 flex-1 font-display text-xl leading-snug text-forest-900">
                  &ldquo;{v.quote}&rdquo;
                </p>
                <footer className="mt-6 border-t border-ink/10 pt-4 text-[0.66rem] font-medium uppercase tracking-[0.2em] text-ink-muted">
                  {v.stay}
                </footer>
              </blockquote>
            </li>
          ))}
        </Fragment>
      ))}
    </ul>
  );
}

function Stars() {
  return (
    <span className="flex gap-0.5 text-brass" aria-label="5 out of 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-3.5 fill-current" strokeWidth={0} />
      ))}
    </span>
  );
}
