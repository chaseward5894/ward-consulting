import type { Metadata } from "next";
import { OG_IMAGE, breadcrumbJsonLd, jsonLdString } from "@/lib/schema";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import FAQ from "@/components/FAQ";
import CtaBand from "@/components/CtaBand";
import { allServices } from "@/lib/services";
import { servicesFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Services: AI Consulting, Automation & Websites | Ward Consulting",
  description:
    "AI consulting and implementation, AI phone receptionist setup, business process automation, customer and sales automation, and websites for small businesses in Middle Tennessee and remotely.",
  alternates: { canonical: "/services" },
  openGraph: { images: [OG_IMAGE],
    title: "Services | Ward Consulting",
    description: "AI consulting and implementation, AI phone receptionists, plus the automation, customer systems and websites to support them.",
    url: "/services",
    siteName: "Ward Consulting",
    locale: "en_US",
    type: "website",
  },
};

const related: Record<string, { label: string; href: string }[]> = {
  "ai-consulting": [
    { label: "AI tools, plugins & integrations", href: "/ai-tools" },
    { label: "Watch: AI consulting & integrations", href: "/our-work#ai-integrations" },
  ],
  "ai-receptionist": [{ label: "Ask About AI Phone Receptionist Setup", href: "/?service=ai-receptionist#contact" }],
  "process-automation": [{ label: "See example scenarios", href: "/our-work#scenarios" }],
  "customer-automation": [{ label: "Watch: the lead capture system", href: "/our-work#lead-capture" }],
  websites: [{ label: "Watch: websites & digital solutions", href: "/our-work#websites" }],
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd([{ name: "Services", path: "/services" }])) }} />
        <PageIntro
          eyebrow="Services"
          title="Practical AI, and the systems that make it useful"
          intro="AI consulting and implementation is our primary service. AI phone receptionists, automation, customer systems and websites round it out, so you can solve the whole problem with one partner."
        >
          <nav aria-label="Services on this page" className="mt-8 flex flex-wrap gap-2">
            {allServices.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="text-sm font-medium text-slate-700 bg-surface border border-slate-200 hover:border-slate-400 rounded-full px-4 py-2 transition-colors"
              >
                {service.name}
              </a>
            ))}
          </nav>
        </PageIntro>

        {allServices.map((service, index) => {
          const flagship = index === 0;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200 ${index % 2 === 0 ? "bg-surface" : "bg-paper"}`}
            >
              <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-4">
                  {flagship && (
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">Primary service</p>
                  )}
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-4">{service.name}</h2>
                  <p className="text-slate-600 leading-relaxed mb-6">{service.intro}</p>
                  <ul className="space-y-1">
                    {related[service.id]?.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="inline-block py-1 text-sm font-semibold text-accent hover:text-ink">
                          {link.label} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
                  {service.details.map((item) => (
                    <li
                      key={item.title}
                      className={`rounded-2xl border p-6 ${flagship ? "border-slate-200 bg-paper" : "border-slate-200 bg-surface"}`}
                    >
                      <h3 className="text-base font-semibold text-ink mb-1.5">{item.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })}

        <FAQ
          faqs={servicesFaqs}
          id="services-faq"
          title="Questions about projects"
          background="bg-paper border-t border-slate-200"
        />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
