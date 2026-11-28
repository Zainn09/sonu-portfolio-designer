import type { MetadataRoute } from "next";
import { journalEntries } from "@/lib/journal";
import { projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Avoid publishing a fabricated production domain. Set NEXT_PUBLIC_SITE_URL
  // to enable canonical, absolute sitemap entries before deployment.
  if (!SITE_URL) return [];

  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/journal`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...journalEntries
      .filter((article) => article.status === "published")
      .map((article) => ({
        url: `${SITE_URL}/journal/${article.slug}`,
        lastModified: article.updatedAt
          ? new Date(article.updatedAt)
          : lastModified,
        changeFrequency: "yearly" as const,
        priority: 0.6,
      })),
  ];
}
