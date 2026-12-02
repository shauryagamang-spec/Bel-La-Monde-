"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { DayPicker, type DateRange } from "react-day-picker";
import "react-day-picker/style.css";
import { addDays, format } from "date-fns";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { buildBookingUrl, buildWhatsAppLink } from "@/lib/booking";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/**
 * ONE reservation engine, FIVE looks. The interactive logic (dates, guests,
 * "check availability" hand-off → booking engine or WhatsApp) lives here once;
 * `variant` swaps the presentation so each property's booking feels bespoke:
 *
 *   bar      — frosted glass reservation bar on a dark band (Blu).
 *   boarding — a boarding-pass styled ticket (NH-8).
 *   editorial— a light, bordered ivory card (Cinderella Farms).
 *   waitlist — a minimal "register your dates" panel (Bellanta).
 *   table    — a rounded "reserve a table" pill bar (Oodles).
 *
 * Riverside keeps its own BookingPanel; this is template-only.
 */
export type ReservationVariant =
  | "bar"
  | "boarding"
  | "editorial"
  | "waitlist"
  | "table";

function defaultStay(): DateRange {
  const today = new Date();
  const untilFriday = (5 - today.getDay() + 7) % 7 || 7;
  const from = addDays(today, untilFriday);
  return { from, to: addDays(from, 2) };
}

export function ReservationWidget({
  variant,
  source = "property_panel",
  bookSlug,
}: {
  variant: ReservationVariant;
  source?: string;
  /** When set, "Check availability" routes into the internal booking flow
   *  (/book/[bookSlug]) instead of the WhatsApp/engine hand-off. */
  bookSlug?: string;
}) {
  const router = useRouter();
  const [range, setRange] = useState<DateRange | undefined>(defaultStay);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [calOpen, setCalOpen] = useState(false);

  const query = useMemo(
    () => ({
      checkIn: range?.from ? format(range.from, "yyyy-MM-dd") : undefined,
      checkOut: range?.to ? format(range.to, "yyyy-MM-dd") : undefined,
      adults,
      children,
    }),
    [range, adults, children],
  );

  function go() {
    track("initiate_checkout", { source, ...query });
    if (bookSlug) {
      const p = new URLSearchParams();
      if (query.checkIn) p.set("checkin", query.checkIn);
      if (query.checkOut) p.set("checkout", query.checkOut);
      p.set("adults", String(adults));
      p.set("children", String(children));
      router.push(`/book/${bookSlug}?${p.toString()}`);
      return;
    }
    const url = buildBookingUrl(query);
    window.open(
      url !== "#" ? url : buildWhatsAppLink(query),
      "_blank",
      "noopener,noreferrer",
    );
  }

  const fmt = (d?: Date) => (d ? format(d, "EEE, d MMM") : "Select");
  const guests = adults + children;
  const shared = {
    range,
    setRange,
    adults,
    setAdults,
    children,
    setChildren,
    guests,
    calOpen,
    setCalOpen,
    fmt,
    go,
  };

  switch (variant) {
    case "boarding":
      return <Boarding {...shared} />;
    case "editorial":
      return <Editorial {...shared} />;
    case "waitlist":
      return <Waitlist {...shared} />;
    case "table":
      return <TableBar {...shared} />;
    case "bar":
    default:
      return <Bar {...shared} />;
  }
}

/* -------------------------------------------------------------------------- */
/* Shared bits                                                                 */
/* -------------------------------------------------------------------------- */
type Shared = {
  range: DateRange | undefined;
  setRange: (r: DateRange | undefined) => void;
  adults: number;
  setAdults: (n: number) => void;
  children: number;
  setChildren: (n: number) => void;
  guests: number;
  calOpen: boolean;
  setCalOpen: (v: boolean | ((p: boolean) => boolean)) => void;
  fmt: (d?: Date) => string;
  go: () => void;
};

function Calendar({
  range,
  setRange,
  setCalOpen,
}: Pick<Shared, "range" | "setRange" | "setCalOpen">) {
  return (
    <div className="cal-skin mt-3 rounded-sm border border-ink/10 bg-white p-2 text-ink sm:p-3">
      <DayPicker
        mode="range"
        selected={range}
        onSelect={setRange}
        numberOfMonths={1}
        weekStartsOn={1}
        max={30}
        disabled={{ before: new Date() }}
        className="rdp-root mx-auto w-fit text-sm"
      />
      <div className="flex justify-end px-2 pb-1">
        <button
          type="button"
          onClick={() => setCalOpen(false)}
          className="text-xs font-medium uppercase tracking-[0.14em] text-forest-700 underline-offset-4 hover:underline"
        >
          Done
        </button>
      </div>
    </div>
  );
}

