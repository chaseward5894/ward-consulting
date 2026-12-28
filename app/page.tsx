import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ImplementationGap from "@/components/ImplementationGap";
import Services from "@/components/Services";
import Work from "@/components/Work";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { homeFaqs } from "@/lib/faqs";

// Eight sections. Detail lives on /services, /ai-tools and /our-work.
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <ImplementationGap />
        <Services />
        <Work />
        <HowItWorks />
        <About />
        <FAQ faqs={homeFaqs} background="bg-paper border-t border-slate-200" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
