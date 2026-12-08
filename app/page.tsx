import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Services from "@/components/Services";
import AITools from "@/components/AITools";
import Examples from "@/components/Examples";
import HowWeWork from "@/components/HowWeWork";
import WhoWeHelp from "@/components/WhoWeHelp";
import About from "@/components/About";
import CustomApproach from "@/components/CustomApproach";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Order follows the buyer's questions: what is this, is it for me, what do you do,
// can you actually do it, how does it work, who are you, what will it cost.
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Services />
        <AITools />
        <Examples />
        <HowWeWork />
        <WhoWeHelp />
        <About />
        <CustomApproach />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
