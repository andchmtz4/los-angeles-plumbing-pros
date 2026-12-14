import { ArrowRight, Clock, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO, HERO_MEDIA } from '../data/business';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-b from-[#070d1e] via-[#0a1128] to-[#070d1e] pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20"
    >
      {/* Subtle Decorative Background Radial Blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#00a6fb]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#ff5e15]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-slate-300 sm:text-sm">
              <span className="text-[#00a6fb] font-semibold">Los Angeles, California</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Plaza Americana &amp; Greater LA</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-[#ff5e15] font-semibold">24/7 Emergency Dispatch</span>
            </div>

            <h1
              className="font-display max-w-2xl text-[clamp(2.25rem,4.3vw,3.85rem)] font-extrabold leading-[1.06] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              24/7 Rapid Emergency Residential Plumbing Across Los Angeles
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Round-the-clock residential plumbing service for urgent pipe leaks, burst lines, water
              softener installations, annual backflow testing, and kitchen garbage disposals across
              Los Angeles.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="glow-orange-btn inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#ff5e15] px-6 py-3.5 text-sm font-bold text-white transition-all duration-150 hover:bg-[#ff6d2b] active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
              >
                <Phone className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay} Now</span>
              </a>

              <a
                href="#contact"
                className="glow-blue-btn inline-flex items-center justify-center gap-2 rounded-xl border border-[#00a6fb]/40 bg-[#0d1935]/85 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-150 hover:border-[#00a6fb] hover:bg-[#102247] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a6fb] sm:text-base"
              >
                <span>Request Service Online</span>
                <ArrowRight className="h-4 w-4 text-[#00a6fb]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Photographic Column */}
          <div className="lg:col-span-5">
            <div className="glass-panel relative h-full min-h-[290px] overflow-hidden rounded-2xl border border-slate-700/60 sm:min-h-[360px] lg:min-h-[430px]">
              <ResilientImage
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                loading="eager"
                fallbackTitle="24/7 Emergency Plumbing Dispatch"
                className="h-full w-full object-cover object-center lg:h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070d1e]/92 via-[#070d1e]/25 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-4">
                  <div>
                    <p className="text-xs font-medium text-slate-300">Dispatch Base</p>
                    <p className="font-display mt-0.5 text-sm font-bold text-white sm:text-base">
                      {BUSINESS_INFO.addressLine1} · {BUSINESS_INFO.areaContext}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-medium text-slate-300">Direct Line</p>
                    <p className="font-mono mt-0.5 text-sm font-semibold text-[#00a6fb] tabular-nums">
                      {BUSINESS_INFO.phoneShort}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Verified Highlights Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="glass-panel flex items-center gap-4 rounded-xl px-5 py-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#ff5e15]/30 bg-[#ff5e15]/12 text-[#ff5e15]">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                24 Hours / 7 Days
              </p>
              <p className="text-xs text-slate-400">Open 24/7/365 for residential calls</p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="5.0 Stars based on 12 Google reviews - View Google Maps profile"
            className="glass-panel group flex items-center gap-4 rounded-xl px-5 py-4 transition-colors hover:border-amber-400/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-amber-400/30 bg-amber-400/12 text-amber-400">
              <Star className="h-5 w-5 fill-amber-400" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white transition-colors group-hover:text-amber-300 sm:text-base tabular-nums">
                5.0 ★ Google Rated
              </p>
              <p className="text-xs text-slate-400 tabular-nums">
                Based on {BUSINESS_INFO.googleReviewCount} Google reviews · View profile
              </p>
            </div>
          </a>

          <div className="glass-panel flex items-center gap-4 rounded-xl px-5 py-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#00a6fb]/30 bg-[#00a6fb]/12 text-[#00a6fb]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                Local LA Plumbers
              </p>
              <p className="text-xs text-slate-400">Plaza Americana &amp; Los Angeles neighborhoods</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
