"use client";

import Link from "next/link";
import BookCall from "@/components/BookCall";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import {
  businessTypes,
  emptyContactForm,
  fieldLimits,
  interestFromLink,
  serviceInterests,
} from "@/lib/contact";

type FormStatus = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full bg-surface border border-slate-300 rounded-xl px-4 py-3 text-base sm:text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent";
const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";

// randomUUID is missing on some older browsers; any unique-enough string works
function newSubmissionId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function Required() {
  return (
    <span className="text-red-600" aria-hidden="true">
      {" "}*
    </span>
  );
}

// Reads ?service= from links like "Ask about AI phone receptionist setup".
// Kept in its own Suspense boundary so the form itself still renders statically.
function InterestFromLink({ onInterest }: { onInterest: (interest: string) => void }) {
  const service = useSearchParams().get("service");
  useEffect(() => {
    const interest = service ? interestFromLink[service] : undefined;
    if (interest) onInterest(interest);
  }, [service, onInterest]);
  return null;
}

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [form, setForm] = useState(emptyContactForm);
  // Spam checks: when the form appeared, and a field only bots fill in
  const startedAt = useRef(0);
  const [fax, setFax] = useState("");
  // One id per inquiry, reused if the visitor retries, so a retry can't create a duplicate lead
  const submissionId = useRef("");
  const [confirmationSent, setConfirmationSent] = useState(true);

  useEffect(() => {
    startedAt.current = Date.now();
    submissionId.current = newSubmissionId();
  }, []);

  const preselect = useCallback(
    (interest: string) => setForm((prev) => (prev.serviceInterest ? prev : { ...prev, serviceInterest: interest })),
    []
  );

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          fax,
          startedAt: startedAt.current,
          submissionId: submissionId.current,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        // Validation and rate-limit errors are safe to show; anything else gets the generic message
        if (res.status === 400 && data?.error) setErrorMessage(`${data.error}. Please check the form and try again.`);
        if ((res.status === 429 || res.status >= 500) && data?.error) setErrorMessage(data.error);
        throw new Error("Request failed");
      }

      const data = await res.json().catch(() => null);
      setConfirmationSent(data?.confirmationSent !== false);
      setStatus("success");
      setForm(emptyContactForm);
      submissionId.current = newSubmissionId();

      // Fire conversion events only on a confirmed successful submission
      if (typeof window !== "undefined") {
        const w = window as unknown as { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
        // GA4 — generate_lead is a recommended Google event for consultation requests
        if (typeof w.gtag === "function") {
          w.gtag("event", "generate_lead", { event_category: "contact_form" });
        }
        // Meta Pixel — Lead event
        if (typeof w.fbq === "function") {
          w.fbq("track", "Lead");
        }
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface border-t border-slate-200" id="contact">
      <Suspense fallback={null}>
        <InterestFromLink onInterest={preselect} />
      </Suspense>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-4">Free consultation</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-ink mb-4">
            Request a Free Consultation
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-4">
            What&apos;s one task your team repeats by hand every day? Tell us, and we&apos;ll show you how AI could take it off their plate. We&apos;ll reply within one business day to set up a conversation — no pressure, and no obligation.
          </p>
          <p className="text-slate-600 leading-relaxed mb-8">
            You don&apos;t need to know anything about AI or technology to ask for help. Describe the problem the way you&apos;d explain it to a friend.
          </p>
          <ul className="space-y-3 text-sm text-slate-600 mb-10">
            {[
              "A conversation about your business, not a sales pitch",
              "Honest advice on where AI fits — and where it doesn't",
              "A clear scope and upfront quote if it makes sense to work together",
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <svg className="w-5 h-5 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <p className="mb-6 rounded-xl border border-slate-200 bg-paper px-5 py-4 text-sm text-slate-600 leading-relaxed">
            Not sure what to ask for? Try the{" "}
            <Link href="/ai-opportunity-finder" className="font-semibold text-accent underline underline-offset-4 hover:text-ink">
              AI Opportunity Finder
            </Link>
            : seven quick questions and you&apos;ll see one practical place to start, right away.
          </p>
          <BookCall
            where="contact"
            className="inline-block mb-6 bg-surface hover:bg-paper text-ink font-semibold px-6 py-3 rounded-xl text-sm border border-slate-300 transition-colors"
          />
          <p className="text-sm text-slate-500">
            Prefer to talk now? Call{" "}
            <a href="tel:6156639319" className="text-ink font-medium underline underline-offset-4">
              (615) 663-9319
            </a>{" "}
            or email{" "}
            <a href="mailto:hello@wardconsultingco.com" className="text-ink font-medium underline underline-offset-4 whitespace-nowrap">
              hello@wardconsultingco.com
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-7">
          {status === "success" ? (
            <div role="status" className="bg-paper border border-slate-200 rounded-2xl p-10 text-center">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-ink mb-2">Got it — thanks!</h3>
              <p className="text-slate-600">
                We received your request and will be in touch within one business day.{" "}
                {confirmationSent
                  ? "A confirmation is on its way to your inbox."
                  : "We couldn't send a confirmation email, so please double-check the address you entered — or call or email us if you'd like to confirm."}
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="relative bg-paper border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
            >
              {/* What kind of help */}
              <fieldset>
                <legend className={labelClass}>
                  What kind of help are you looking for?
                  <Required />
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                  {serviceInterests.map((option) => (
                    <label
                      key={option}
                      className={`flex items-center gap-3 border rounded-xl px-4 py-3 text-sm cursor-pointer transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent ${
                        form.serviceInterest === option
                          ? "border-accent bg-accent-soft text-ink"
                          : "border-slate-300 text-slate-700 hover:border-slate-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="serviceInterest"
                        value={option}
                        required
                        checked={form.serviceInterest === option}
                        onChange={handleChange}
                        className="accent-[var(--color-accent)]"
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Problem description */}
              <div>
                <label className={labelClass} htmlFor="problem">
                  What would you like help with?
                  <Required />
                </label>
                <p id="problem-hint" className="text-xs text-slate-500 mb-2">
                  Describe it in plain English — no technical knowledge needed.
                </p>
                <textarea
                  id="problem"
                  name="problem"
                  required
                  rows={5}
                  maxLength={fieldLimits.problem}
                  aria-describedby="problem-hint"
                  value={form.problem}
                  onChange={handleChange}
                  placeholder="E.g. We'd like to use ChatGPT or Claude with our QuickBooks and email but don't know where to start, or we spend hours every week answering the same customer emails..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* The one task the team repeats every day (optional, matches the ad message) */}
              <div>
                <label className={labelClass} htmlFor="repeatTask">
                  What&apos;s one task your team repeats by hand every day?
                </label>
                <p id="repeatTask-hint" className="text-xs text-slate-500 mb-2">
                  Optional, but it helps us come to the call with AI ideas for your business.
                </p>
                <textarea
                  id="repeatTask"
                  name="repeatTask"
                  rows={2}
                  maxLength={fieldLimits.repeatTask}
                  aria-describedby="repeatTask-hint"
                  value={form.repeatTask}
                  onChange={handleChange}
                  placeholder="E.g. typing invoice details into QuickBooks, answering the same customer questions, copying new leads into a spreadsheet..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              {/* Name + Business Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="name">
                    Your Name
                    <Required />
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={fieldLimits.name}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Smith"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="businessName">
                    Business Name
                    <Required />
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    required
                    autoComplete="organization"
                    maxLength={fieldLimits.businessName}
                    value={form.businessName}
                    onChange={handleChange}
                    placeholder="Smith Electric LLC"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="email">
                    Email Address
                    <Required />
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={fieldLimits.email}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@smithelectric.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={fieldLimits.phone}
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(555) 555-5555"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Business type + Website */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="businessType">
                    Type of Business
                    <Required />
                  </label>
                  <select
                    id="businessType"
                    name="businessType"
                    required
                    value={form.businessType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select one...</option>
                    {businessTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="website">
                    Business Website
                  </label>
                  <input
                    id="website"
                    name="website"
                    type="url"
                    autoComplete="url"
                    maxLength={fieldLimits.website}
                    value={form.website}
                    onChange={handleChange}
                    placeholder="https://smithelectric.com"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Honeypot — hidden from people and screen readers */}
              <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                <label htmlFor="fax">Fax number</label>
                <input
                  id="fax"
                  name="fax"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={fax}
                  onChange={(e) => setFax(e.target.value)}
                />
              </div>

              <div aria-live="polite">
                {status === "error" && (
                  <p className="text-red-600 text-sm text-center">
                    {errorMessage
                      ? errorMessage
                      : "Something went wrong. Please try again, or call or email us directly."}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-ink hover:bg-slate-800 disabled:bg-slate-500 text-white font-semibold py-4 rounded-xl text-base transition-colors"
              >
                {status === "loading" ? "Sending..." : "Request a Free Consultation"}
              </button>

              <p className="text-center text-xs text-slate-500">
                We&apos;ll follow up within one business day. No spam, ever. See our{" "}
                <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
                  privacy policy
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
