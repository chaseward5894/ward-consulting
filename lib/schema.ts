// Shared structured-data (JSON-LD) helpers. Invisible on the page; read by Google, Bing and AI search tools.

export const SITE_URL = "https://wardconsultingco.com";

// Our official listings, used for Organization sameAs and in /llms.txt
export const PROFILE_LINKS = {
  googleBusinessProfile: "https://maps.google.com/?cid=16351099217121762873",
  yelp: "https://www.yelp.com/biz/ward-consulting-murfreesboro",
  facebook: "https://www.facebook.com/wardconsultingtn",
};
export const ORG_ID = `${SITE_URL}/#organization`;

/** Link-preview image (app/opengraph-image.png). Pages that set their own openGraph must list it again. */
export const OG_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Ward Consulting: Make AI work for your business." };

/** Home > ... > current page. Pass the crumbs after Home, last one is the current page. */
export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

/** Serialize for a <script type="application/ld+json">, escaping "<" so text can't close the tag. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
