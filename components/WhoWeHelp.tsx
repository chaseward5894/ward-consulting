import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";

const serviceTrades = [
  "Electricians",
  "HVAC",
  "Plumbers",
  "Roofers",
  "Landscaping & lawn care",
  "Cleaning services",
  "Handymen",
  "Painters",
  "Pest control",
  "Tree services",
];

const otherBusinesses = [
  "Professional services",
  "Retail shops",
  "Health & wellness practices",
  "Real estate",
  "Restaurants",
  "Other owner-run businesses",
];

const areas = ["Murfreesboro", "Smyrna", "Nashville", "Surrounding Middle Tennessee communities"];

export default function WhoWeHelp() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200" id="who">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Who we help"
            title="Small businesses in Middle Tennessee — and beyond"
            intro="Our clients are owner-operated businesses and small teams, usually 1–50 people. You're great at what you do — you just don't have a technology team, and you shouldn't need one."
          />
          <div className="-mt-4">
            <p className="text-sm font-semibold text-ink mb-3">Serving</p>
            <p className="text-sm text-slate-600 leading-relaxed">{areas.join(" · ")}</p>
            <p className="text-sm font-semibold text-ink mt-6 mb-3">Outside the area?</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Most of the work — consultations, training and building automations — can be done remotely, so I&apos;m glad to help businesses anywhere.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <Reveal className="bg-paper border border-slate-200 rounded-2xl p-7">
            <h3 className="text-base font-semibold text-ink mb-1">Local service companies</h3>
            <p className="text-sm text-slate-600 mb-5">
              A particular focus. When you&apos;re in the field all day, inquiries, scheduling and follow-up are where time and opportunities slip away.
            </p>
            <ul className="flex flex-wrap gap-2">
              {serviceTrades.map((trade) => (
                <li key={trade} className="text-sm text-slate-700 bg-white border border-slate-200 rounded-full px-3.5 py-1.5">
                  {trade}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="bg-paper border border-slate-200 rounded-2xl p-7">
            <h3 className="text-base font-semibold text-ink mb-1">Other small businesses</h3>
            <p className="text-sm text-slate-600 mb-5">
              The same problems — repetitive admin, disconnected tools, slow follow-up — show up in almost every small business.
            </p>
            <ul className="flex flex-wrap gap-2">
              {otherBusinesses.map((type) => (
                <li key={type} className="text-sm text-slate-700 bg-white border border-slate-200 rounded-full px-3.5 py-1.5">
                  {type}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
