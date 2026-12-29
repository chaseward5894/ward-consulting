"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BookCall from "@/components/BookCall";
import { MESSAGE_LABEL } from "@/lib/cta";

const links = [
  { href: "/services", label: "Services" },
  { href: "/ai-tools", label: "AI Tools" },
  { href: "/our-work", label: "Our Work" },
  { href: "/guides", label: "Guides" },
  { href: "/#about", label: "About" },
  { href: "/ai-opportunity-finder", label: "Opportunity Finder" },
];

const PHONE = "tel:6156639319";

function PhoneIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // A link is "current" when it points at this page (or a page under it, e.g. one guide under /guides)
  const isCurrent = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the phone menu is open: Escape closes it and the page behind doesn't scroll
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Close the menu after navigating
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <nav
      aria-label="Main"
      className={`fixed top-0 left-0 right-0 z-50 bg-paper/90 backdrop-blur border-b transition-colors ${
        scrolled || menuOpen ? "border-slate-200" : "border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="text-lg max-[359px]:text-base font-bold text-ink tracking-tight whitespace-nowrap">
              Ward <span className="text-accent">Consulting</span>
            </span>
            <span className="hidden sm:block text-xs font-medium text-slate-500 mt-1">AI consulting &amp; implementation</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-7">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={`text-sm whitespace-nowrap transition-colors aria-[current=page]:text-ink aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:underline-offset-8 aria-[current=page]:decoration-2 aria-[current=page]:decoration-accent ${
                  isCurrent(link.href) ? "" : "text-slate-600 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <BookCall
              where="navbar"
              fallback
              className="inline-flex items-center gap-1.5 bg-ink hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap"
            />
          </div>

          {/* Phone: call, book and the menu, all within thumb reach */}
          <div className="flex lg:hidden items-center gap-1">
            <a href={PHONE} aria-label="Call (615) 663-9319" className="flex-shrink-0 w-11 h-11 inline-flex items-center justify-center rounded-lg text-ink hover:bg-surface">
              <PhoneIcon />
            </a>
            <BookCall
              where="navbar_mobile"
              label={
                // One wrapper span: in the inline-flex button a bare inner span becomes a flex item and loses its leading space ("Booka call")
                <span>
                  Book<span className="max-[359px]:hidden"> a call</span>
                </span>
              }
              icon={false}
              fallback
              className="inline-flex items-center h-11 bg-ink hover:bg-slate-800 text-white text-sm font-semibold px-4 rounded-lg transition-colors whitespace-nowrap"
            />
            <button
              className="w-11 h-11 -mr-2 inline-flex items-center justify-center text-slate-700 hover:text-ink"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu, over a dimmed page that closes it when tapped */}
      {menuOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            className="lg:hidden absolute inset-x-0 top-16 h-dvh bg-ink/40"
            onClick={() => setMenuOpen(false)}
          />
          <div id="mobile-menu" className="lg:hidden relative max-h-[calc(100dvh-4rem)] overflow-y-auto bg-paper border-t border-slate-200 px-4 py-4">
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isCurrent(link.href) ? "page" : undefined}
                    className="block py-3 text-base text-slate-700 hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-1 gap-2">
              <BookCall
                where="mobile_menu"
                fallback
                className="flex items-center justify-center gap-2 bg-ink text-white text-base font-semibold px-5 py-3.5 rounded-lg"
              />
              <a href={PHONE} className="flex items-center justify-center gap-2 border border-line-strong text-ink text-base font-semibold px-5 py-3.5 rounded-lg">
                <PhoneIcon className="w-4 h-4" />
                Call (615) 663-9319
              </a>
              <Link
                href="/#contact"
                className="block py-3 text-center text-base font-medium text-ink underline underline-offset-4"
                onClick={() => setMenuOpen(false)}
              >
                {MESSAGE_LABEL}
              </Link>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
