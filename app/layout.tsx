import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const SITE_URL = "https://wardconsultingco.com";
const DESCRIPTION =
  "Ward Consulting helps small businesses in Murfreesboro, Smyrna, Nashville and across Middle Tennessee — and businesses anywhere, remotely — use AI and automation to cut repetitive work, improve customer experience and run more efficiently.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ward Consulting | AI Consulting & Business Automation in Middle Tennessee",
  description: DESCRIPTION,
  keywords:
    "AI consulting, business automation, small business AI, workflow automation, AI training, ChatGPT training, lead response automation, Google review automation, small business websites, Murfreesboro, Smyrna, Nashville, Middle Tennessee",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ward Consulting | AI Consulting & Business Automation",
    description:
      "Smarter systems. Less busywork. Practical AI and automation for small businesses in Middle Tennessee and remotely.",
    url: SITE_URL,
    siteName: "Ward Consulting",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Ward Consulting | AI Consulting & Business Automation",
    description:
      "Smarter systems. Less busywork. Practical AI and automation for small businesses in Middle Tennessee and remotely.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Ward Consulting",
  legalName: "Ward Consulting LLC",
  url: SITE_URL,
  description: DESCRIPTION,
  telephone: "+1-615-663-9319",
  email: "wardconsulting99@gmail.com",
  image: `${SITE_URL}/chase.jpg`,
  founder: { "@type": "Person", name: "Chase Ward" },
  areaServed: [
    { "@type": "City", name: "Murfreesboro, TN" },
    { "@type": "City", name: "Smyrna, TN" },
    { "@type": "City", name: "Nashville, TN" },
    { "@type": "AdministrativeArea", name: "Middle Tennessee" },
  ],
  knowsAbout: [
    "AI consulting",
    "AI training",
    "Business process automation",
    "Customer and sales automation",
    "Website development",
  ],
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
