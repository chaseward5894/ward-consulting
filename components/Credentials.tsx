import { credentials, issuedLabel } from "@/lib/credentials";

// Completed AI courses, each with its public verification link
export default function Credentials() {
  if (!credentials.length) return null;
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-paper border-t border-slate-200" aria-labelledby="credentials-title">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 id="credentials-title" className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-3">
            Training we&apos;ve completed
          </h2>
          <p className="text-slate-600 leading-relaxed">
            We keep learning the tools we teach. Each badge below links to the issuer&apos;s own page, so you can check it.
          </p>
        </div>
        <div className="lg:col-span-8">
          <ul className="divide-y divide-slate-200 border-y border-slate-300">
            {credentials.map((c) => (
              <li key={c.verifyUrl} className="flex flex-col sm:flex-row sm:items-center justify-between gap-x-6 gap-y-2 py-5">
                <div>
                  <p className="text-base font-semibold text-ink">{c.course}</p>
                  <p className="text-base sm:text-sm text-slate-600">
                    Course completion badge · {c.issuer}
                    {c.issuerNote ? ` (${c.issuerNote})` : ""} · {issuedLabel(c.issued)}
                  </p>
                </div>
                <a
                  href={c.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap flex-shrink-0 text-sm font-semibold text-accent underline underline-offset-4 hover:text-ink"
                >
                  Verify<span className="sr-only"> {c.course} (opens the issuer&apos;s page in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate-600">
            These are course completion badges, not partnerships or endorsements. Ward Consulting isn&apos;t affiliated with Anthropic or OpenAI.
          </p>
        </div>
      </div>
    </section>
  );
}
