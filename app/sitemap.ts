import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { categories } from "@/data/categories";
import { authors } from "@/data/authors";
import { dynamicGuideSlugs, dynamicGuideLoaders } from "@/data/dynamic-guides-registry";

// Static export: this runs at build time and writes a plain sitemap.xml.
export const dynamic = "force-static";

const STATIC_PATHS: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1.0, changeFrequency: "daily" },
  { path: "/guide", priority: 0.9, changeFrequency: "daily" },
  { path: "/categories", priority: 0.8, changeFrequency: "weekly" },
  { path: "/how-we-review", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about-us", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.4, changeFrequency: "yearly" },
  { path: "/affiliate-disclosure", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-of-use", priority: 0.3, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const guideEntries = await Promise.all(
    dynamicGuideSlugs.map(async (slug) => {
      let lastModified = now;
      try {
        const mod = (await dynamicGuideLoaders[slug]()) as { lastUpdated?: string };
        if (mod.lastUpdated) lastModified = new Date(mod.lastUpdated);
      } catch {
        // A guide that fails to load must not break the sitemap build.
      }
      return {
        url: `${SITE_URL}/guide/${slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      };
    })
  );

  return [
    ...STATIC_PATHS.map((p) => ({
      url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...categories.flatMap((c) => [
      { url: `${SITE_URL}/categories/${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 },
      { url: `${SITE_URL}/guide/${c.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    ]),
    ...authors.map((a) => ({
      url: `${SITE_URL}/author/${a.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...guideEntries,
  ];
}
