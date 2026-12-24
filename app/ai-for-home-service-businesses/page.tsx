import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/schema";
import { notFound } from "next/navigation";
import IndustryPage from "@/components/IndustryPage";
import { industryBySlug } from "@/lib/industries";

const page = industryBySlug("ai-for-home-service-businesses");

export const metadata: Metadata = page
  ? {
      title: page.metaTitle,
      description: page.metaDescription,
      alternates: { canonical: "/ai-for-home-service-businesses" },
      openGraph: { images: [OG_IMAGE], title: page.metaTitle, description: page.metaDescription, url: "/ai-for-home-service-businesses", siteName: "Ward Consulting", locale: "en_US", type: "website" },
    }
  : {};

export default function Page() {
  if (!page) notFound();
  return <IndustryPage page={page} />;
}
