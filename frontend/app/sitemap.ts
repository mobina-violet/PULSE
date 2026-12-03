
import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";


export default function robots(): MetadataRoute.Robots {

  if (!siteConfig.allowIndexing) {

    return {
      rules: {
        userAgent: "*",
        allow: "/",
      },
    };

  }

  return {

    rules: {
      userAgent: "*",
      allow: "/",
    },

    sitemap: `${siteConfig.url}/sitemap.xml`,

  };
}
