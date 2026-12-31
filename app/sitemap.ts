import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";

const SITE_URL = "https://wardconsultingco.com";
const updated = "2026-12-28";
const updated30 = "2026-12-30"; // home, AI Tools, Our Work, local pages: copy or metadata changed

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: updated30, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/services`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-tools`, lastModified: updated30, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/our-work`, lastModified: updated30, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/ai-opportunity-finder`, lastModified: updated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/ai-for-home-service-businesses`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-for-professional-offices`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-for-quickbooks`, lastModified: updated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-consulting-murfreesboro-tn`, lastModified: updated30, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/ai-consulting-nashville-tn`, lastModified: updated30, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/chatgpt-claude-training`, lastModified: updated30, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/guides`, lastModified: updated, changeFrequency: "monthly", priority: 0.6 },
    ...guides.map((g) => ({ url: `${SITE_URL}/guides/${g.slug}`, lastModified: g.updated, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${SITE_URL}/privacy`, lastModified: updated, changeFrequency: "yearly", priority: 0.3 },
  ];
}
