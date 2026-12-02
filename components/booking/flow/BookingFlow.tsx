"use client";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/style.css";
import { addDays, format } from "date-fns";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bed,
  Check,
  CreditCard,
  Landmark,
  Minus,
  Plus,
  Users,
} from "lucide-react";
import { Container } from "@/components/primitives/Container";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { SmartImage } from "@/components/media/SmartImage";
import { roomsFor, type BookableRoom, type RatePlan } from "@/content/bookingCatalog";
import { mediaFor, type Photo } from "@/content/propertyMedia";
import {
  EST_TAX_RATE,
  guestDetailsSchema,
  inr,
  nightsBetween,
  parseIsoDate,
  type GuestDetails,
} from "@/lib/bookingFlow";
import { properties } from "@/content/properties";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * Internal booking flow (Taj-style journey): Rooms & rates → Guest details →
 * Payment method → Confirmation. Shared by every templated property
 * (/book/[property]); each property's ReservationWidget routes here with dates
 * and guests in the query string.
 *
 * Honesty rails: all rooms/rates are placeholders from content/bookingCatalog;
 * totals show as estimates; no money moves online — guest details and the final
 * request are forwarded to the CRM webhook (/api/booking), and the card option
 * is a DISABLED gateway SLOT so no card data is ever collected on-site.
 */

type Step = "rooms" | "details" | "payment" | "done";

type Selection = { room: BookableRoom; plan: RatePlan } | null;

function defaultStay(): { from: Date; to: Date } {
  const today = new Date();
  const untilFriday = (5 - today.getDay() + 7) % 7 || 7;
  const from = addDays(today, untilFriday);
  return { from, to: addDays(from, 2) };
}

const iso = (d: Date) => format(d, "yyyy-MM-dd");
const pretty = (s: string) => {
  const d = parseIsoDate(s);
  return d ? format(d, "EEE, d MMM yyyy") : s;
};

