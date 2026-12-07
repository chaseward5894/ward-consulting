import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://wardconsultingco.com", lastModified: "2026-12-07", changeFrequency: "monthly", priority: 1 },
    { url: "https://wardconsultingco.com/privacy", lastModified: "2026-12-07", changeFrequency: "yearly", priority: 0.3 },
  ];
}
