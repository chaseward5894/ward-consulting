"use client";

import Link from "next/link";
import BookCall from "@/components/BookCall";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import {
  type ContactFormData,
  businessTypes,
  emptyContactForm,
  fieldLimits,
  interestFromLink,
  serviceInterests,
} from "@/lib/contact";
import { MESSAGE_LABEL } from "@/lib/cta";

type FormStatus = "idle" | "loading" | "success" | "error";
type FieldErrors = Partial<Record<keyof ContactFormData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full bg-surface border border-line-strong rounded-xl px-4 py-3 text-base sm:text-sm text-ink placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent aria-[invalid=true]:border-red-700";
const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";

// randomUUID is missing on some older browsers; any unique-enough string works
function newSubmissionId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function Required() {
  return (
    <span className="text-red-700" aria-hidden="true">
      {" "}*
    </span>
  );
}

// Shown under a field, tied to it with aria-describedby
export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700">
      <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      </svg>
      <span>
        <span className="sr-only">Error: </span>
        {message}
      </span>
    </p>
  );
}

// Reads ?service= from links like "Ask about phone receptionist setup".
// Kept in its own Suspense boundary so the form itself still renders statically.
function InterestFromLink({ onInterest }: { onInterest: (interest: string) => void }) {
  const service = useSearchParams().get("service");
  useEffect(() => {
    const interest = service ? interestFromLink[service] : undefined;
    if (interest) onInterest(interest);
  }, [service, onInterest]);
  return null;
}

// What we check before sending, in the order the fields appear
function validate(form: ContactFormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.serviceInterest) errors.serviceInterest = "Please pick one. \"Not sure\" is fine.";
  if (!form.problem.trim()) errors.problem = "Please tell us a little about what you'd like help with.";
  if (!form.name.trim()) errors.name = "Please add your name.";
  if (!form.businessName.trim()) errors.businessName = "Please add your business name.";
  if (!form.email.trim()) errors.email = "Please add your email so we can reply.";
  else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "That email address doesn't look right. Please check it.";
  return errors;
}

