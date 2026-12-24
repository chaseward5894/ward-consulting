import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/schema";
import { notFound } from "next/navigation";
import LocalPageView from "@/components/LocalPageView";
import { localPageBySlug } from "@/lib/localPages";

const page = localPageBySlug("chatgpt-claude-training");

export const metadata: Metadata = page
  ? {
      title: page.metaTitle,
      description: page.metaDescription,
      alternates: { canonical: "/chatgpt-claude-training" },
      openGraph: { images: [OG_IMAGE], title: page.metaTitle, description: page.metaDescription, url: "/chatgpt-claude-training", siteName: "Ward Consulting", locale: "en_US", type: "website" },
    }
  : {};

export default function Page() {
  if (!page) notFound();
  return <LocalPageView page={page} />;
}
