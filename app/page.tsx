import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Services from "@/components/Services";
import Package from "@/components/Package";
import Examples from "@/components/Examples";
import HowWeWork from "@/components/HowWeWork";
import WhoWeHelp from "@/components/WhoWeHelp";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <Package />
        <Examples />
        <HowWeWork />
        <WhoWeHelp />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