export function BookingFlow({ slug }: { slug: string }) {
  const property = properties.find((p) => p.slug === slug);
  const rooms = roomsFor(slug);
  const params = useSearchParams();
  const router = useRouter();

  // Stay params — from the query string, sanitised AS A PAIR: a past or
  // invalid check-in falls back to the coming weekend, and a missing,
  // inverted or >30-night check-out is re-derived from check-in. This keeps a
  // stale/hand-edited URL from pricing a phantom "1 night" and dead-ending at
  // the server later.
  const initialStay = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const fallback = defaultStay();
    let ci = parseIsoDate(params.get("checkin") ?? "");
    if (!ci || ci < today) ci = fallback.from;
    const co = parseIsoDate(params.get("checkout") ?? "");
    const nights = co
      ? Math.round((co.getTime() - ci.getTime()) / 86_400_000)
      : 0;
    const coSafe = co && nights >= 1 && nights <= 30 ? co : addDays(ci, 2);
    return { checkIn: iso(ci), checkOut: iso(coSafe) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [checkIn, setCheckIn] = useState(initialStay.checkIn);
  const [checkOut, setCheckOut] = useState(initialStay.checkOut);
  const [adults, setAdults] = useState(() =>
    clampInt(params.get("adults"), 1, 12, 2),
  );
  const [children, setChildren] = useState(() =>
    clampInt(params.get("children"), 0, 12, 0),
  );

  const [step, setStep] = useState<Step>("rooms");
  const [selection, setSelection] = useState<Selection>(null);
  const [guest, setGuest] = useState<GuestDetails | null>(null);
  const [ref, setRef] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const nights = nightsBetween(checkIn, checkOut) ?? 1;

  function syncUrl(ci: string, co: string, ad: number, ch: number) {
    const p = new URLSearchParams({
      checkin: ci,
      checkout: co,
      adults: String(ad),
      children: String(ch),
    });
    router.replace(`/book/${slug}?${p}`, { scroll: false });
  }

  function goto(next: Step) {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!property) return null;

  return (
    <div className="min-h-svh bg-ivory text-ink">
      {/* ── Dark stay-summary header (the fixed nav sits over this) ── */}
      <header className="bg-forest-950 pb-8 pt-28 text-ivory md:pt-32">
        <Container>
          <p className="eyebrow text-brass-300">Book your stay</p>
          <h1 className="mt-3 font-display text-4xl tracking-[-0.02em] md:text-5xl">
            {property.name}
          </h1>
          <p className="mt-2 text-sm text-ivory/60">{property.location}</p>

          {/* Stay summary + edit */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <SummaryPill label="Check-in — Check-out">
              {pretty(checkIn)} — {pretty(checkOut)}
              <span className="ml-2 text-ivory/45">
                · {nights} night{nights === 1 ? "" : "s"}
              </span>
            </SummaryPill>
            <SummaryPill label="Guests">
              {adults + children} guest{adults + children === 1 ? "" : "s"}
            </SummaryPill>
            <button
              type="button"
              onClick={() => setEditOpen((v) => !v)}
              aria-expanded={editOpen}
              className="rounded-sm border border-brass/50 px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brass-300 transition-colors hover:bg-brass hover:text-forest-950"
            >
              {editOpen ? "Done" : "Change"}
            </button>
          </div>

          {editOpen && (
            <div className="mt-4 max-w-xl rounded-lg bg-ivory-soft p-4 text-ink shadow-panel">
              <div className="cal-skin">
                <DayPicker
                  mode="range"
                  selected={{
                    from: parseIsoDate(checkIn) ?? undefined,
                    to: parseIsoDate(checkOut) ?? undefined,
                  }}
                  onSelect={(r: DateRange | undefined) => {
                    if (r?.from) {
                      const ci = iso(r.from);
                      const co = r.to ? iso(r.to) : iso(addDays(r.from, 1));
                      setCheckIn(ci);
                      setCheckOut(co);
                      syncUrl(ci, co, adults, children);
                    }
                  }}
                  numberOfMonths={1}
                  weekStartsOn={1}
                  max={30}
                  disabled={{ before: new Date() }}
                  className="rdp-root mx-auto w-fit text-sm"
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-ink/10 pt-3">
                <FlowStepper
                  label="Adults"
                  value={adults}
                  min={1}
                  onChange={(n) => {
                    setAdults(n);
                    syncUrl(checkIn, checkOut, n, children);
                  }}
                />
                <FlowStepper
                  label="Children"
                  value={children}
                  min={0}
                  onChange={(n) => {
                    setChildren(n);
                    syncUrl(checkIn, checkOut, adults, n);
                  }}
                />
              </div>
            </div>
          )}

          <StepperNav step={step} />
        </Container>
      </header>

      {/* ── Body ── */}
      <Container className="py-10 md:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_21rem]">
          <div>
            {step === "rooms" && (
              <RoomsStep
                rooms={rooms}
                photos={mediaFor(slug)?.rooms}
                guests={adults + children}
                onSelect={(room, plan) => {
                  setSelection({ room, plan });
                  track("view_content", {
                    property: slug,
                    room: room.slug,
                    plan: plan.id,
                  });
                  goto("details");
                }}
              />
            )}
            {step === "details" && selection && (
              <DetailsStep
                onBack={() => goto("rooms")}
                onSubmit={async (g) => {
                  const res = await postBooking({
                    event: "guest_details",
                    stay: staySelection(slug, selection, checkIn, checkOut, adults, children),
                    guest: g,
                  });
                  if (!res.ok) return res.error;
                  setGuest(g);
                  setRef(res.ref);
                  goto("payment");
                  return null;
                }}
              />
            )}
            {step === "payment" && selection && guest && ref && (
              <PaymentStep
                onBack={() => goto("details")}
                onConfirm={async (method) => {
                  const res = await postBooking({
                    event: "booking_request",
                    ref,
                    stay: staySelection(slug, selection, checkIn, checkOut, adults, children),
                    guest,
                    payment: method,
                  });
                  if (!res.ok) return res.error;
                  track("generate_lead", { property: slug, payment: method });
                  goto("done");
                  return null;
                }}
              />
            )}
            {step === "done" && ref && selection && (
              <Confirmation
                refCode={ref}
                property={property.name}
                room={selection.room.name}
                checkIn={pretty(checkIn)}
                checkOut={pretty(checkOut)}
              />
            )}
          </div>

          <StaySidebar
            selection={selection}
            nights={nights}
            adults={adults}
            children={children}
          />
        </div>
      </Container>
    </div>
  );
}

/* ------------------------------------------------------------------------- */

function clampInt(
  raw: string | null,
  min: number,
  max: number,
  dflt: number,
): number {
  // Number(null) and Number("") are 0 — an absent param must mean "default",
  // not "clamp 0 up to the minimum".
  if (raw === null || raw.trim() === "") return dflt;
  const n = Number(raw);
  if (!Number.isInteger(n)) return dflt;
  return Math.min(max, Math.max(min, n));
}

function staySelection(
  propertySlug: string,
  sel: NonNullable<Selection>,
  checkIn: string,
  checkOut: string,
  adults: number,
  children: number,
) {
  return {
    propertySlug,
    roomSlug: sel.room.slug,
    planId: sel.plan.id,
    checkIn,
    checkOut,
    adults,
    children,
  };
}

async function postBooking(
  body: unknown,
): Promise<{ ok: true; ref: string } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await res.json()) as { ok?: boolean; ref?: string };
    if (res.ok && json.ok && json.ref) return { ok: true, ref: json.ref };
    if (res.status === 429)
      return { ok: false, error: "Too many attempts — please try again in a few minutes." };
    return { ok: false, error: "Something went wrong — please try again, or reach us on WhatsApp." };
  } catch {
    return { ok: false, error: "Network error — please check your connection and try again." };
  }
}