function Stepper({
  label,
  value,
  setValue,
  min,
  tone = "onLight",
}: {
  label: string;
  value: number;
  setValue: (n: number) => void;
  min: number;
  tone?: "onLight" | "onDark";
}) {
  const onDark = tone === "onDark";
  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "text-[0.7rem] uppercase tracking-[0.14em]",
          onDark ? "text-ivory/55" : "text-ink-muted",
        )}
      >
        {label}
      </span>
      <button
        type="button"
        aria-label={`Decrease ${label}`}
        onClick={() => setValue(Math.max(min, value - 1))}
        disabled={value <= min}
        className={cn(
          "grid size-6 place-items-center rounded-full border transition-colors hover:border-brass disabled:opacity-30",
          onDark ? "border-ivory/30" : "border-ink/20",
        )}
      >
        <Minus className="size-3" />
      </button>
      <span className="w-4 text-center text-sm tabular-nums">{value}</span>
      <button
        type="button"
        aria-label={`Increase ${label}`}
        onClick={() => setValue(value + 1)}
        className={cn(
          "grid size-6 place-items-center rounded-full border transition-colors hover:border-brass",
          onDark ? "border-ivory/30" : "border-ink/20",
        )}
      >
        <Plus className="size-3" />
      </button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* bar — frosted glass reservation bar on a dark band (Blu)                    */
