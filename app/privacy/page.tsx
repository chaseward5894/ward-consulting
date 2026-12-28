import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Ward Consulting",
  description: "How Ward Consulting collects, uses and protects information submitted through wardconsultingco.com.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-paper">
        <div className="max-w-3xl mx-auto prose prose-slate">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
          <p className="text-slate-500 text-sm mb-10">Last updated: December 28, 2026</p>

          <div className="space-y-8 text-slate-600 leading-relaxed">

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">1. Who We Are</h2>
              <p>Ward Consulting is an AI consulting and implementation company based in Middle Tennessee. We help small businesses adopt AI, automate workflows and build websites. This policy explains what information we collect through wardconsultingco.com, why, and what happens to it.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">2. Information We Collect</h2>
              <p>When you send us a message through the contact form, we collect:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Your name and business name</li>
                <li>Your email address</li>
                <li>Your phone number, business website and type of business, if you provide them</li>
                <li>The kind of help you&apos;re looking for</li>
                <li>The description you write of what you&apos;d like help with</li>
              </ul>
              <p className="mt-3"><strong>AI Opportunity Finder.</strong> Your answers to the Finder&apos;s questions (such as your type of business, team size and the task you&apos;d like to fix) stay in your browser while you use it, and your result is worked out there. Your progress is saved only in that browser tab, so a refresh doesn&apos;t lose your place, and it&apos;s cleared when you close the tab. Nothing is sent to us, and nothing is sent to an AI service, unless you choose to email yourself a copy. If you do, we collect your email address, your name, business name, phone number and notes if you give them, your answers, and whether you ticked the box asking us to contact you. If you didn&apos;t tick it, we use your details only to send your result and won&apos;t contact you about it.</p>
              <p className="mt-3">Like most websites, our hosting provider also processes technical information such as your IP address when you visit or submit the form. We use it to deliver the site and to protect the form from spam and abuse. We do not collect payment information.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">3. Analytics and Advertising Measurement</h2>
              <p>We use two measurement tools to understand how visitors find and use this site, and whether our advertising works:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><strong>Google Analytics</strong>, which tells us which pages are visited, how people arrive (for example, from a search or a Facebook post) and how many consultation requests the site receives</li>
                <li><strong>Meta Pixel</strong>, which tells Meta (Facebook) when someone visits the site or sends a consultation request, so we can measure and improve our Facebook advertising</li>
              </ul>
              <p className="mt-3">These tools set cookies and receive information such as the pages you view, your browser and device type, your approximate location, and the fact that a form was submitted. Google Analytics also receives which general options were chosen in the AI Opportunity Finder (for example &ldquo;home or trade services&rdquo; and the recommended service), so we can see which recommendations people find useful. They do <strong>not</strong> receive the contents of the form: your name, email address, phone number and message are never sent to Google Analytics or Meta. Google and Meta handle this information under their own privacy policies (<a href="https://policies.google.com/privacy" className="text-accent underline underline-offset-2 hover:text-ink" target="_blank" rel="noopener noreferrer">Google</a>, <a href="https://www.facebook.com/privacy/policy/" className="text-accent underline underline-offset-2 hover:text-ink" target="_blank" rel="noopener noreferrer">Meta</a>).</p>
              <p className="mt-3">You can opt out in any of these ways:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Turn on <strong>Global Privacy Control</strong> in your browser. When we receive this signal, neither tool loads at all.</li>
                <li>Block cookies or use a tracker-blocking extension in your browser.</li>
                <li>Install the <a href="https://tools.google.com/dlpage/gaoptout" className="text-accent underline underline-offset-2 hover:text-ink" target="_blank" rel="noopener noreferrer">Google Analytics opt-out browser add-on</a>.</li>
                <li>Manage how Meta uses activity from other websites in your <a href="https://www.facebook.com/adpreferences/ad_settings" className="text-accent underline underline-offset-2 hover:text-ink" target="_blank" rel="noopener noreferrer">Facebook ad preferences</a>.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">4. Why We Collect It</h2>
              <p>We use the information you submit only to:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Respond to your inquiry and arrange your consultation</li>
                <li>Understand your business before we talk</li>
                <li>Send you a confirmation that we received your request</li>
                <li>Keep a record of inquiries so none are lost</li>
                <li>Email you your AI Opportunity Finder result, if you ask for it, and follow up only if you asked us to</li>
              </ul>
              <p className="mt-3">We do not sell or rent the information you submit, and we do not share it with anyone for their marketing.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">5. How It Is Processed</h2>
              <p>When you submit the form, your information is:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Sent to us by email, and a confirmation is sent to you, using <strong>Resend</strong>, an email delivery service</li>
                <li>Recorded in a private <strong>Google Sheet</strong> that only Ward Consulting can access</li>
                <li>Added to our private customer records, kept in Ward Consulting&apos;s own Google account and on our own computer, so we can follow up as you asked</li>
                <li>Handled by our website host, <strong>Vercel</strong>, which runs the form</li>
              </ul>
              <p className="mt-3">These providers process information on our behalf to deliver these services. Our server logs record whether a submission succeeded, along with a reference number, but not the personal details or message you submit.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">6. How Long We Keep It</h2>
              <p>We keep inquiry records for as long as they are useful for responding to you and for our ordinary business records. You can ask us to delete your information at any time.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">7. Your Choices</h2>
              <p>To ask what information we hold about you, correct it, or have it deleted, email us at hello@wardconsultingco.com. We will respond and, for deletion requests, remove your information from our records within 7 business days.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">8. Contact</h2>
              <p>If you have any questions about this privacy policy, please reach out:</p>
              <ul className="list-none mt-2 space-y-1">
                <li>Email: <a href="mailto:hello@wardconsultingco.com" className="text-accent underline underline-offset-2 hover:text-ink">hello@wardconsultingco.com</a></li>
                <li>Phone: <a href="tel:6156639319" className="text-accent underline underline-offset-2 hover:text-ink">(615) 663-9319</a></li>
              </ul>
            </div>

          </div>

          <div className="mt-12">
            <Link href="/" className="tap text-accent underline underline-offset-2 hover:text-ink text-sm">← Back to Home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
