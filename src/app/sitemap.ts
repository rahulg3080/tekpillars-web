import type { MetadataRoute } from "next";
import { B2B_SOLUTIONS, B2C_PRODUCTS, CASE_STUDIES, SITE_CONFIG } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/solutions`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/products`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/case-studies`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const solutionRoutes: MetadataRoute.Sitemap = B2B_SOLUTIONS.map((item) => ({
    url: `${baseUrl}/solutions/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const productRoutes: MetadataRoute.Sitemap = B2C_PRODUCTS.map((item) => ({
    url: `${baseUrl}/products/${item.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((item) => ({
    url: `${baseUrl}/case-studies/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...solutionRoutes, ...productRoutes, ...caseStudyRoutes];
}
