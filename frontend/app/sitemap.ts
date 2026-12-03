import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.allowIndexing) {
    return [];
  }

  return [
    {
      url: siteConfig.url,
    },
    {
      url: `${siteConfig.url}/events`,
    },
    {
      url: `${siteConfig.url}/about`,
    },
  ];
}