function SummaryPill({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <span className="flex flex-col rounded-sm border border-ivory/15 bg-ivory/5 px-4 py-2">
      <span className="text-[0.58rem] uppercase tracking-[0.18em] text-ivory/50">
        {label}
      </span>
      <span className="mt-0.5 text-sm font-medium" suppressHydrationWarning>
        {children}
      </span>
    </span>
  );
}

const STEPS: { id: Step; label: string }[] = [
  { id: "rooms", label: "Rooms & rates" },
  { id: "details", label: "Guest details" },
  { id: "payment", label: "Payment" },
];

function StepperNav({ step }: { step: Step }) {
  const activeIdx = step === "done" ? 3 : STEPS.findIndex((s) => s.id === step);
  return (
    <ol className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Booking steps">
      {STEPS.map((s, i) => {
        const state = i < activeIdx ? "done" : i === activeIdx ? "active" : "todo";
        return (
          <li
            key={s.id}
            aria-current={state === "active" ? "step" : undefined}
            className={cn(
              "flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em]",
              state === "active" && "text-brass-300",
              state === "done" && "text-ivory/70",
              state === "todo" && "text-ivory/35",
            )}
          >
            <span
              className={cn(
                "grid size-5 place-items-center rounded-full border text-[0.6rem]",
                state === "active" && "border-brass-300",
                state === "done" && "border-ivory/40",
                state === "todo" && "border-ivory/25",
              )}
            >
              {state === "done" ? <Check className="size-3" /> : i + 1}
            </span>
            {s.label}
          </li>
        );
      })}
    </ol>
  );
}

/* ── Step 1 · Rooms & rates ────────────────────────────────────────────── */