/* -------------------------------------------------------------------------- */
function Bar(s: Shared) {
  return (
    <div className="rounded-2xl border border-ivory/15 bg-forest-950/45 p-2.5 shadow-panel backdrop-blur-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        <button
          type="button"
          onClick={() => s.setCalOpen((v) => !v)}
          className="flex flex-1 flex-col items-start rounded-lg border border-ivory/15 bg-ivory/5 px-4 py-2.5 text-left text-ivory transition-colors hover:border-brass-300/60"
        >
          <span className="text-[0.6rem] uppercase tracking-[0.18em] text-ivory/55">
            Check-in — Check-out
          </span>
          <span className="mt-0.5 text-sm font-medium" suppressHydrationWarning>
            {s.fmt(s.range?.from)}{" "}
            <span className="text-ivory/40">—</span> {s.fmt(s.range?.to)}
          </span>
        </button>
        <div className="flex flex-col justify-center rounded-lg border border-ivory/15 bg-ivory/5 px-4 py-2.5 text-ivory">
          <span className="text-[0.6rem] uppercase tracking-[0.18em] text-ivory/55">
            Guests
          </span>
          <span className="mt-0.5 text-sm font-medium">
            {s.guests} guest{s.guests === 1 ? "" : "s"}
          </span>
        </div>
        <button
          type="button"
          onClick={s.go}
          className="rounded-lg bg-brass px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest-950 transition-colors hover:bg-brass-400"
        >
          Check availability
        </button>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-2 px-1">
        <Stepper label="Adults" value={s.adults} setValue={s.setAdults} min={1} tone="onDark" />
        <Stepper label="Children" value={s.children} setValue={s.setChildren} min={0} tone="onDark" />
        <p className="ml-auto text-[0.72rem] text-ivory/45">
          Breakfast included when you book direct.
        </p>
      </div>
      {s.calOpen && <Calendar range={s.range} setRange={s.setRange} setCalOpen={s.setCalOpen} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* boarding — a boarding-pass styled ticket (NH-8)                             */
/* -------------------------------------------------------------------------- */
function Boarding(s: Shared) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-[1fr_auto] overflow-hidden rounded-xl bg-ivory-soft text-ink shadow-panel">
        {/* Ticket body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="text-[0.55rem] uppercase tracking-[0.28em] text-brass-600">
              Reservation
            </span>
            <span className="text-[0.55rem] uppercase tracking-[0.22em] text-ink-muted">
              Bellamonde · NH-8
            </span>
          </div>
          <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <button
              type="button"
              onClick={() => s.setCalOpen((v) => !v)}
              className="text-left"
            >
              <span className="text-[0.55rem] uppercase tracking-[0.2em] text-ink-muted">
                Arrival
              </span>
              <span
                className="mt-0.5 block font-display text-xl leading-tight text-forest-900"
                suppressHydrationWarning
              >
                {s.fmt(s.range?.from)}
              </span>
            </button>
            <ArrowRight className="size-4 text-brass-600" />
            <button
              type="button"
              onClick={() => s.setCalOpen((v) => !v)}
              className="text-left"
            >
              <span className="text-[0.55rem] uppercase tracking-[0.2em] text-ink-muted">
                Departure
              </span>
              <span
                className="mt-0.5 block font-display text-xl leading-tight text-forest-900"
                suppressHydrationWarning
              >
                {s.fmt(s.range?.to)}
              </span>
            </button>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-dashed border-ink/15 pt-4">
            <Stepper label="Adults" value={s.adults} setValue={s.setAdults} min={1} />
            <Stepper label="Children" value={s.children} setValue={s.setChildren} min={0} />
          </div>
        </div>
        {/* Perforated stub */}
        <button
          type="button"
          onClick={s.go}
          className="relative flex flex-col items-center justify-center gap-2 border-l-2 border-dashed border-ink/20 bg-brass px-5 text-forest-950 transition-colors hover:bg-brass-400"
        >
          <span className="[writing-mode:vertical-rl] rotate-180 text-[0.62rem] font-semibold uppercase tracking-[0.28em]">
            Check availability
          </span>
          <ArrowRight className="size-4" />
        </button>
      </div>
      {s.calOpen && <Calendar range={s.range} setRange={s.setRange} setCalOpen={s.setCalOpen} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* editorial — a light, bordered ivory card (Cinderella Farms)                 */
/* -------------------------------------------------------------------------- */
function Editorial(s: Shared) {
  return (
    <div className="rounded-lg border border-ink/12 bg-ivory-soft p-5 text-ink shadow-soft sm:p-6">
      <button
        type="button"
        onClick={() => s.setCalOpen((v) => !v)}
        className="flex w-full flex-col items-start rounded-sm border border-ink/12 bg-white/70 px-4 py-3 text-left transition-colors hover:border-brass"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ink-muted">
          Your date
        </span>
        <span className="mt-0.5 text-sm font-medium" suppressHydrationWarning>
          {s.fmt(s.range?.from)} <span className="text-ink-muted">—</span>{" "}
          {s.fmt(s.range?.to)}
        </span>
      </button>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <Stepper label="Adults" value={s.adults} setValue={s.setAdults} min={1} />
        <Stepper label="Children" value={s.children} setValue={s.setChildren} min={0} />
      </div>
      <button
        type="button"
        onClick={s.go}
        className="mt-4 w-full rounded-sm bg-forest-900 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-800"
      >
        Check availability
      </button>
      {s.calOpen && <Calendar range={s.range} setRange={s.setRange} setCalOpen={s.setCalOpen} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* waitlist — minimal "register your dates" panel (Bellanta)                   */
/* -------------------------------------------------------------------------- */
function Waitlist(s: Shared) {
  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-ivory/15 bg-forest-950/50 p-5 text-ivory backdrop-blur-sm">
      <button
        type="button"
        onClick={() => s.setCalOpen((v) => !v)}
        className="flex w-full flex-col items-start rounded-lg border border-ivory/15 bg-ivory/5 px-4 py-3 text-left transition-colors hover:border-brass-300/60"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ivory/55">
          Dates you have in mind
        </span>
        <span className="mt-0.5 text-sm font-medium" suppressHydrationWarning>
          {s.fmt(s.range?.from)} <span className="text-ivory/40">—</span>{" "}
          {s.fmt(s.range?.to)}
        </span>
      </button>
      <button
        type="button"
        onClick={s.go}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-brass/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-brass-300 transition-colors hover:bg-brass hover:text-forest-950"
      >
        Register your dates <ArrowRight className="size-4" />
      </button>
      <p className="mt-3 text-center text-[0.72rem] text-ivory/45">
        We&apos;ll reach out the moment doors open.
      </p>
      {s.calOpen && <Calendar range={s.range} setRange={s.setRange} setCalOpen={s.setCalOpen} />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* table — rounded "reserve a table" pill bar (Oodles)                         */
/* -------------------------------------------------------------------------- */
function TableBar(s: Shared) {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-2 rounded-2xl bg-ivory-soft/95 p-2 text-ink shadow-panel sm:flex-row sm:items-center sm:rounded-full sm:pl-6 sm:pr-2">
        <button
          type="button"
          onClick={() => s.setCalOpen((v) => !v)}
          className="flex flex-1 items-center justify-between gap-3 rounded-full px-4 py-2.5 text-left transition-colors hover:bg-ink/[0.04] sm:px-0"
        >
          <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ink-muted">
            When
          </span>
          <span className="text-sm font-medium" suppressHydrationWarning>
            {s.fmt(s.range?.from)}
          </span>
        </button>
        <span className="hidden h-8 w-px bg-ink/10 sm:block" />
        <div className="flex items-center justify-between gap-3 rounded-full px-4 py-2 sm:px-2">
          <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ink-muted">
            Party
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Fewer guests"
              onClick={() => s.setAdults(Math.max(1, s.adults - 1))}
              disabled={s.adults <= 1}
              className="grid size-6 place-items-center rounded-full border border-ink/20 transition-colors hover:border-brass disabled:opacity-30"
            >
              <Minus className="size-3" />
            </button>
            <span className="w-5 text-center text-sm tabular-nums">
              {s.guests}
            </span>
            <button
              type="button"
              aria-label="More guests"
              onClick={() => s.setAdults(s.adults + 1)}
              className="grid size-6 place-items-center rounded-full border border-ink/20 transition-colors hover:border-brass"
            >
              <Plus className="size-3" />
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={s.go}
          className="rounded-full bg-forest-900 px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-800"
        >
          Reserve a table
        </button>
      </div>
      {s.calOpen && <Calendar range={s.range} setRange={s.setRange} setCalOpen={s.setCalOpen} />}
    </div>
  );
}
