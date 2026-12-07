import Reveal from "@/components/Reveal";

const background = [
  "B2B software sales",
  "Business process analysis",
  "Financial operations & workflow improvement",
  "Technology implementation",
  "AI-assisted software development",
  "Practical automation systems",
];

export default function About() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-paper" id="about">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Photo */}
        <Reveal className="md:col-span-5 lg:col-span-4">
          <div className="w-full max-w-xs mx-auto md:mx-0 aspect-square rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/chase.jpg" alt="Chase Ward, founder of Ward Consulting" className="w-full h-full object-cover" />
          </div>
          <p className="mt-4 text-sm text-slate-500 text-center md:text-left">
            Chase Ward · Founder
            <br />
            Based in Middle Tennessee
            <br />
            Working with clients anywhere, remotely
          </p>
        </Reveal>

        {/* Copy */}
        <div className="md:col-span-7 lg:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">About Ward Consulting</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-ink mb-6">
            A founder-led, business-first approach to AI.
          </h2>
          <div className="space-y-4 text-lg text-slate-600 leading-relaxed max-w-2xl">
            <p>
              I&apos;m Chase Ward. Ward Consulting is a one-person practice, which means the person you talk to on the first call is the same person who does the work.
            </p>
            <p>
              My background is in B2B software sales, business process analysis, financial operations and technology implementation — helping businesses understand where their workflows break down and putting the right technology in place. For more than three years, I&apos;ve also been building software and automation systems with AI, including the lead system that runs this website. Across all of it, the lesson has been the same: technology only helps when it fits the way a business actually runs.
            </p>
            <p>
              That&apos;s why I start with your business, not with a tool. I&apos;ll explain how AI could help in plain English, tell you honestly when something isn&apos;t worth it, and implement what makes sense — whether that&apos;s an AI strategy and training for your team, an automated workflow, a website, or some combination.
            </p>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <p className="text-sm font-semibold text-ink mb-3">Background</p>
            <ul className="flex flex-wrap gap-2">
              {background.map((item) => (
                <li key={item} className="text-sm text-slate-700 bg-white border border-slate-200 rounded-full px-3.5 py-1.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="tel:6156639319"
              className="flex items-center gap-3 bg-white border border-slate-200 hover:border-slate-400 rounded-xl px-5 py-3 transition-colors"
            >
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-sm font-medium text-slate-700">(615) 663-9319</span>
            </a>
            <a
              href="mailto:wardconsulting99@gmail.com"
              className="flex items-center gap-3 bg-white border border-slate-200 hover:border-slate-400 rounded-xl px-5 py-3 transition-colors"
            >
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm font-medium text-slate-700">wardconsulting99@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
