import type { MetadataRoute } from "next"
import { getProjectsWithDetails } from "@/content/projects"
import { site } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: site.siteUrl, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...getProjectsWithDetails().map((project) => ({
      url: `${site.siteUrl}/projetos/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]
}
