import type { MetadataRoute } from "next";
import { SITE_CONFIG, isStagingEnvironment } from "@/data/catalog";

export default function robots(): MetadataRoute.Robots {
  if (isStagingEnvironment) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: `${SITE_CONFIG.primaryDomain}/sitemap.xml`,
    host: SITE_CONFIG.primaryDomain,
  };
}
