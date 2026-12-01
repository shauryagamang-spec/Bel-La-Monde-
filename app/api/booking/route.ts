import { NextResponse } from "next/server";
import { bookingEventSchema, priceStay } from "@/lib/bookingFlow";
import { properties } from "@/content/properties";

/**
 * Booking-flow handler (/book/[property] → CRM).
 *
 * Two events, same hardening posture as /api/enquiry (rate limit, body cap,
 * webhook timeout):
 *  - "guest_details"  — fired when the guest submits their details. Creates the
 *    booking reference and forwards a lead to the CRM immediately, so the CRM
 *    sees the guest even if payment is abandoned.
 *  - "booking_request" — fired when a payment method is chosen; forwards the
 *    full request under the same reference.
 *
 * The stay is RE-PRICED here from the catalog — client totals are never
 * forwarded. No card data ever touches this route (the card option in the UI is
 * a disabled gateway SLOT). Webhook: BOOKING_WEBHOOK_URL, falling back to
 * ENQUIRY_WEBHOOK_URL; without either (dev) it logs and returns ok.
 */

const MAX_BODY_BYTES = 24 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 12;

const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  return fwd ? fwd.split(",")[0].trim() : "unknown";
}

function makeRef(propertySlug: string): string {
  const prop = propertySlug.replace(/[^a-z0-9]/gi, "").slice(0, 3).toUpperCase();
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, "0");
  return `BM-${prop}-${t}${r}`;
}

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const parsed = bookingEventSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }
  const data = parsed.data;

  // The property and stay must exist in our own catalog.
  if (!properties.some((p) => p.slug === data.stay.propertySlug)) {
    return NextResponse.json({ ok: false, error: "unknown_property" }, { status: 422 });
  }
  const pricing = priceStay(data.stay);
  if (!pricing) {
    return NextResponse.json({ ok: false, error: "unknown_stay" }, { status: 422 });
  }
  if (data.stay.adults + data.stay.children < 1) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }

  // Anti-spam (guest_details carries the honeypot/time-trap) — accept silently.
  const g = data.guest;
  const tooFast = g._t ? Date.now() - g._t < 2500 : false;
  if ((g.company_website && g.company_website.length > 0) || tooFast) {
    return NextResponse.json({ ok: true, ref: makeRef(data.stay.propertySlug) });
  }

  const ref = data.event === "guest_details" ? makeRef(data.stay.propertySlug) : data.ref;

  const webhook =
    process.env.BOOKING_WEBHOOK_URL || process.env.ENQUIRY_WEBHOOK_URL;
  const payload = {
    type: data.event,
    ref,
    property: data.stay.propertySlug,
    stay: {
      ...data.stay,
      // Server-side pricing only — client totals are never forwarded.
      pricing,
      // The UI soft-warns on over-capacity (multi-room parties are legitimate);
      // surface it to ops instead of letting it pass silently.
      exceedsRoomCapacity: data.stay.adults + data.stay.children > pricing.maxGuests,
    },
    guest: { ...g, company_website: undefined, _t: undefined },
    ...(data.event === "booking_request" ? { payment: data.payment } : {}),
    source: "website_booking_flow",
    receivedAt: new Date().toISOString(),
  };

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(5000),
      });
      if (!res.ok) throw new Error(`webhook ${res.status}`);
    } catch {
      return NextResponse.json({ ok: false, error: "forward_failed" }, { status: 502 });
    }
  } else {
    // eslint-disable-next-line no-console
    console.info("[booking] no BOOKING_WEBHOOK_URL set — payload:", payload);
  }

  return NextResponse.json({ ok: true, ref });
}
