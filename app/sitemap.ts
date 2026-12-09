import type { MetadataRoute } from "next";

const SITE_URL = "https://wardconsultingco.com";
const updated = "2026-12-08";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/services`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-tools`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/our-work`, lastModified: updated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, lastModified: "2026-12-07", changeFrequency: "yearly", priority: 0.3 },
  ];
}
