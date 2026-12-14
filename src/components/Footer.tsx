import { useState } from 'react';
import { Clock, MapPin, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

type LegalModalType = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="border-t border-slate-800/80 bg-[#050914] pt-14 pb-24 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Complete Hours, Location & Contact Card */}
          <div className="glass-panel mb-12 grid grid-cols-1 gap-6 rounded-2xl p-6 sm:p-8 md:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#ff5e15]/35 bg-[#ff5e15]/12 text-[#ff5e15]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase">Emergency Phone</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-display mt-1 block text-lg font-bold text-white transition-colors hover:text-[#ff874f] tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <p className="mt-0.5 text-xs text-slate-400">Tap to call 24/7 dispatch</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00a6fb]/35 bg-[#00a6fb]/12 text-[#00a6fb]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase">Address</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {BUSINESS_INFO.fullAddress}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{BUSINESS_INFO.areaContext}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00a6fb]/35 bg-[#00a6fb]/12 text-[#00a6fb]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase">Hours</p>
                <p className="mt-1 text-sm font-semibold text-white">
                  {BUSINESS_INFO.hoursShort}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">24/7/365 Emergency Residential</p>
              </div>
            </div>
          </div>

          {/* Footer Navigation & Copyright */}
          <div className="flex flex-col justify-between gap-6 border-t border-slate-800/80 pt-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-base font-bold text-white">{BUSINESS_INFO.name}</p>
              <p className="mt-1 text-xs text-slate-400">
                © {currentYear} {BUSINESS_INFO.name}. All rights reserved.
              </p>
            </div>

            <nav aria-label="Footer Quick Links" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <a href="#services" className="transition-colors hover:text-white">
                Services
              </a>
              <a href="#trust" className="transition-colors hover:text-white">
                Reviews
              </a>
              <a href="#service-area" className="transition-colors hover:text-white">
                Service Area
              </a>
              <a href="#faq" className="transition-colors hover:text-white">
                FAQ
              </a>
              <a href="#contact" className="transition-colors hover:text-white">
                Contact
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-semibold text-[#ff874f] transition-colors hover:text-white tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </nav>

            <div className="flex items-center gap-4 text-xs text-slate-500">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="transition-colors hover:text-slate-300"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="transition-colors hover:text-slate-300"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy / Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="glass-panel relative w-full max-w-lg rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <h3 id="legal-modal-title" className="font-display text-lg font-bold text-white">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    Service details entered in the request form are formatted on your device into an
                    SMS text message addressed to{' '}
                    <span className="font-semibold text-white">{BUSINESS_INFO.phoneDisplay}</span>{' '}
                    and are not stored on external servers.
                  </p>
                  <p>
                    Calling{' '}
                    <span className="font-semibold text-white">{BUSINESS_INFO.phoneDisplay}</span>{' '}
                    directly is the fastest way to reach {BUSINESS_INFO.name} 24/7.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    {BUSINESS_INFO.name} provides 24/7 emergency residential plumbing, water
                    softener installation, backflow testing, and garbage disposal installation in
                    Los Angeles, California.
                  </p>
                  <p>
                    Calling{' '}
                    <span className="font-semibold text-white">{BUSINESS_INFO.phoneDisplay}</span>{' '}
                    is the fastest way to reach us 24/7 and confirm availability for your area.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="rounded-xl bg-[#00a6fb] px-4 py-2 text-sm font-bold text-[#070d1e] hover:bg-[#33b8fc]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
