import { credentials } from "@/lib/credentials";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { allServices } from "@/lib/services";
import { ORG_ID, jsonLdString } from "@/lib/schema";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const SITE_URL = "https://wardconsultingco.com";
const DESCRIPTION =
  "Practical AI consulting for small businesses in Murfreesboro, Nashville and Middle Tennessee: ChatGPT and Claude setup, integrations, training, automation.";
const SOCIAL_DESCRIPTION =
  "Ward Consulting helps small businesses choose, set up and connect AI tools like ChatGPT and Claude — plus the automation, customer systems and websites to support them. Middle Tennessee and remote.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Small Business AI Consulting in Murfreesboro & Nashville, TN | Ward Consulting",
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ward Consulting | AI Consulting & Implementation for Small Businesses",
    description: SOCIAL_DESCRIPTION,
    url: SITE_URL,
    siteName: "Ward Consulting",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ward Consulting | AI Consulting & Implementation for Small Businesses",
    description: SOCIAL_DESCRIPTION,
  },
  verification: { google: "MMzzpiVajGgthGc4a8-zq1JKXQQnhmmzDPweESFPM8A" },
};

const services = [
  ...allServices.map((service) => ({ name: service.name, description: service.schemaDescription })),
  {
    name: "AI Tools, Plugins & Integrations",
    description:
      "Help choosing and setting up AI platforms such as ChatGPT and Claude, configuring plugins and connectors, connecting existing business software through supported integrations, and training staff.",
  },
];

const organization = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "Ward Consulting",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.png`, width: 192, height: 192 },
  description: SOCIAL_DESCRIPTION,
  telephone: "+1-615-663-9319",
  // City-level only: a service-area business, no street address published.
  address: { "@type": "PostalAddress", addressLocality: "Murfreesboro", addressRegion: "TN", postalCode: "37130", addressCountry: "US" },
  email: "hello@wardconsultingco.com",
  sameAs: [
    "https://www.facebook.com/wardconsultingtn",
    "https://maps.google.com/?cid=16351099217121762873", // Google Business Profile
    "https://www.yelp.com/biz/ward-consulting-murfreesboro",
  ],
  image: `${SITE_URL}/chase.jpg`,
  founder: {
    "@type": "Person",
    name: "Chase Ward",
    // Course completion badges, each with its public verification page
    hasCredential: credentials.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.course,
      credentialCategory: "Course completion badge",
      dateCreated: c.issued,
      url: c.verifyUrl,
      recognizedBy: { "@type": "Organization", name: c.issuer },
    })),
  },
  areaServed: [
    { "@type": "City", name: "Murfreesboro, TN" },
    { "@type": "City", name: "Smyrna, TN" },
    { "@type": "City", name: "Nashville, TN" },
    { "@type": "AdministrativeArea", name: "Middle Tennessee" },
    { "@type": "Country", name: "United States" },
  ],
  knowsAbout: [
    "AI consulting",
    "AI implementation",
    "AI training",
    "AI plugin setup for small businesses",
    "ChatGPT business setup",
    "Claude business integrations",
    "AI software consulting",
    "QuickBooks AI integration assistance",
    "ChatGPT training",
    "AI workflow consulting",
    "AI phone receptionist setup",
    "AI answering service for small businesses",
    "AI call answering for contractors",
    "AI phone automation",
    "Business process automation",
    "Customer and sales automation",
    "Website development",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.name, description: service.description },
    })),
  },
};

// WebSite tells Google the site's name for search results; @graph links it to the business.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organization,
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Ward Consulting", url: SITE_URL, publisher: { "@id": ORG_ID }, inLanguage: "en-US" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-paper text-slate-800 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(structuredData) }}
        />
        {children}
        {/* Analytics and the Meta Pixel don't load at all for visitors whose browser
            sends the Global Privacy Control opt-out signal (see the privacy policy).
            With neither loaded, the contact form's conversion events are skipped too. */}
        {gaId && (
          <Script id="ga4-init" strategy="afterInteractive">{`
            if (!navigator.globalPrivacyControl) {
              window.dataLayer = window.dataLayer || [];
              window.gtag = function(){dataLayer.push(arguments);};
              gtag('js', new Date());
              gtag('config', '${gaId}');
              var gaScript = document.createElement('script');
              gaScript.async = true;
              gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=${gaId}';
              document.head.appendChild(gaScript);
            }
          `}</Script>
        )}
        {metaPixelId && (
          <Script id="meta-pixel-init" strategy="lazyOnload">{`
            if (!navigator.globalPrivacyControl) {
              !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
              n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
              (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
              fbq('init','${metaPixelId}');
              fbq('track','PageView');
            }
          `}</Script>
        )}
      </body>
    </html>
  );
}
