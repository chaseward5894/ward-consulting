"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import BookCall from "@/components/BookCall";
import {
  type Answers,
  type QuestionId,
  emptyAnswers,
  industryFromLink,
  optionsFor,
  questionOrder,
  questionText,
  recommend,
  tasksFor,
} from "@/lib/finder";

type Gtag = (...args: unknown[]) => void;
function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as { gtag?: Gtag };
  if (typeof w.gtag === "function") w.gtag("event", event, params);
}

function newId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

// ?industry=home-service (from the industry pages) skips the first question
function IndustryFromLink({ onIndustry }: { onIndustry: (id: string) => void }) {
  const industry = useSearchParams().get("industry");
  useEffect(() => {
    if (industry && industryFromLink[industry]) onIndustry(industry);
  }, [industry, onIndustry]);
  return null;
}

const optionClass = (selected: boolean) =>
  `w-full text-left border rounded-xl px-4 py-3.5 text-base sm:text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
    selected ? "border-accent bg-accent-soft text-ink" : "border-slate-300 bg-surface text-slate-800 hover:border-slate-400"
  }`;
const inputClass =
  "w-full bg-surface border border-slate-300 rounded-xl px-4 py-3 text-base sm:text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent";

type Intro = { title: string; text: string; badges: string[] };

