import type { NextConfig } from "next";

/**
 * Security headers (PMS-integration posture).
 *
 * The CSP allowlists exactly what the site loads today: self-hosted assets +
 * fonts, Pexels placeholder imagery, and the consent-gated GA / Meta Pixel tags.
 * `'unsafe-inline'` stays because Next's hydration scripts, the JSON-LD block and
 * framer-motion's style attributes are inline (nonce-based CSP would force every
 * page dynamic and lose static prerendering). `'unsafe-eval'` is dev-only.
 *
 * PMS extension points (no code change needed when integrating):
 *  - NEXT_PUBLIC_BOOKING_ENGINE_URL — its origin is auto-added to connect-src,
 *    frame-src and form-action so the engine can be called, embedded or POSTed to.
 *  - PMS_EMBED_ORIGIN — set to the PMS origin if the PMS must iframe THIS site
 *    (adds it to frame-ancestors; otherwise only same-origin may embed).
 */
function bookingOrigin(): string | null {
  try {
    const raw = process.env.NEXT_PUBLIC_BOOKING_ENGINE_URL;
    if (!raw) return null;
    const u = new URL(raw);
    return u.protocol === "https:" ? u.origin : null;
  } catch {
    return null;
  }
}

function csp(): string {
  const dev = process.env.NODE_ENV === "development";
  const pms = bookingOrigin();
  const embed = process.env.PMS_EMBED_ORIGIN;

  const directives = [
    `default-src 'self'`,
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://connect.facebook.net`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: https://images.pexels.com https://www.googletagmanager.com https://*.google-analytics.com https://www.facebook.com`,
    `media-src 'self'`,
    `font-src 'self' data:`,
    `connect-src 'self' https://*.google-analytics.com https://*.googletagmanager.com https://www.facebook.com${pms ? ` ${pms}` : ""}`,
    // google.com: the click-to-load "How to reach us" map embed (ReachUs).
    `frame-src 'self' https://www.google.com${pms ? ` ${pms}` : ""}`,
    `frame-ancestors 'self'${embed ? ` ${embed}` : ""}`,
    `form-action 'self'${pms ? ` ${pms}` : ""}`,
    `base-uri 'self'`,
    `object-src 'none'`,
  ];
  // Only when actually deployed behind https (ASSUME_HTTPS=1). Safari applies
  // upgrade-insecure-requests even on http://localhost (unlike Chromium), which
  // rewrites every asset to https:// and strips all CSS/JS from local preview.
  if (!dev && process.env.ASSUME_HTTPS === "1")
    directives.push("upgrade-insecure-requests");
  return directives.join("; ");
}

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp() },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Legacy belt for frame-ancestors on old browsers. Omitted when the PMS is
  // allowed to embed the site (X-Frame-Options has no allowlist syntax).
  ...(process.env.PMS_EMBED_ORIGIN
    ? []
    : [{ key: "X-Frame-Options", value: "SAMEORIGIN" }]),
  // HSTS — only meaningful (and only sent) when deployed behind https.
  ...(process.env.ASSUME_HTTPS === "1"
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Pexels CDN — free-licence stock used as clearly-labelled placeholders
    // (see CONTENT-TODO.md).
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        // Videos/posters are large and immutable-in-practice; let the browser
        // keep them for a day and serve stale while revalidating.
        source: "/media/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
