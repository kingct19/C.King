import type { MetadataRoute } from "next";

import { PROJECT_PAGES } from "@/config/project-pages";
import { SITE } from "@/config/site";
import { getEnabledComponents } from "@/config/components";
import { getEnabledStreamComponents } from "@/config/stream-components";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries: MetadataRoute.Sitemap = PROJECT_PAGES.map((project) => ({
    url: `${SITE.url}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const componentEntries: MetadataRoute.Sitemap = getEnabledComponents().map(
    (component) => ({
      url: `${SITE.url}/components/${component.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const streamEntries: MetadataRoute.Sitemap = getEnabledStreamComponents().map(
    (component) => ({
      url: `${SITE.url}/stream/${component.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE.url}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...projectEntries,
    {
      url: `${SITE.url}/components`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...componentEntries,
    {
      url: `${SITE.url}/stream`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...streamEntries,
    {
      url: `${SITE.url}/sponsor`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE.url}/resume`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