// One engine, three places: /ai-opportunity-finder, the industry pages and the homepage hero.
// `location` only labels analytics events (finder_page, home_hero, industry_<id>); the questions,
// result, email form, consent and CRM capture are identical everywhere.
export default function OpportunityFinder({
  initialIndustry = "",
  location = "finder_page",
  intro,
}: {
  initialIndustry?: string;
  location?: string;
  intro?: Intro;
}) {
  const [answers, setAnswers] = useState<Answers>({ ...emptyAnswers, industry: initialIndustry });
  const [step, setStep] = useState(initialIndustry ? 1 : 0);
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const presetIndustry = useCallback((id: string) => {
    setAnswers((prev) => (prev.industry ? prev : { ...prev, industry: id }));
    setStep((s) => (s === 0 ? 1 : s));
  }, []);

  // Move focus to the new question (or the result) so keyboard and screen-reader users follow along
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
    // Keep the progress bar and question in view (below the fixed header) without jumping when they already are
    const top = box.current?.getBoundingClientRect().top;
    // An instant jump: a smooth scroll gets cancelled by the browser's scroll anchoring when the card changes height
    if (top !== undefined && (top < 72 || top > window.innerHeight * 0.5)) {
      window.scrollTo({ top: window.scrollY + top - 80, behavior: "instant" });
    }
  }, [step, done]);

  const q: QuestionId = questionOrder[step];

  function set(id: QuestionId, value: string) {
    if (!started.current) {
      started.current = true;
      track("finder_start", { finder_location: location });
    }
    setAnswers((prev) => {
      const next = { ...prev, [id]: value } as Answers;
      // Earlier answers change which later options exist
      if (id === "industry" && !tasksFor(value).some((t) => t.id === prev.task)) next.task = "";
      if (id === "task" && (value === "calls") !== (prev.task === "calls")) next.hours = "";
      return next;
    });
  }

  function advance() {
    if (step < questionOrder.length - 1) setStep(step + 1);
    else finish();
  }

  // finder_complete is sent once, by the effect below, when the result first appears
  function finish() {
    setDone(true);
  }

  function choose(id: QuestionId, value: string) {
    set(id, value);
    // Let the selected state show before the next question appears
    window.setTimeout(() => {
      if (step < questionOrder.length - 1) setStep(step + 1);
      else finish();
    }, 140);
  }

  const reported = useRef(false);
  useEffect(() => {
    if (done && !reported.current) {
      reported.current = true;
      const r = recommend(answers);
      track("finder_complete", { finder_task: answers.task, finder_service: r.service.id, finder_industry: answers.industry, finder_location: location });
    }
  }, [done, answers, location]);

  function restart() {
    setAnswers({ ...emptyAnswers });
    setStep(0);
    setDone(false);
    reported.current = false;
  }

  if (done) {
    return (
      <div ref={box}>
        <Result answers={answers} onRestart={restart} onBack={() => setDone(false)} headingRef={heading} location={location} />
      </div>
    );
  }

  const { title, help } = questionText(q, answers);
  const options = optionsFor(q, answers);
  const total = questionOrder.length;

  return (
    <div ref={box} className="bg-surface border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.16)]">
      <Suspense fallback={null}>
        <IndustryFromLink onIndustry={presetIndustry} />
      </Suspense>

      {intro && (
        <div className="mb-4 pb-4 sm:mb-6 sm:pb-6 border-b border-slate-200">
          <p className="text-lg sm:text-2xl font-semibold tracking-tight text-ink">{intro.title}</p>
          <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{intro.text}</p>
          <ul className="mt-2 sm:mt-3 flex flex-wrap items-center gap-x-2 text-sm font-medium text-accent" aria-label="About this assessment">
            {intro.badges.map((b, i) => (
              <li key={b} className="flex items-center gap-2">
                {i > 0 && <span className="text-slate-300" aria-hidden="true">·</span>}
                {b}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex items-center justify-between gap-4 mb-3 sm:mb-6">
        <p className="text-sm text-slate-500" aria-live="polite">
          Question {step + 1} of {total}
        </p>
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className="text-sm font-medium text-slate-600 hover:text-ink underline underline-offset-4">
            Back
          </button>
        )}
      </div>
      <div className="h-1.5 rounded-full bg-slate-100 mb-5 sm:mb-8" aria-hidden="true">
        <div className="h-1.5 rounded-full bg-accent transition-all" style={{ width: `${((step + 1) / total) * 100}%` }} />
      </div>

      <h2 ref={heading} tabIndex={-1} className="text-xl sm:text-2xl font-semibold tracking-tight text-ink focus:outline-none">
        {title}
      </h2>
      {help && <p className="mt-2 text-sm text-slate-500">{help}</p>}

      {q === "software" ? (
        <>
          <div className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2" role="group" aria-label={title}>
            {options.map((o) => {
              const on = answers.software.includes(o.id);
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      software: on ? prev.software.filter((s) => s !== o.id) : [...prev.software, o.id],
                    }))
                  }
                  className={optionClass(on)}
                >
                  <span className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 w-4 h-4 flex-shrink-0 rounded border ${on ? "bg-accent border-accent" : "border-slate-400 bg-surface"}`}
                      aria-hidden="true"
                    >
                      {on && (
                        <svg viewBox="0 0 16 16" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5}>
                          <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </span>
                    <span>
                      {o.label}
                      {o.hint && <span className="block text-xs text-slate-500 mt-0.5">{o.hint}</span>}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <button type="button" onClick={advance} className="mt-6 w-full sm:w-auto bg-ink hover:bg-slate-800 text-white font-semibold px-7 py-3.5 rounded-xl text-base transition-colors">
            {answers.software.length ? "Continue" : "None of these, continue"}
          </button>
        </>
      ) : (
        <>
          <div className="mt-4 sm:mt-6 grid grid-cols-1 gap-2">
            {options.map((o) => (
              <button key={o.id} type="button" aria-pressed={answers[q] === o.id} onClick={() => choose(q, o.id)} className={optionClass(answers[q] === o.id)}>
                {o.label}
                {o.hint && <span className="block text-xs text-slate-500 mt-0.5">{o.hint}</span>}
              </button>
            ))}
          </div>
          {q === "timeline" && (
            <button type="button" onClick={() => { set("timeline", ""); setDone(true); }} className="mt-5 text-sm font-medium text-slate-600 hover:text-ink underline underline-offset-4">
              Skip and see my result
            </button>
          )}
        </>
      )}

      {step === 0 && !intro && (
        <p className="mt-8 text-sm text-slate-500">
          About two minutes. You see your result right away, and we don&apos;t ask for your name or email to show it.
        </p>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-slate-200 pt-6">
      <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500 mb-3">{title}</h3>
      {children}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-slate-700 leading-relaxed">
          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" aria-hidden="true" />
          {i}
        </li>
      ))}
    </ul>
  );
}

function Result({
  answers,
  onRestart,
  onBack,
  headingRef,
  location,
}: {
  answers: Answers;
  onRestart: () => void;
  onBack: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  location: string;
}) {
  const r = recommend(answers);
  const complexityColor = r.complexity === "Low" ? "bg-green-50 text-green-800" : r.complexity === "Moderate" ? "bg-amber-50 text-amber-800" : "bg-rose-50 text-rose-800";

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">Your result</p>
          <h2 ref={headingRef} tabIndex={-1} className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink leading-tight focus:outline-none">
            {r.opportunityTitle}
          </h2>
          <p className="mt-4 text-lg text-slate-700 leading-relaxed">{r.problem}</p>
        </div>

        <Section title="How it could work">
          <ol className="space-y-3">
            {r.howItWorks.map((s, i) => (
              <li key={s} className="flex gap-4 text-slate-700 leading-relaxed">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-accent-soft text-accent text-sm font-semibold flex items-center justify-center" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        </Section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Section title="Tools that might be involved">
            <Bullets items={r.tools} />
          </Section>
          <Section title="What still needs a person">
            <Bullets items={r.humanReview} />
          </Section>
        </div>

        <Section title="Complexity">
          <p className="flex flex-wrap items-center gap-3">
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${complexityColor}`}>{r.complexity}</span>
            <span className="text-slate-700 leading-relaxed">{r.complexityWhy}</span>
          </p>
        </Section>

        {r.estimate && (
          <Section title="Illustrative estimate">
            <p className="text-slate-800 font-medium leading-relaxed">{r.estimate.text}</p>
            {r.estimate.assumptions.length > 0 && (
              <>
                <p className="mt-3 text-sm text-slate-500">Based on these assumptions:</p>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                  {r.estimate.assumptions.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </>
            )}
          </Section>
        )}

        <Section title="About your concern">
          <p className="text-slate-700 leading-relaxed">{r.concern}</p>
        </Section>

        <div className="rounded-xl bg-paper border border-slate-200 p-5 sm:p-6">
          <p className="text-sm font-semibold text-ink mb-1">Suggested first step</p>
          <p className="text-slate-700 leading-relaxed">{r.firstStep}</p>
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <BookCall where={`finder_result_${location}`} className="bg-ink hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-xl text-sm text-center transition-colors" />
            <Link href={r.service.href} className="bg-surface hover:bg-paper text-ink font-semibold px-6 py-3.5 rounded-xl text-sm text-center border border-slate-300 transition-colors">
              About {r.service.name}
            </Link>
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          This result comes from fixed rules applied to your answers, not from looking up your business, and it isn&apos;t a quote or a promise of results.
          Whether it fits, and what it would cost, depends on details we&apos;d confirm together.
        </p>

        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <button type="button" onClick={onBack} className="text-sm font-medium text-slate-600 hover:text-ink underline underline-offset-4">
            Change an answer
          </button>
          <button type="button" onClick={onRestart} className="text-sm font-medium text-slate-600 hover:text-ink underline underline-offset-4">
            Start over with a different task
          </button>
        </div>
      </div>

      <SendResult answers={answers} location={location} />
    </div>
  );
}

function SendResult({ answers, location }: { answers: Answers; location: string }) {
  const [form, setForm] = useState({ name: "", businessName: "", email: "", phone: "", notes: "" });
  const [followUp, setFollowUp] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [sentFollowUp, setSentFollowUp] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(true);
  const fax = useRef<HTMLInputElement>(null);
  const startedAt = useRef(0);
  const submissionId = useRef("");

  useEffect(() => {
    startedAt.current = Date.now();
    submissionId.current = newId();
  }, []);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, contact: form, followUp, fax: fax.current?.value || "", startedAt: startedAt.current, submissionId: submissionId.current }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        if (data?.error) setError(data.error);
        throw new Error("failed");
      }
      setConfirmationSent(data?.confirmationSent !== false);
      setSentFollowUp(followUp);
      setStatus("success");
      // A consultation lead only when they asked us to follow up; otherwise just a result emailed
      const w = window as unknown as { gtag?: Gtag; fbq?: (...args: unknown[]) => void };
      if (followUp) {
        if (typeof w.gtag === "function") w.gtag("event", "generate_lead", { event_category: "opportunity_finder", finder_location: location });
        if (typeof w.fbq === "function") w.fbq("track", "Lead");
      } else {
        track("finder_result_emailed", { finder_location: location });
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="bg-paper border border-slate-200 rounded-2xl p-8 text-center">
        <h3 className="text-xl font-semibold text-ink mb-2">{confirmationSent ? "Sent. Check your inbox." : "Got it."}</h3>
        <p className="text-slate-600">
          {confirmationSent
            ? "A copy of your result is on its way. "
            : "We couldn't email your copy, so please double-check the address, or call or email us. "}
          {sentFollowUp ? "We'll be in touch within one business day." : "We won't follow up unless you ask."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative bg-paper border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-ink">Email me a copy of this result</h3>
        <p className="mt-1 text-sm text-slate-600">Optional. Useful if you want to share it or come back to it.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="f-name" className="block text-sm font-medium text-slate-700 mb-1.5">Your name</label>
          <input id="f-name" name="name" required autoComplete="name" maxLength={120} value={form.name} onChange={change} className={inputClass} />
        </div>
        <div>
          <label htmlFor="f-business" className="block text-sm font-medium text-slate-700 mb-1.5">Business name</label>
          <input id="f-business" name="businessName" required autoComplete="organization" maxLength={160} value={form.businessName} onChange={change} className={inputClass} />
        </div>
        <div>
          <label htmlFor="f-email" className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
          <input id="f-email" name="email" type="email" required autoComplete="email" maxLength={254} value={form.email} onChange={change} className={inputClass} />
        </div>
        <div>
          <label htmlFor="f-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
            Phone <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={change} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="f-notes" className="block text-sm font-medium text-slate-700 mb-1.5">
          Anything else we should know? <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <textarea id="f-notes" name="notes" rows={2} maxLength={1000} value={form.notes} onChange={change} className={`${inputClass} resize-y`} />
      </div>
      <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
        <input type="checkbox" checked={followUp} onChange={(e) => setFollowUp(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[var(--color-accent)]" />
        <span>Yes, Ward Consulting can contact me about a free consultation on this. (Leave unticked to just get the email.)</span>
      </label>

      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="f-fax">Fax number</label>
        <input id="f-fax" ref={fax} name="fax" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div aria-live="polite">
        {status === "error" && <p className="text-sm text-red-600">{error || "Something went wrong. Please try again, or call or email us directly."}</p>}
      </div>
      <button type="submit" disabled={status === "loading"} className="w-full sm:w-auto bg-ink hover:bg-slate-800 disabled:bg-slate-500 text-white font-semibold px-7 py-3.5 rounded-xl text-base transition-colors">
        {status === "loading" ? "Sending..." : followUp ? "Email my result and request a call" : "Email my result"}
      </button>
      <p className="text-xs text-slate-500">
        We use this only to send your result{followUp ? " and follow up as you asked" : ""}. No mailing list, no spam. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">privacy policy</Link>.
      </p>
    </form>
  );
}
