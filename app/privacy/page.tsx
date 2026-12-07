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
      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-paper">
        <div className="max-w-3xl mx-auto prose prose-slate">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
          <p className="text-slate-500 text-sm mb-10">Last updated: December 2026</p>

          <div className="space-y-8 text-slate-600 leading-relaxed">

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">1. Who We Are</h2>
              <p>Ward Consulting LLC is an AI consulting and implementation company based in Middle Tennessee. We help small businesses adopt AI, automate workflows and build websites. This policy explains what information we collect through wardconsultingco.com, why, and what happens to it.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">2. Information We Collect</h2>
              <p>When you submit the consultation request form, we collect:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Your name and business name</li>
                <li>Your email address</li>
                <li>Your phone number and business website, if you provide them</li>
                <li>Your type of business</li>
                <li>The kind of help you&apos;re looking for</li>
                <li>The description you write of what you&apos;d like help with</li>
              </ul>
              <p className="mt-3">Like most websites, our hosting provider also processes technical information such as your IP address when you visit or submit the form. We use it to deliver the site and to protect the form from spam and abuse. We do not collect payment information, and we do not use cookies for tracking or advertising.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">3. Why We Collect It</h2>
              <p>We use the information you submit only to:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Respond to your inquiry and arrange your consultation</li>
                <li>Understand your business before we talk</li>
                <li>Send you a confirmation that we received your request</li>
                <li>Keep a record of inquiries so none are lost</li>
              </ul>
              <p className="mt-3">We do not sell or rent your information, and we do not share it with anyone for their marketing.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">4. How It Is Processed</h2>
              <p>When you submit the form, your information is:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Sent to us by email, and a confirmation is sent to you, using <strong>Resend</strong>, an email delivery service</li>
                <li>Recorded in a private <strong>Google Sheet</strong> that only Ward Consulting can access</li>
                <li>Handled by our website host, <strong>Vercel</strong>, which runs the form</li>
              </ul>
              <p className="mt-3">These providers process information on our behalf to deliver these services. Our server logs record whether a submission succeeded, along with a reference number, but not the personal details or message you submit.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">5. How Long We Keep It</h2>
              <p>We keep inquiry records for as long as they are useful for responding to you and for our ordinary business records. You can ask us to delete your information at any time.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">6. Your Choices</h2>
              <p>To ask what information we hold about you, correct it, or have it deleted, email us at wardconsulting99@gmail.com. We will respond and, for deletion requests, remove your information from our records within 7 business days.</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">7. Contact</h2>
              <p>If you have any questions about this privacy policy, please reach out:</p>
              <ul className="list-none mt-2 space-y-1">
                <li>Email: <a href="mailto:wardconsulting99@gmail.com" className="text-blue-600 hover:underline">wardconsulting99@gmail.com</a></li>
                <li>Phone: <a href="tel:6156639319" className="text-blue-600 hover:underline">(615) 663-9319</a></li>
              </ul>
            </div>

          </div>

          <div className="mt-12">
            <Link href="/" className="text-blue-600 hover:underline text-sm">← Back to Home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
