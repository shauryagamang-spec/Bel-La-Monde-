import type { MetadataRoute } from "next";
import { rooms } from "@/content/rooms";
import { experiences } from "@/content/experiences";
import { properties } from "@/content/properties";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  // Group home + the property pages (Riverside lives at /riverside now) and
  // each group property's weddings page. /book/* is transactional and
  // noindexed — deliberately not listed.
  const groupPaths = [
    "",
    "/occasions",
    ...properties.map((p) => p.href),
    ...properties
      .filter((p) => p.slug !== "riverside")
      .map((p) => `${p.href}/weddings`),
  ];

  // Riverside's own routes.
  const riversidePaths = [
    "/stays",
    "/experiences",
    "/weddings",
    "/corporate",
    "/offers",
    "/gallery",
    "/contact",
  ];
  const roomPaths = rooms.map((r) => `/stays/${r.slug}`);
  const expPaths = experiences.map((e) => `/experiences/${e.slug}`);

  const priority = (path: string) =>
    path === "" ? 1 : path === "/riverside" ? 0.9 : path.split("/").length === 2 ? 0.8 : 0.6;

  return [...groupPaths, ...riversidePaths, ...roomPaths, ...expPaths].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: priority(path),
    }),
  );
}
