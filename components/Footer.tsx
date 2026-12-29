import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-slate-400 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
          {/* Brand */}
          <div className="max-w-sm">
            <span className="text-lg font-bold text-white">
              Ward <span className="text-blue-300">Consulting</span>
            </span>
            <p className="text-xs font-medium text-slate-400 mt-1">
              AI consulting &amp; implementation
            </p>
            <p className="text-sm mt-4 leading-relaxed">
              Practical AI consulting and implementation, business automation and websites for small businesses in Murfreesboro, Smyrna, Nashville and surrounding Middle Tennessee communities — and for businesses anywhere, remotely.
            </p>
            {/* Contact info */}
            <div className="mt-5 sm:space-y-2">
              <a href="tel:6156639319" className="flex items-center gap-2 min-h-11 sm:min-h-0 text-sm hover:text-white transition-colors">
                <svg className="w-4 h-4 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (615) 663-9319
              </a>
              <a href="mailto:hello@wardconsultingco.com" className="flex items-center gap-2 min-h-11 sm:min-h-0 text-sm hover:text-white transition-colors">
                <svg className="w-4 h-4 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                hello@wardconsultingco.com
              </a>
              <a
                href="https://www.facebook.com/wardconsultingtn"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 min-h-11 sm:min-h-0 text-sm hover:text-white transition-colors"
              >
                <svg className="w-4 h-4 text-blue-300" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
                </svg>
                Follow us on Facebook
              </a>
              <p className="flex items-center gap-2 text-sm">
                <svg className="w-4 h-4 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Middle Tennessee · Remote clients welcome
              </p>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex flex-col sm:flex-row gap-10">
            <div>
              <p className="text-white text-sm font-semibold mb-3">Services</p>
              <ul className="sm:space-y-1 text-sm">
                <li><Link href="/services#ai-consulting" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">AI Consulting &amp; Implementation</Link></li>
                <li><Link href="/chatgpt-claude-training" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">ChatGPT &amp; Claude Training</Link></li>
                <li><Link href="/ai-tools" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">AI Tools, Plugins &amp; Integrations</Link></li>
                <li><Link href="/services#ai-receptionist" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">AI Phone Receptionist</Link></li>
                <li><Link href="/services#process-automation" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">Business Process Automation</Link></li>
                <li><Link href="/services#customer-automation" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">Customer &amp; Sales Automation</Link></li>
                <li><Link href="/services#websites" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">Websites &amp; Digital Solutions</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white text-sm font-semibold mb-3">Resources</p>
              <ul className="sm:space-y-1 text-sm">
                <li><Link href="/ai-opportunity-finder" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">AI Opportunity Finder</Link></li>
                <li><Link href="/ai-for-home-service-businesses" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">AI for Home Service Businesses</Link></li>
                <li><Link href="/ai-for-professional-offices" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">AI for Professional Offices</Link></li>
                <li><Link href="/ai-for-quickbooks" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">AI for QuickBooks</Link></li>
                <li><Link href="/guides/ai-tasks-checklist" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">Free AI Checklist</Link></li>
                <li><Link href="/guides" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">Guides</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white text-sm font-semibold mb-3">Company</p>
              <ul className="sm:space-y-1 text-sm">
                <li><Link href="/our-work" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">Our Work</Link></li>
                <li><Link href="/#process" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="/#about" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">About</Link></li>
                <li><Link href="/#faq" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="/#contact" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">Send us a message</Link></li>
                <li><Link href="/privacy" className="inline-block py-2.5 sm:py-1 hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-xs text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>© {currentYear} Ward Consulting. All rights reserved.</span>
          {/* Each link carries a leading dot; the row is pulled left by one dot width inside a clipping wrapper, so the
              dot that starts a line (after a wrap on phones) is hidden. -m-1 p-1 leaves room for focus outlines. */}
          <span className="block -m-1 p-1 overflow-hidden">
            <span className="-ml-5 flex flex-wrap items-center gap-y-1">
              <span className="flex items-center">
                <span className="w-5 text-center" aria-hidden="true">·</span>
                <Link href="/ai-consulting-murfreesboro-tn" className="inline-block py-2.5 sm:py-1.5 hover:text-white transition-colors">AI consulting in Murfreesboro &amp; Rutherford County</Link>
              </span>
              <span className="flex items-center">
                <span className="w-5 text-center" aria-hidden="true">·</span>
                <Link href="/ai-consulting-nashville-tn" className="inline-block py-2.5 sm:py-1.5 hover:text-white transition-colors">Nashville &amp; Middle Tennessee</Link>
              </span>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
