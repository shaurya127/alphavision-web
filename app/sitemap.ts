import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { liveCategories } from "@/content/categories";
import { legalDocs } from "@/content/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-09");
  const core = ["", "/how-it-works", "/sell", "/host", "/support", "/delete-account", "/about", "/press"].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));
  const legal = legalDocs.flatMap((d) => [
    { url: `${site.url}/${d.slug}`, lastModified: new Date(d.latest.updated), changeFrequency: "monthly" as const, priority: 0.5 },
    ...d.versions.map((v) => ({ url: `${site.url}/${d.slug}/${v.version}`, lastModified: new Date(v.updated), changeFrequency: "yearly" as const, priority: 0.2 })),
  ]);
  const cats = liveCategories.map((c) => ({ url: `${site.url}/categories/${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 }));
  return [...core, ...legal, ...cats];
}
