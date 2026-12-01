import { z } from "zod";
import { roomsFor } from "@/content/bookingCatalog";

/**
 * Shared contract for the internal booking flow (/book/[property]).
 * The client form validates with these schemas and the API re-validates the
 * exact same shapes — then RE-PRICES from the catalog server-side, so client
 * totals are display-only and never trusted.
 */

// [CONFIRM] Indian GST slab for the final rate card — placeholder estimate only,
// shown as "Taxes & fees (est.)" until the PMS supplies the real tax lines.
export const EST_TAX_RATE = 0.18;

export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const MAX_NIGHTS = 30;

export function parseIsoDate(s: string): Date | null {
  if (!ISO_DATE.test(s)) return null;
  const [y, m, day] = s.split("-").map(Number);
  const d = new Date(y, m - 1, day);
  // Reject calendar-impossible dates instead of letting them roll over
  // ("2026-02-31" must NOT silently become March 3rd).
  return d.getFullYear() === y && d.getMonth() === m - 1 && d.getDate() === day
    ? d
    : null;
}

/** Whole nights between two ISO dates; null when the range is invalid. */
export function nightsBetween(checkIn: string, checkOut: string): number | null {
  const a = parseIsoDate(checkIn);
  const b = parseIsoDate(checkOut);
  if (!a || !b) return null;
  const n = Math.round((b.getTime() - a.getTime()) / 86_400_000);
  return n >= 1 && n <= MAX_NIGHTS ? n : null;
}

export const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Server-side pricing from the catalog. Null when the selection doesn't
 *  exist, the range is invalid, or the stay starts in the past. */
export function priceStay(sel: {
  propertySlug: string;
  roomSlug: string;
  planId: string;
  checkIn: string;
  checkOut: string;
}): {
  nightly: number;
  nights: number;
  subtotal: number;
  taxesEst: number;
  totalEst: number;
  roomName: string;
  planName: string;
  maxGuests: number;
} | null {
  const room = roomsFor(sel.propertySlug).find((r) => r.slug === sel.roomSlug);
  const plan = room?.plans.find((p) => p.id === sel.planId);
  const nights = nightsBetween(sel.checkIn, sel.checkOut);
  if (!room || !plan || !nights) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkInDate = parseIsoDate(sel.checkIn);
  if (!checkInDate || checkInDate < today) return null;
  const subtotal = plan.rate * nights;
  const taxesEst = Math.round(subtotal * EST_TAX_RATE);
  return {
    nightly: plan.rate,
    nights,
    subtotal,
    taxesEst,
    totalEst: subtotal + taxesEst,
    roomName: room.name,
    planName: plan.name,
    maxGuests: room.maxGuests,
  };
}

/* ---------------------------------------------------------------------------
 * Schemas
 * ------------------------------------------------------------------------- */

export const staySelectionSchema = z.object({
  propertySlug: z.string().max(40),
  roomSlug: z.string().max(60),
  planId: z.string().max(60),
  checkIn: z.string().regex(ISO_DATE),
  checkOut: z.string().regex(ISO_DATE),
  adults: z.number().int().min(1).max(12),
  children: z.number().int().min(0).max(12),
});

export const guestDetailsSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(120),
  email: z.string().email("Enter a valid email address.").max(254),
  phone: z.string().min(7, "Enter a valid phone number.").max(24),
  city: z.string().max(120).optional(),
  requests: z.string().max(1000).optional(),
  // anti-spam (same pattern as the enquiry form)
  company_website: z.string().max(0).optional(),
  _t: z.number().optional(),
});

export const PAYMENT_METHODS = ["pay-at-resort", "upi-link"] as const;

export const bookingEventSchema = z.discriminatedUnion("event", [
  z.object({
    event: z.literal("guest_details"),
    stay: staySelectionSchema,
    guest: guestDetailsSchema,
  }),
  z.object({
    event: z.literal("booking_request"),
    ref: z.string().regex(/^BM-[A-Z0-9-]{4,24}$/),
    stay: staySelectionSchema,
    guest: guestDetailsSchema,
    payment: z.enum(PAYMENT_METHODS),
  }),
]);

export type StaySelection = z.infer<typeof staySelectionSchema>;
export type GuestDetails = z.infer<typeof guestDetailsSchema>;
export type BookingEvent = z.infer<typeof bookingEventSchema>;
