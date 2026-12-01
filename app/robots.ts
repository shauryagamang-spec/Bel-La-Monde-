import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const base = site.url.replace(/\/$/, "");
  return {
    // /book is transactional (also noindexed page-side); /api is machinery.
    rules: { userAgent: "*", allow: "/", disallow: ["/book/", "/api/"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
