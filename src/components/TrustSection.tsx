import { CheckCircle2, Clock, ExternalLink, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

const VERIFIED_PILLARS = [
  {
    title: 'Direct Residential Focus',
    description:
      'Focused on residential homeowners in Los Angeles—from urgent leak containment to clean kitchen and utility room installations.',
  },
  {
    title: 'Plaza Americana Neighborhood Roots',
    description:
      'Based right at 1901 E Gage Ave in the Plaza Americana area of Los Angeles, serving our local neighborhood.',
  },
  {
    title: 'Around-the-Clock Availability',
    description:
      'Open 24 hours a day, 7 days a week for Los Angeles households, including late nights, weekends, and holidays.',
  },
];

export function TrustSection() {
  return (
    <section
      id="trust"
      className="relative border-y border-slate-800/70 bg-[#0a1128]/70 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00a6fb]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Google Rating Proof */}
            <div className="lg:col-span-6">
              <a
                href={BUSINESS_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                <div className="inline-flex items-center gap-1.5 text-amber-400" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((starIndex) => (
                    <Star key={starIndex} className="h-6 w-6 fill-amber-400" aria-hidden="true" />
                  ))}
                </div>

                <h2
                  className="font-display mt-5 text-3xl font-bold tracking-tight text-white transition-colors group-hover:text-slate-100 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  Rated <span className="tabular-nums text-amber-300">{BUSINESS_INFO.googleRating}</span>{' '}
                  Stars across{' '}
                  <span className="tabular-nums text-[#00a6fb]">
                    {BUSINESS_INFO.googleReviewCount}
                  </span>{' '}
                  Google Reviews
                </h2>

                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5ec7ff] underline decoration-[#00a6fb]/40 underline-offset-4 group-hover:text-white">
                  <span>View Google Maps Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                Feedback shared by homeowners across the Plaza Americana area and Los Angeles who
                worked with{' '}
                <span className="font-semibold text-white">{BUSINESS_INFO.name}</span> for
                emergency repairs and residential plumbing projects.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-800/80 pt-6 text-sm text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#00a6fb]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.areaContext}, LA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#ff5e15]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.hoursFull}</span>
                </div>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-[#00a6fb]"
                >
                  <Phone className="h-4 w-4 text-[#ff5e15]" aria-hidden="true" />
                  <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Community Trust Pillars (Strict Verified Facts Only) */}
            <div className="flex flex-col gap-5 lg:col-span-6">
              {VERIFIED_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-800/90 bg-[#070d1e]/75 p-5 sm:p-6"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#00a6fb]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-bold text-white sm:text-lg">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
