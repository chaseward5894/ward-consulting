import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://wardconsultingco.com", changeFrequency: "monthly", priority: 1 },
    { url: "https://wardconsultingco.com/privacy", changeFrequency: "yearly", priority: 0.3 },
  ];
}
