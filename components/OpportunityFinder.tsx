"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import BookCall from "@/components/BookCall";
import { FieldError } from "@/components/Contact";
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
    selected ? "border-accent bg-accent-soft text-ink" : "border-line-strong bg-surface text-slate-800 hover:border-slate-600"
  }`;
const inputClass =
  "w-full bg-surface border border-line-strong rounded-xl px-4 py-3 text-base sm:text-sm text-ink placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent aria-[invalid=true]:border-red-700";

// Short names for each question, used in the "Your answers" list on the result
function shortLabel(q: QuestionId, a: Answers) {
  const labels: Record<QuestionId, string> = {
    industry: "Business",
    size: "Team size",
    task: "Biggest task",
    hours: a.task === "calls" ? "Can't get to the phone" : "Time each week",
    software: "Software",
    obstacle: "What's stopped you",
    timeline: "Timeline",
  };
  return labels[q];
}

function answerText(q: QuestionId, a: Answers) {
  const opts = optionsFor(q, a);
  if (q === "software") return a.software.map((id) => opts.find((o) => o.id === id)?.label).filter(Boolean).join(", ") || "None of these";
  return opts.find((o) => o.id === a[q])?.label || (q === "timeline" ? "Skipped" : "Not answered");
}

// The first question that still needs an answer (after an earlier answer changed what's allowed), or -1
function firstUnanswered(a: Answers) {
  return questionOrder.findIndex((q) => {
    if (q === "software" || q === "timeline") return false;
    return !optionsFor(q, a).some((o) => o.id === a[q]);
  });
}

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
  // Changing one answer from the result goes back to the result, not through every later question
  const [editing, setEditing] = useState(false);
  // The industry the page started with (an industry page or ?industry= link); "Start over" keeps it
  const preset = useRef(initialIndustry);
  const started = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const presetIndustry = useCallback((id: string) => {
    preset.current = id;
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

  function set(id: QuestionId, value: string): Answers {
    if (!started.current) {
      started.current = true;
      track("finder_start", { finder_location: location });
    }
    const prev = answers;
    const next = { ...prev, [id]: value } as Answers;
    // Earlier answers change which later options exist
    if (id === "industry" && !tasksFor(value).some((t) => t.id === prev.task)) next.task = "";
    if (id === "task" && (value === "calls") !== (prev.task === "calls")) next.hours = "";
    setAnswers(next);
    return next;
  }

  // After an answer: the next question, or, when changing an answer from the result, straight back to it
  function goOn(next: Answers) {
    if (editing) {
      const missing = firstUnanswered(next);
      if (missing === -1) {
        setEditing(false);
        finish();
      } else setStep(missing);
      return;
    }
    if (step < questionOrder.length - 1) setStep(step + 1);
    else finish();
  }

  function advance() {
    goOn(answers);
  }

  // finder_complete is sent once, by the effect below, when the result first appears
  function finish() {
    setDone(true);
  }

  function choose(id: QuestionId, value: string) {
    const next = set(id, value);
    // Let the selected state show before the next question appears
    window.setTimeout(() => goOn(next), 140);
  }

  const reported = useRef(false);

  // Keep progress for this browser tab, so a refresh doesn't wipe it
  const storageKey = `finder:${location}`;
  const restored = useRef(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
      if (saved && saved.answers && typeof saved.step === "number" && saved.step >= 0 && saved.step < questionOrder.length) {
        const a = { ...emptyAnswers, ...saved.answers, software: Array.isArray(saved.answers.software) ? saved.answers.software : [] } as Answers;
        const showResult = !!saved.done && firstUnanswered(a) === -1;
        if (saved.step !== step || showResult !== done) firstRender.current = true; // don't jump the page on restore
        if (showResult) reported.current = true; // already counted as complete
        if (a.industry || saved.step > 0) started.current = true;
        setAnswers(a);
        setStep(saved.step);
        setDone(showResult);
      }
    } catch {
      // Storage blocked or a bad value: start fresh
    }
    restored.current = true;
    // Runs once, on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!restored.current) return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ answers, step, done }));
    } catch {
      // Storage full or blocked: progress just won't survive a refresh
    }
  }, [answers, step, done, storageKey]);

  useEffect(() => {
    if (done && !reported.current) {
      reported.current = true;
      const r = recommend(answers);
      track("finder_complete", { finder_task: answers.task, finder_service: r.service.id, finder_industry: answers.industry, finder_location: location });
    }
  }, [done, answers, location]);

  function restart() {
    setAnswers({ ...emptyAnswers, industry: preset.current });
    setStep(preset.current ? 1 : 0);
    setDone(false);
    setEditing(false);
    reported.current = false;
  }

  function edit(index: number) {
    setEditing(true);
    setDone(false);
    setStep(index);
  }

  if (done) {
    return (
      <div ref={box} data-finder-result="">
        <Result answers={answers} onRestart={restart} onEdit={edit} headingRef={heading} location={location} />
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

      {intro && step === 0 && !editing && (
        <div className="mb-4 pb-4 sm:mb-6 sm:pb-6 border-b border-slate-200">
          <p className="text-lg sm:text-2xl font-semibold tracking-tight text-ink">{intro.title}</p>
          <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">{intro.text}</p>
          {/* Every item carries a leading dot; the list is pulled left by one dot width inside a clipping wrapper,
              so the dot that starts each line (including after a wrap on narrow phones) is hidden. */}
          <div className="mt-2 sm:mt-3 overflow-hidden">
            <ul className="-ml-4 flex flex-wrap items-center text-sm font-medium text-accent" aria-label="About this assessment">
              {intro.badges.map((b) => (
                <li key={b} className="flex items-center">
                  <span className="w-4 text-center text-slate-300" aria-hidden="true">·</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-4 mb-3 sm:mb-6">
        <p className="text-sm text-slate-500" aria-live="polite">
          Question {step + 1} of {total}
        </p>
        {editing ? (
          <button
            type="button"
            onClick={() => {
              setEditing(false);
              if (firstUnanswered(answers) === -1) setDone(true);
            }}
            className="inline-flex items-center min-h-11 -my-3 px-2 -mr-2 text-sm font-medium text-slate-600 hover:text-ink underline underline-offset-4"
          >
            Back to my result
          </button>
        ) : (
          step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className="inline-flex items-center justify-center min-h-11 min-w-11 -my-3 px-2 -mr-2 text-sm font-medium text-slate-600 hover:text-ink underline underline-offset-4">
              Back
            </button>
          )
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
            {editing ? "Back to my result" : answers.software.length ? "Continue" : "None of these, continue"}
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
            <button type="button" onClick={() => { set("timeline", ""); setEditing(false); setDone(true); }} className="mt-3 inline-flex items-center min-h-11 text-sm font-medium text-slate-600 hover:text-ink underline underline-offset-4">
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
      <h3 className="text-base font-semibold text-ink mb-3">{title}</h3>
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
  onEdit,
  headingRef,
  location,
}: {
  answers: Answers;
  onRestart: () => void;
  onEdit: (index: number) => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  location: string;
}) {
  const r = recommend(answers);
  const complexityColor = r.complexity === "Low" ? "bg-green-50 text-green-800" : r.complexity === "Moderate" ? "bg-amber-50 text-amber-800" : "bg-rose-50 text-rose-800";

  return (
    <div className="space-y-6">
      <div className="bg-surface border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-sm font-semibold text-accent mb-2">Your result</p>
          <h2 ref={headingRef} tabIndex={-1} className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink leading-tight focus:outline-none">
            {r.opportunityTitle}
          </h2>
          <p className="mt-4 text-lg text-slate-700 leading-relaxed">{r.problem}</p>
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-x-5 gap-y-2">
            <BookCall
              where={`finder_result_top_${location}`}
              fallback
              className="inline-flex items-center justify-center gap-2 bg-ink hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-xl text-base sm:text-sm text-center transition-colors"
            />
            <p className="text-sm text-slate-600">Free, 15 minutes, no obligation. The details are below.</p>
          </div>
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
            <BookCall where={`finder_result_${location}`} fallback className="inline-flex items-center justify-center gap-2 bg-ink hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-xl text-sm text-center transition-colors" />
            <Link href={r.service.href} className="bg-surface hover:bg-paper text-ink font-semibold px-6 py-3.5 rounded-xl text-sm text-center border border-line-strong transition-colors">
              About {r.service.name}
            </Link>
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          This result comes from fixed rules applied to your answers, not from looking up your business, and it isn&apos;t a quote or a promise of results.
          Whether it fits, and what it would cost, depends on details we&apos;d confirm together.
        </p>

        <details className="border-t border-slate-200 pt-4">
          <summary className="cursor-pointer min-h-11 py-2.5 text-sm font-semibold text-ink hover:text-accent">
            Your answers (change any of them)
          </summary>
          <dl className="mt-2 divide-y divide-slate-200">
            {questionOrder.map((q, i) => (
              <div key={q} className="flex items-center justify-between gap-4 py-2">
                <div className="min-w-0">
                  <dt className="text-sm text-slate-500">{shortLabel(q, answers)}</dt>
                  <dd className="text-sm text-ink">{answerText(q, answers)}</dd>
                </div>
                <button
                  type="button"
                  onClick={() => onEdit(i)}
                  className="flex-shrink-0 inline-flex items-center min-h-11 px-2 text-sm font-medium text-accent hover:text-ink underline underline-offset-4"
                >
                  Change<span className="sr-only"> {shortLabel(q, answers).toLowerCase()}</span>
                </button>
              </div>
            ))}
          </dl>
        </details>
        <button type="button" onClick={onRestart} className="inline-flex items-center min-h-11 text-sm font-medium text-slate-600 hover:text-ink underline underline-offset-4">
          Start over with a different task
        </button>
      </div>

      <SendResult answers={answers} location={location} />
    </div>
  );
}

type SendField = "name" | "businessName" | "email" | "phone" | "notes";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SendResult({ answers, location }: { answers: Answers; location: string }) {
  const [form, setForm] = useState({ name: "", businessName: "", email: "", phone: "", notes: "" });
  const [followUp, setFollowUp] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<SendField, string>>>({});
  const [sentFollowUp, setSentFollowUp] = useState(false);
  const [confirmationSent, setConfirmationSent] = useState(true);
  const formRef = useRef<HTMLFormElement>(null);
  const fax = useRef<HTMLInputElement>(null);
  const startedAt = useRef(0);
  const submissionId = useRef("");

  useEffect(() => {
    startedAt.current = Date.now();
    submissionId.current = newId();
  }, []);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as SendField;
    setForm((p) => ({ ...p, [name]: e.target.value }));
    if (fieldErrors[name]) setFieldErrors((p) => ({ ...p, [name]: undefined }));
  };

  function showErrors(errors: Partial<Record<SendField, string>>) {
    setFieldErrors(errors);
    const first = (["email", "name", "businessName", "phone", "notes"] as SendField[]).find((k) => errors[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    // Only the email is needed for a copy; asking us to follow up also needs a name and business
    const errors: Partial<Record<SendField, string>> = {};
    if (!form.email.trim()) errors.email = "Please add the email address to send it to.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "That email address doesn't look right. Please check it.";
    if (followUp && !form.name.trim()) errors.name = "Please add your name so we know who to ask for.";
    if (followUp && !form.businessName.trim()) errors.businessName = "Please add your business name.";
    if (Object.keys(errors).length) {
      showErrors(errors);
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, contact: form, followUp, fax: fax.current?.value || "", startedAt: startedAt.current, submissionId: submissionId.current }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        // A problem with one field goes next to it; anything else gets a plain message, never raw server text
        if (res.status === 400 && data?.field && ["name", "businessName", "email", "phone", "notes"].includes(data.field)) {
          setStatus("idle");
          showErrors({ [data.field]: `${data.error}.` });
          return;
        }
        if (res.status === 400 && data?.error === "Please go back and check your answers") setError("Something in your answers didn't come through. Please use \"Your answers\" above to check them, then try again.");
        else if (res.status === 429 && data?.error) setError(data.error);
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

  const describe = (name: SendField) => ({
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": fieldErrors[name] ? `f-${name}-error` : undefined,
  });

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

  const optional = <span className="font-normal text-slate-500">(optional)</span>;
  const required = (
    <span className="text-red-700" aria-hidden="true">
      {" "}*
    </span>
  );

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="relative bg-paper border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-ink">Email me a copy of this result</h3>
        <p className="mt-1 text-sm text-slate-600">Optional. Just your email is enough. Useful if you want to share it or come back to it.</p>
      </div>
      <div>
        <label htmlFor="f-email" className="block text-sm font-medium text-slate-700 mb-1.5">
          Email
          {required}
        </label>
        <input id="f-email" name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} value={form.email} onChange={change} {...describe("email")} className={inputClass} />
        <FieldError id="f-email-error" message={fieldErrors.email} />
      </div>
      <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
        <input type="checkbox" checked={followUp} onChange={(e) => setFollowUp(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[var(--color-accent)]" />
        <span>Yes, Ward Consulting can contact me about a free consultation on this. (Leave unticked to just get the email.)</span>
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="f-name" className="block text-sm font-medium text-slate-700 mb-1.5">
            Your name {followUp ? required : optional}
          </label>
          <input id="f-name" name="name" autoComplete="name" maxLength={120} value={form.name} onChange={change} {...describe("name")} className={inputClass} />
          <FieldError id="f-name-error" message={fieldErrors.name} />
        </div>
        <div>
          <label htmlFor="f-business" className="block text-sm font-medium text-slate-700 mb-1.5">
            Business name {followUp ? required : optional}
          </label>
          <input id="f-business" name="businessName" autoComplete="organization" maxLength={160} value={form.businessName} onChange={change} {...describe("businessName")} className={inputClass} />
          <FieldError id="f-businessName-error" message={fieldErrors.businessName} />
        </div>
        {followUp && (
          <div>
            <label htmlFor="f-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
              Phone {optional}
            </label>
            <input id="f-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={change} {...describe("phone")} className={inputClass} />
            <FieldError id="f-phone-error" message={fieldErrors.phone} />
          </div>
        )}
      </div>
      {followUp && (
        <div>
          <label htmlFor="f-notes" className="block text-sm font-medium text-slate-700 mb-1.5">
            Anything else we should know? {optional}
          </label>
          <textarea id="f-notes" name="notes" rows={2} maxLength={1000} value={form.notes} onChange={change} {...describe("notes")} className={`${inputClass} resize-y`} />
          <FieldError id="f-notes-error" message={fieldErrors.notes} />
        </div>
      )}

      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="f-fax">Fax number</label>
        <input id="f-fax" ref={fax} name="fax" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div aria-live="polite">
        {status === "error" && (
          <FieldError id="f-form-error" message={error || "Something went wrong on our end, and the email wasn't sent. Please try again, or call (615) 663-9319."} />
        )}
      </div>
      <button type="submit" disabled={status === "loading"} className="w-full sm:w-auto bg-ink hover:bg-slate-800 disabled:bg-slate-500 text-white font-semibold px-7 py-3.5 rounded-xl text-base transition-colors">
        {status === "loading" ? "Sending..." : followUp ? "Email my result and request a call" : "Email my result"}
      </button>
      <p className="text-sm text-slate-600">
        We use this only to send your result{followUp ? " and follow up as you asked" : ""}. No mailing list, no spam. See our{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">privacy policy</Link>.
      </p>
    </form>
  );
}
