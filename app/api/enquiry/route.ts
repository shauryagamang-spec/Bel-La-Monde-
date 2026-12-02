import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry";

/**
 * Enquiry handler. Validates, screens obvious bots, and forwards to the
 * configurable webhook (ENQUIRY_WEBHOOK_URL — server-only, e.g. Make.com).
 * No data is stored here. In dev without a webhook, it logs and returns ok.
 *
 * Hardening (PMS-integration posture):
 *  - per-IP rate limit (sliding window, in-memory) so bots can't hammer the
 *    webhook; honest "429 slow down" once tripped.
 *  - body-size cap BEFORE parsing (schema also length-caps every field).
 *  - 5s timeout on the webhook forward so a hung PMS/webhook can't pin requests.
 */

const MAX_BODY_BYTES = 16 * 1024; // an enquiry is ~1 KB; 16 KB is generous
const WINDOW_MS = 10 * 60 * 1000; // 10 min
const MAX_PER_WINDOW = 8; // enquiries per IP per window

// In-memory limiter: right-sized for a single `next start` process. If this is
// ever deployed serverless/multi-instance, swap for a shared store (Redis).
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
  // Opportunistic cleanup so the map can't grow unbounded.
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

function clientIp(request: Request): string {
  // Behind a proxy/CDN the first x-forwarded-for hop is the client.
  const fwd = request.headers.get("x-forwarded-for");
  return fwd ? fwd.split(",")[0].trim() : "unknown";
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

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }
  const data = parsed.data;

  // Anti-spam — silently accept (don't tip off bots), but drop.
  const tooFast = data._t ? Date.now() - data._t < 2500 : false;
  if ((data.company_website && data.company_website.length > 0) || tooFast) {
    return NextResponse.json({ ok: true });
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  const payload = {
    ...data,
    company_website: undefined,
    _t: undefined,
    source: "website",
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
    console.info("[enquiry] no ENQUIRY_WEBHOOK_URL set — payload:", payload);
  }

  return NextResponse.json({ ok: true });
}
