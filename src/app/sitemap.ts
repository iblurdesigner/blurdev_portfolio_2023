import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/profile";

const lastModified = new Date("2026-12-22");

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    es: siteUrl,
    en: `${siteUrl}/en`,
  };

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${siteUrl}/en`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