const fieldOrder: (keyof ContactFormData)[] = ["serviceInterest", "problem", "name", "businessName", "email", "phone", "businessType", "website"];

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [form, setForm] = useState(emptyContactForm);
  const formRef = useRef<HTMLFormElement>(null);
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

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const name = e.target.name as keyof ContactFormData;
    setForm((prev) => ({ ...prev, [name]: e.target.value }));
    // Clear a field's error as soon as they start fixing it
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function showErrors(errors: FieldErrors) {
    setFieldErrors(errors);
    const first = fieldOrder.find((k) => errors[k]);
    if (first) {
      // Radios share a name; focus the first one in the group
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage("");
    const errors = validate(form);
    if (Object.keys(errors).length) {
      setStatus("idle");
      showErrors(errors);
      return;
    }
    setStatus("loading");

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
        // A problem with one field goes next to that field; rate limits and outages get a plain message
        if (res.status === 400 && data?.field && fieldOrder.includes(data.field)) {
          setStatus("idle");
          showErrors({ [data.field]: `${data.error}.` });
          return;
        }
        if (res.status === 429 && data?.error) setErrorMessage(data.error);
        throw new Error("Request failed");
      }

      const data = await res.json().catch(() => null);
      setConfirmationSent(data?.confirmationSent !== false);
      setStatus("success");
      setForm(emptyContactForm);
      setFieldErrors({});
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

  // Props that tie a field to its error message
  const describe = (name: keyof ContactFormData, hint?: string) => ({
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": [hint, fieldErrors[name] ? `${name}-error` : ""].filter(Boolean).join(" ") || undefined,
  });

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-surface border-t border-slate-200" id="contact">
      <Suspense fallback={null}>
        <InterestFromLink onInterest={preselect} />
      </Suspense>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-ink mb-4">{MESSAGE_LABEL}</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-4">
            What&apos;s one task your team repeats by hand every day? Tell us, and we&apos;ll show you how AI could take it off their plate. We&apos;ll reply within one business day to set up a free conversation, with no pressure and no obligation.
          </p>
          <p className="text-slate-600 leading-relaxed mb-8">
            You don&apos;t need to know anything about AI or technology to ask for help. Describe the problem the way you&apos;d explain it to a friend.
          </p>
          <ul className="space-y-3 text-base sm:text-sm text-slate-600 mb-10">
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
          <div className="mb-6 rounded-xl border border-slate-200 bg-paper px-5 py-4">
            <p className="text-sm font-semibold text-ink mb-2">Rather talk it through?</p>
            <BookCall
              where="contact"
              className="inline-flex items-center gap-2 bg-ink hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
            />
            <p className="mt-3 text-sm text-slate-600">
              Or call{" "}
              <a href="tel:6156639319" className="text-ink font-medium underline underline-offset-4">
                (615) 663-9319
              </a>{" "}
              or email{" "}
              <a href="mailto:hello@wardconsultingco.com" className="text-ink font-medium underline underline-offset-4 [overflow-wrap:anywhere]">
                hello@wardconsultingco.com
              </a>
              .
            </p>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Not sure what to ask for? Try the{" "}
            <Link href="/ai-opportunity-finder" className="font-semibold text-accent underline underline-offset-4 hover:text-ink">
              AI Opportunity Finder
            </Link>
            : seven quick questions and you&apos;ll see one practical place to start, right away.
          </p>
        </div>

        <div className="lg:col-span-7">
          {status === "success" ? (
            <div role="status" className="bg-paper border border-slate-200 rounded-2xl p-8 sm:p-10 text-center">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-ink mb-2">Got it, thanks!</h3>
              <p className="text-slate-600">
                We received your message and will be in touch within one business day.{" "}
                {confirmationSent
                  ? "A confirmation is on its way to your inbox."
                  : "We couldn't send a confirmation email, so please double-check the address you entered, or call or email us if you'd like to confirm."}
              </p>
              <div className="mt-6 border-t border-slate-200 pt-6">
                <p className="text-sm font-semibold text-ink mb-3">Want to pick a time now instead of waiting?</p>
                <BookCall
                  where="contact_success"
                  className="inline-flex items-center gap-2 bg-ink hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
                />
                <p className="mt-4 text-sm text-slate-600">
                  Or read a{" "}
                  <Link href="/guides" className="font-semibold text-accent underline underline-offset-4 hover:text-ink">
                    plain-English guide
                  </Link>{" "}
                  while you wait.
                </p>
              </div>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="relative bg-paper border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <p className="text-sm text-slate-600">
                Fields marked <span className="text-red-700" aria-hidden="true">*</span>
                <span className="sr-only">with an asterisk</span> are required.
              </p>

              {/* What kind of help */}
              <fieldset aria-describedby={fieldErrors.serviceInterest ? "serviceInterest-error" : undefined}>
                <legend className={labelClass}>
                  What kind of help are you looking for?
                  <Required />
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                  {serviceInterests.map((option) => (
                    <label
                      key={option}
                      className={`flex items-center gap-3 border rounded-xl px-4 py-3 text-base sm:text-sm cursor-pointer transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent ${
                        form.serviceInterest === option
                          ? "border-accent bg-accent-soft text-ink"
                          : "border-line-strong text-slate-700 hover:border-slate-600"
                      }`}
                    >
                      <input
                        type="radio"
                        name="serviceInterest"
                        value={option}
                        checked={form.serviceInterest === option}
                        onChange={handleChange}
                        className="accent-[var(--color-accent)]"
                      />
                      {option}
                    </label>
                  ))}
                </div>
                <FieldError id="serviceInterest-error" message={fieldErrors.serviceInterest} />
              </fieldset>

              {/* What they need, in their own words (one box: it used to be two that asked nearly the same thing) */}
              <div>
                <label className={labelClass} htmlFor="problem">
                  What would you like help with?
                  <Required />
                </label>
                <p id="problem-hint" className="text-sm text-slate-600 mb-2">
                  Plain English is fine. For example: one task your team repeats by hand every day, or the software you&apos;d like AI to work with.
                </p>
                <textarea
                  id="problem"
                  name="problem"
                  rows={5}
                  maxLength={fieldLimits.problem}
                  {...describe("problem", "problem-hint")}
                  value={form.problem}
                  onChange={handleChange}
                  className={`${inputClass} resize-y`}
                />
                <FieldError id="problem-error" message={fieldErrors.problem} />
              </div>

              {/* Name + Business name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="name">
                    Your name
                    <Required />
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={fieldLimits.name}
                    {...describe("name")}
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <FieldError id="name-error" message={fieldErrors.name} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="businessName">
                    Business name
                    <Required />
                  </label>
                  <input
                    id="businessName"
                    name="businessName"
                    type="text"
                    autoComplete="organization"
                    maxLength={fieldLimits.businessName}
                    {...describe("businessName")}
                    value={form.businessName}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <FieldError id="businessName-error" message={fieldErrors.businessName} />
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="email">
                    Email address
                    <Required />
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    maxLength={fieldLimits.email}
                    {...describe("email")}
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <FieldError id="email-error" message={fieldErrors.email} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">
                    Phone number <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={fieldLimits.phone}
                    {...describe("phone")}
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                  <FieldError id="phone-error" message={fieldErrors.phone} />
                </div>
              </div>

              {/* Business type + Website, both optional */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="businessType">
                    Type of business <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <select
                    id="businessType"
                    name="businessType"
                    {...describe("businessType")}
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
                  <FieldError id="businessType-error" message={fieldErrors.businessType} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="website">
                    Business website <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  {/* Plain text so "smithelectric.com" is accepted; the server adds the https:// */}
                  <input
                    id="website"
                    name="website"
                    type="text"
                    inputMode="url"
                    autoComplete="url"
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={fieldLimits.website}
                    {...describe("website")}
                    value={form.website}
                    onChange={handleChange}
                    placeholder="smithelectric.com"
                    className={inputClass}
                  />
                  <FieldError id="website-error" message={fieldErrors.website} />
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
                  <FieldError
                    id="form-error"
                    message={errorMessage || "Something went wrong on our end, and your message wasn't sent. Please try again, or call (615) 663-9319 or email hello@wardconsultingco.com."}
                  />
                )}
                {Object.values(fieldErrors).some(Boolean) && (
                  <p className="text-sm font-medium text-red-700">Please fix the highlighted fields above.</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full bg-ink hover:bg-slate-800 disabled:bg-slate-500 text-white font-semibold py-4 rounded-xl text-base transition-colors"
              >
                {status === "loading" ? "Sending..." : "Send message"}
              </button>

              <p className="text-center text-sm text-slate-600">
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
