import Image from "next/image";
import Reveal from "@/components/Reveal";

const background = [
  "B2B software sales",
  "Process improvement",
  "Financial operations",
  "Technology implementation",
  "AI-assisted software development",
  "Practical automation",
];

const whoWeHelp = [
  "Small and owner-operated businesses, usually 1–50 people",
  "Local service businesses and trades",
  "Professional services firms and offices",
  "Other businesses without a technology team",
];

const where = [
  "Murfreesboro, Smyrna and Nashville",
  "Across Middle Tennessee, in person",
  "Businesses anywhere, remotely",
];

export default function About() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-paper" id="about">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Photo */}
        <Reveal className="md:col-span-5 lg:col-span-4">
          <div className="relative w-full max-w-xs mx-auto md:mx-0 aspect-square rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            <Image
              src="/chase.jpg"
              alt="Chase Ward, founder of Ward Consulting"
              fill
              sizes="(min-width: 768px) 320px, 80vw"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-sm text-slate-500 text-center md:text-left">
            Chase Ward · Founder
            <br />
            Middle Tennessee · Remote clients welcome
          </p>
        </Reveal>

        {/* Copy */}
        <div className="md:col-span-7 lg:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">About</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-ink mb-6">
            Founder-led. Business first.
          </h2>
          <div className="space-y-4 text-lg text-slate-600 leading-relaxed max-w-2xl">
            <p>
              I&apos;m Chase Ward. Ward Consulting is a one-person practice: the person you talk to on the first call is the person who does the work.
            </p>
            <p>
              My background is in B2B software sales, process improvement, financial operations and technology implementation, helping businesses see where their workflows break down and putting the right technology in place. For more than three years I&apos;ve also built software and automation with AI, including the lead system that runs this website. Technology only helps when it fits the way a business actually runs, so that&apos;s where I start.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Background">
            {background.map((item) => (
              <li key={item} className="text-sm text-slate-700 bg-white border border-slate-200 rounded-full px-3.5 py-1.5">
                {item}
              </li>
            ))}
          </ul>

          {/* Who we help */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-slate-200 pt-8">
            <div>
              <h3 className="text-sm font-semibold text-ink mb-3">Who we help</h3>
              <ul className="space-y-2">
                {whoWeHelp.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-700">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-ink mb-3">Where</h3>
              <ul className="space-y-2">
                {where.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-700">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
