import type { Metadata } from "next";
import { groupBrand, properties } from "@/content/properties";

/**
 * Shared SEO metadata for group property pages: absolute title, an honest
 * description built from what we know (tagline + location), a canonical URL,
 * and matching OpenGraph/Twitter fields so shares don't inherit the
 * Riverside-flavoured layout defaults.
 */
export function propertyMetadata(slug: string): Metadata {
  const p = properties.find((x) => x.slug === slug);
  if (!p) return {};
  const located =
    p.location && p.location !== "Coming soon" ? ` — ${p.location}` : "";
  const title = `${p.name}${located}`;
  const description = `${p.tagline} Part of ${groupBrand.name} ${groupBrand.descriptor}.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: p.href },
    openGraph: {
      title,
      description,
      url: p.href,
      type: "website",
      siteName: `${groupBrand.name} ${groupBrand.descriptor}`,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
