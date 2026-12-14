import { useState } from 'react';
import { Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Trust', href: '#trust' },
  { label: 'Service Area', href: '#service-area' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="glass-header sticky top-0 z-50 w-full">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[74px] lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="font-display flex items-center gap-2.5 text-base font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00a6fb] sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00a6fb]/35 bg-[#00a6fb]/15 text-[#00a6fb]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2.2">
              <path d="M12 2.5C12 2.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 2.5 12 2.5Z" />
              <path d="M9.5 15.5a3 3 0 0 0 3 3" strokeLinecap="round" />
            </svg>
          </span>
          <span>{BUSINESS_INFO.name}</span>
        </a>

        {/* Zone 2: Navigation Anchors */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#00a6fb] after:transition-all after:duration-200 hover:after:w-full whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00a6fb]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Availability Indicator & Primary Call CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden xl:flex items-center gap-1.5 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0">
            <ShieldCheck className="h-3.5 w-3.5 text-[#00a6fb]" aria-hidden="true" />
            <span>24/7 Emergency Service Available</span>
          </div>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="glow-orange-btn hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#ff5e15] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#ff6d2b] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:px-5 lg:py-2.5 lg:text-sm"
          >
            <Phone className="h-3.5 w-3.5 lg:h-4 lg:w-4" aria-hidden="true" />
            <span className="tabular-nums">Call {BUSINESS_INFO.phoneShort}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#121824] text-slate-200 transition-colors hover:border-[#00a6fb]/50 hover:text-white lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a6fb]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-800/80 bg-[#070d1e]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#00a6fb]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>24/7 Emergency Service Available</span>
          </div>
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/60 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