function RoomsStep({
  rooms,
  photos,
  guests,
  onSelect,
}: {
  rooms: BookableRoom[];
  photos?: Record<string, Photo>;
  guests: number;
  onSelect: (room: BookableRoom, plan: RatePlan) => void;
}) {
  return (
    <div className="flex flex-col gap-8">
      <p className="text-sm text-ink-muted">
        Rooms and rates shown are indicative placeholders — the reservations team
        confirms live availability and the final rate before anything is charged.
      </p>
      {rooms.map((room) => {
        // propertyMedia room photo first, then the catalog's own `image` (NH-8).
        const photo =
          photos?.[room.slug] ??
          (room.image ? { src: room.image, alt: room.name } : undefined);
        return (
          <article
            key={room.slug}
            className="overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10"
          >
            <div className="grid gap-0 md:grid-cols-[19rem_1fr]">
              <div className="p-5">
                <div className="overflow-hidden rounded-lg">
                  {photo ? (
                    <SmartImage
                      src={photo.src}
                      alt={photo.alt}
                      ratio="4/3"
                      sizes="(min-width: 768px) 19rem, 100vw"
                    />
                  ) : (
                    <PlaceholderFrame ratio="4/3" label="Room photo to come" />
                  )}
                </div>
                <h2 className="mt-4 font-display text-2xl text-forest-900">
                  {room.name}
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted">{room.blurb}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-muted">
                  <li className="flex items-center gap-1.5">
                    <Landmark className="size-3.5 text-brass-600" /> {room.sqft} sq ft
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Users className="size-3.5 text-brass-600" /> {room.occupancyLabel}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Bed className="size-3.5 text-brass-600" /> {room.bedType}
                  </li>
                </ul>
                {room.view && (
                  <p className="mt-2 text-xs text-brass-600">{room.view}</p>
                )}
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                  {room.features.join(" · ")}
                </p>
                {guests > room.maxGuests && (
                  <p className="mt-3 text-xs text-brass-600">
                    Sleeps up to {room.maxGuests} — you may need more than one room.
                  </p>
                )}
              </div>

              <div className="flex flex-col divide-y divide-ink/8 border-ink/10 md:border-l">
                {room.plans.map((plan) => (
                  <div
                    key={plan.id}
                    className="grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center"
                  >
                    <div>
                      <h3 className="font-display text-lg text-forest-900">
                        {plan.name}
                      </h3>
                      <ul className="mt-2 flex flex-col gap-1.5">
                        {plan.inclusions.map((inc) => (
                          <li
                            key={inc}
                            className="flex items-start gap-2 text-sm text-ink-muted"
                          >
                            <BadgeCheck className="mt-0.5 size-3.5 shrink-0 text-brass-600" />
                            {inc}
                          </li>
                        ))}
                      </ul>
                      {plan.note && (
                        <p className="mt-2.5 text-xs italic text-ink-muted/80">
                          {plan.note}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-row items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <div className="text-right">
                        {plan.compareAt && (
                          <span className="block text-xs text-ink-muted line-through">
                            {inr.format(plan.compareAt)}
                          </span>
                        )}
                        <span className="font-display text-2xl text-forest-900">
                          {inr.format(plan.rate)}
                        </span>
                        <span className="block text-[0.62rem] uppercase tracking-[0.14em] text-ink-muted">
                          per night
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelect(room, plan)}
                        className="rounded-sm bg-brass px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-950 transition-colors hover:bg-brass-400"
                      >
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ── Step 2 · Guest details (→ CRM) ───────────────────────────────────── */

function DetailsStep({
  onBack,
  onSubmit,
}: {
  onBack: () => void;
  onSubmit: (g: GuestDetails) => Promise<string | null>;
}) {
  const [mountedAt] = useState(() => Date.now());
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<GuestDetails>({ resolver: zodResolver(guestDetailsSchema) });

  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/10 md:p-8">
      <BackLink onClick={onBack}>Back to rooms</BackLink>
      <h2 className="mt-4 font-display text-3xl text-forest-900">
        Guest details.
      </h2>
      <p className="mt-2 text-sm text-ink-muted">
        The reservation is held in this name — the team will confirm on WhatsApp
        or phone.
      </p>

      <form
        className="mt-7 grid gap-5 sm:grid-cols-2"
        onSubmit={handleSubmit(async (g) => {
          setServerError(null);
          const err = await onSubmit({ ...g, _t: mountedAt });
          if (err) setServerError(err);
        })}
        noValidate
      >
        <Field label="Full name" error={errors.name?.message}>
          <input
            {...register("name")}
            autoComplete="name"
            className={inputCls}
            placeholder="Your name"
          />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            className={inputCls}
            placeholder="+91"
          />
        </Field>
        <Field label="Email" error={errors.email?.message} className="sm:col-span-2">
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            className={inputCls}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="City (optional)">
          <input {...register("city")} autoComplete="address-level2" className={inputCls} />
        </Field>
        <Field label="Special requests (optional)" className="sm:col-span-2">
          <textarea
            {...register("requests")}
            rows={3}
            className={cn(inputCls, "resize-none")}
            placeholder="Anything we should know — arrival time, occasion, accessibility…"
          />
        </Field>

        {/* Honeypot — humans never see or fill this. */}
        <div aria-hidden="true" className="absolute -left-[9999px] top-auto">
          <label>
            Company website
            <input {...register("company_website")} tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {serverError && (
          <p role="alert" className="text-sm text-red-700 sm:col-span-2">
            {serverError}
          </p>
        )}

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-sm bg-brass px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-forest-950 transition-colors hover:bg-brass-400 disabled:opacity-60"
          >
            {isSubmitting ? "Saving…" : "Continue to payment"}
            <ArrowRight className="size-4" />
          </button>
          <p className="mt-3 text-xs text-ink-muted">
            Your details go straight to our reservations team — never sold, never
            spammed.
          </p>
        </div>
      </form>
    </div>
  );
}

const inputCls =
  "w-full rounded-sm border border-ink/15 bg-ivory-soft/60 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/60 focus:border-brass";

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
        {label}
      </span>
      {children}
      {error && <span className="text-xs text-red-700">{error}</span>}
    </label>
  );
}

/* ── Step 3 · Payment method ──────────────────────────────────────────── */

function PaymentStep({
  onBack,
  onConfirm,
}: {
  onBack: () => void;
  onConfirm: (method: "pay-at-resort" | "upi-link") => Promise<string | null>;
}) {
  const [method, setMethod] = useState<"pay-at-resort" | "upi-link">("pay-at-resort");
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const options = [
    {
      id: "pay-at-resort" as const,
      icon: Landmark,
      title: "Reserve now, pay at the resort",
      note: "No charge today — settle on arrival. The team confirms availability first.",
    },
    {
      id: "upi-link" as const,
      icon: BadgeCheck,
      title: "Secure with UPI",
      note: "We send a secure UPI payment link on WhatsApp once availability is confirmed.",
    },
  ];

  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/10 md:p-8">
      <BackLink onClick={onBack}>Back to guest details</BackLink>
      <h2 className="mt-4 font-display text-3xl text-forest-900">
        How would you like to secure the stay?
      </h2>

      <div role="radiogroup" aria-label="Payment method" className="mt-7 flex flex-col gap-3">
        {options.map(({ id, icon: Icon, title, note }) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={method === id}
            onClick={() => setMethod(id)}
            className={cn(
              "flex items-start gap-4 rounded-lg border p-5 text-left transition-colors",
              method === id
                ? "border-brass bg-brass/5"
                : "border-ink/12 hover:border-brass/50",
            )}
          >
            <span
              className={cn(
                "mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border",
                method === id
                  ? "border-brass text-brass-600"
                  : "border-ink/15 text-ink-muted",
              )}
            >
              <Icon className="size-4.5" strokeWidth={1.6} />
            </span>
            <span>
              <span className="block font-display text-lg text-forest-900">
                {title}
              </span>
              <span className="mt-0.5 block text-sm text-ink-muted">{note}</span>
            </span>
          </button>
        ))}

        {/* SLOT: enable when the payment gateway / PMS is wired. Card details are
            NEVER collected on this site — only via the PCI-compliant gateway. */}
        <div
          aria-disabled="true"
          className="flex items-start gap-4 rounded-lg border border-dashed border-ink/15 p-5 opacity-60"
        >
          <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-ink/15 text-ink-muted">
            <CreditCard className="size-4.5" strokeWidth={1.6} />
          </span>
          <span>
            <span className="block font-display text-lg text-forest-900">
              Card via secure gateway
            </span>
            <span className="mt-0.5 block text-sm text-ink-muted">
              Coming soon — handled entirely by the payment gateway once the PMS
              is connected.
            </span>
          </span>
        </div>
      </div>

      {serverError && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {serverError}
        </p>
      )}

      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setServerError(null);
          const err = await onConfirm(method);
          if (err) setServerError(err);
          setBusy(false);
        }}
        className="mt-7 inline-flex items-center gap-2 rounded-sm bg-brass px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-forest-950 transition-colors hover:bg-brass-400 disabled:opacity-60"
      >
        {busy ? "Sending…" : "Confirm booking request"}
        <ArrowRight className="size-4" />
      </button>
      <p className="mt-3 text-xs text-ink-muted">
        Nothing is charged online. The reservations team confirms availability
        and the final rate before any payment.
      </p>
    </div>
  );
}

/* ── Confirmation ─────────────────────────────────────────────────────── */

function Confirmation({
  refCode,
  property,
  room,
  checkIn,
  checkOut,
}: {
  refCode: string;
  property: string;
  room: string;
  checkIn: string;
  checkOut: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-8 text-center ring-1 ring-ink/10 md:p-12">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-forest-900 text-brass-300">
        <Check className="size-6" />
      </span>
      <h2 className="mt-6 font-display text-3xl text-forest-900 md:text-4xl">
        Request received.
      </h2>
      <p className="mx-auto mt-4 max-w-md text-ink-muted">
        Your booking request for the <strong>{room}</strong> at{" "}
        <strong>{property}</strong>, {checkIn} — {checkOut}, is with the
        reservations team. They&apos;ll confirm on WhatsApp or phone shortly.
      </p>
      <p className="mt-6 text-[0.68rem] uppercase tracking-[0.2em] text-ink-muted">
        Reference
      </p>
      <p className="mt-1 font-display text-2xl tracking-wide text-forest-900">
        {refCode}
      </p>
    </div>
  );
}

/* ── Sidebar · Your Stay ──────────────────────────────────────────────── */

function StaySidebar({
  selection,
  nights,
  adults,
  children,
}: {
  selection: Selection;
  nights: number;
  adults: number;
  children: number;
}) {
  const subtotal = selection ? selection.plan.rate * nights : 0;
  const taxes = Math.round(subtotal * EST_TAX_RATE);
  return (
    <aside className="rounded-2xl bg-white p-6 ring-1 ring-ink/10 lg:sticky lg:top-24">
      <h2 className="font-display text-xl text-forest-900">Your stay</h2>
      <dl className="mt-5 flex flex-col gap-3 text-sm">
        <div className="flex items-start justify-between gap-4">
          <dt className="text-ink-muted">Room</dt>
          <dd className="text-right font-medium text-forest-900">
            {selection ? selection.room.name : "Not selected"}
          </dd>
        </div>
        {selection && (
          <>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-ink-muted">Rate plan</dt>
              <dd className="text-right">{selection.plan.name}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-ink-muted">
                {inr.format(selection.plan.rate)} × {nights} night
                {nights === 1 ? "" : "s"}
              </dt>
              <dd className="text-right">{inr.format(subtotal)}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-ink-muted">Taxes &amp; fees (est.)</dt>
              <dd className="text-right">{inr.format(taxes)}</dd>
            </div>
          </>
        )}
        <div className="flex items-start justify-between gap-4 border-t border-ink/10 pt-3">
          <dt className="text-ink-muted">Guests</dt>
          <dd>
            {adults} adult{adults === 1 ? "" : "s"}
            {children > 0
              ? `, ${children} child${children === 1 ? "" : "ren"}`
              : ""}
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 border-t border-ink/10 pt-3 text-base">
          <dt className="font-semibold text-forest-900">Total (est.)</dt>
          <dd className="font-display text-2xl text-forest-900">
            {inr.format(subtotal + taxes)}
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-xs leading-relaxed text-ink-muted">
        Indicative total from placeholder rates — the team confirms the final
        rate before anything is charged.
      </p>
    </aside>
  );
}

/* ── Small shared bits ────────────────────────────────────────────────── */

function BackLink({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brass-600 transition-colors hover:text-forest-900"
    >
      <ArrowLeft className="size-3.5" /> {children}
    </button>
  );
}

function FlowStepper({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
        {label}
      </span>
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="grid size-6 place-items-center rounded-full border border-ink/20 transition-colors hover:border-brass disabled:opacity-30"
      >
        <Minus className="size-3" />
      </button>
      <span className="w-4 text-center text-sm tabular-nums">{value}</span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        onClick={() => onChange(Math.min(12, value + 1))}
        className="grid size-6 place-items-center rounded-full border border-ink/20 transition-colors hover:border-brass"
      >
        <Plus className="size-3" />
      </button>
    </div>
  );
}
