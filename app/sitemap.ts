import type { MetadataRoute } from "next";
import { journalEntries } from "@/lib/journal";
import { projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

function sitemapDate(value?: string) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Absolute sitemap URLs require the real canonical origin. The confirmed
  // production domain is the default; NEXT_PUBLIC_SITE_URL can override it.
  if (!SITE_URL) return [];

  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      ...(sitemapDate(project.updatedAt)
        ? { lastModified: sitemapDate(project.updatedAt) }
        : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/journal`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...journalEntries
      .filter((article) => article.status === "published")
      .map((article) => ({
        url: `${SITE_URL}/journal/${article.slug}`,
        ...(sitemapDate(article.updatedAt)
          ? { lastModified: sitemapDate(article.updatedAt) }
          : {}),
        changeFrequency: "yearly" as const,
        priority: 0.6,
      })),
  ];
}
