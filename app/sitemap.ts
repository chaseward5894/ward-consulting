import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";

const SITE_URL = "https://wardconsultingco.com";
const updated = "2026-12-14";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: updated, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/services`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-tools`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/our-work`, lastModified: updated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/ai-opportunity-finder`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/ai-for-home-service-businesses`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-for-professional-offices`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-for-quickbooks`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-consulting-murfreesboro-tn`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-consulting-nashville-tn`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/chatgpt-claude-training`, lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/guides`, lastModified: "2026-12-24", changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({ url: `${SITE_URL}/guides/${g.slug}`, lastModified: g.updated, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${SITE_URL}/privacy`, lastModified: "2026-12-07", changeFrequency: "yearly", priority: 0.3 },
  ];
}
