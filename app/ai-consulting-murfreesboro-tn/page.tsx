import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/schema";
import { notFound } from "next/navigation";
import LocalPageView from "@/components/LocalPageView";
import { localPageBySlug } from "@/lib/localPages";

const page = localPageBySlug("ai-consulting-murfreesboro-tn");

export const metadata: Metadata = page
  ? {
      title: page.metaTitle,
      description: page.metaDescription,
      alternates: { canonical: "/ai-consulting-murfreesboro-tn" },
      openGraph: { images: [OG_IMAGE], title: page.metaTitle, description: page.metaDescription, url: "/ai-consulting-murfreesboro-tn", siteName: "Ward Consulting", locale: "en_US", type: "website" },
    }
  : {};

export default function Page() {
  if (!page) notFound();
  return <LocalPageView page={page} />;
}
