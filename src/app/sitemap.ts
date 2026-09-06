import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nandarangla.com";
  
  return [
    {
      url: baseUrl,
      lastModified: "2026-09-06",
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
