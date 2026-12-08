import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const SITE_URL = "https://wardconsultingco.com";
const DESCRIPTION =
  "Practical AI consulting for small businesses in Murfreesboro, Smyrna and Nashville, TN — and remotely. ChatGPT and Claude setup, AI plugins and integrations, training, automation and websites.";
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
    card: "summary",
    title: "Ward Consulting | AI Consulting & Implementation for Small Businesses",
    description: SOCIAL_DESCRIPTION,
  },
};

const services = [
  {
    name: "AI Consulting & Implementation",
    description:
      "AI opportunity assessments, AI strategy, tool selection and setup, ChatGPT and AI platform training, and practical AI workflows for small businesses.",
  },
  {
    name: "AI Tools, Plugins & Integrations",
    description:
      "Help choosing and setting up AI platforms such as ChatGPT and Claude, configuring plugins and connectors, connecting existing business software through supported integrations, and training staff.",
  },
  {
    name: "Business Process Automation",
    description: "Automation of repetitive admin, spreadsheets, reporting, notifications and data moving between business systems.",
  },
  {
    name: "Customer & Sales Automation",
    description: "Lead capture and tracking, customer acknowledgments, follow-up systems, appointment workflows and review requests.",
  },
  {
    name: "Websites & Digital Solutions",
    description: "Website design and development, landing pages, lead forms, integrations and custom digital tools.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Ward Consulting",
  legalName: "Ward Consulting LLC",
  url: SITE_URL,
  description: SOCIAL_DESCRIPTION,
  telephone: "+1-615-663-9319",
  email: "wardconsulting99@gmail.com",
  image: `${SITE_URL}/chase.jpg`,
  founder: { "@type": "Person", name: "Chase Ward" },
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-paper text-slate-800 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
