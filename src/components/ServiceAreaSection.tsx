import { useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { BUSINESS_INFO, NEIGHBORHOOD_NODES, type NeighborhoodNode } from '../data/business';

interface ServiceAreaSectionProps {
  onSelectNeighborhood: (neighborhoodName: string) => void;
}

export function ServiceAreaSection({ onSelectNeighborhood }: ServiceAreaSectionProps) {
  const [activeNode, setActiveNode] = useState<NeighborhoodNode>(NEIGHBORHOOD_NODES[0]);

  const handleRequestInArea = (nodeName: string) => {
    onSelectNeighborhood(nodeName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="service-area" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#00a6fb] uppercase">
              Los Angeles &amp; Plaza Americana
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Serving Los Angeles from Plaza Americana
            </h2>
          </div>

          <a
            href={BUSINESS_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-700/80 bg-[#121824] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#00a6fb]/60 hover:text-white whitespace-nowrap shrink-0 md:self-auto"
          >
            <MapPin className="h-4 w-4 text-[#ff5e15]" aria-hidden="true" />
            <span>1901 E Gage Ave, LA 90001</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Map + Active Neighborhood Details */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Stylized Interactive LA Vector Map */}
          <div className="glass-panel relative overflow-hidden rounded-2xl p-4 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-white sm:text-lg">
                  Los Angeles &amp; Plaza Americana Area Map
                </h3>
                <p className="text-xs text-slate-400">
                  Select Plaza Americana or nearby areas we may serve — call to confirm
                </p>
              </div>
              <span className="font-mono text-xs text-[#00a6fb] tabular-nums">
                33.989° N · 118.238° W
              </span>
            </div>

            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl border border-slate-800/90 bg-[#070d1e]">
              {/* Subtle Coordinate Grid & LA Corridors */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                <defs>
                  <pattern id="la-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="rgba(148, 163, 184, 0.08)"
                      strokeWidth="0.3"
                    />
                  </pattern>
                  <radialGradient id="hub-glow" cx="52%" cy="56%" r="48%">
                    <stop offset="0%" stopColor="rgba(0, 166, 251, 0.24)" />
                    <stop offset="55%" stopColor="rgba(0, 166, 251, 0.06)" />
                    <stop offset="100%" stopColor="rgba(7, 13, 30, 0)" />
                  </radialGradient>
                </defs>

                <rect width="100" height="100" fill="url(#la-grid)" />
                <rect width="100" height="100" fill="url(#hub-glow)" />

                {/* Dispatch Radius Rings centered on 1901 E Gage Ave */}
                <circle
                  cx="52"
                  cy="56"
                  r="14"
                  fill="none"
                  stroke="rgba(255, 94, 21, 0.35)"
                  strokeWidth="0.4"
                  strokeDasharray="1.5 1.5"
                />
                <circle
                  cx="52"
                  cy="56"
                  r="28"
                  fill="none"
                  stroke="rgba(0, 166, 251, 0.28)"
                  strokeWidth="0.4"
                  strokeDasharray="2 2"
                />
                <circle
                  cx="52"
                  cy="56"
                  r="42"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.18)"
                  strokeWidth="0.35"
                />

                {/* Stylized LA Arterials: I-10, I-110, I-710, E Gage Ave */}
                <path
                  d="M 4 36 Q 38 30 96 28"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.25)"
                  strokeWidth="0.55"
                />
                <path
                  d="M 42 4 L 38 96"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.25)"
                  strokeWidth="0.55"
                />
                <path
                  d="M 76 6 Q 74 54 78 96"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.22)"
                  strokeWidth="0.5"
                />
                <path
                  d="M 14 56 L 88 56"
                  fill="none"
                  stroke="rgba(0, 166, 251, 0.32)"
                  strokeWidth="0.5"
                />
              </svg>

              {/* Highway & Street Labels */}
              <span className="pointer-events-none absolute top-[26%] left-[8%] font-mono text-[10px] font-medium text-slate-500">
                I-10 Corridor
              </span>
              <span className="pointer-events-none absolute top-[8%] left-[41%] font-mono text-[10px] font-medium text-slate-500">
                I-110
              </span>
              <span className="pointer-events-none absolute top-[14%] right-[14%] font-mono text-[10px] font-medium text-slate-500">
                I-710
              </span>
              <span className="pointer-events-none absolute top-[58%] left-[12%] font-mono text-[10px] font-medium text-[#00a6fb]/80">
                E Gage Ave
              </span>

              {/* Interactive Neighborhood Pins */}
              {NEIGHBORHOOD_NODES.map((node) => {
                const isSelected = activeNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNode(node)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    aria-pressed={isSelected}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected ? 'z-20' : 'z-10'
                    }`}
                  >
                    <span
                      className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-all duration-150 whitespace-nowrap sm:px-2.5 sm:text-xs ${
                        node.isHub
                          ? isSelected
                            ? 'border-[#ff8a52] bg-[#ff5e15] text-white shadow-lg shadow-[#ff5e15]/40'
                            : 'border-[#ff5e15]/60 bg-[#121824]/95 text-[#ff874f] hover:border-[#ff5e15] hover:text-white'
                          : isSelected
                            ? 'border-[#5ec7ff] bg-[#00a6fb] text-[#070d1e] shadow-lg shadow-[#00a6fb]/35'
                            : 'border-slate-700/90 bg-[#121824]/92 text-slate-200 hover:border-[#00a6fb]/70 hover:text-white'
                      }`}
                    >
                      <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline">
                        {node.isHub ? 'HQ · Plaza Americana' : node.name.split('&')[0].trim()}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Coverage Details & Neighborhood Quick Select */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* Active Selected Neighborhood Card */}
            <div className="glass-panel flex-1 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#00a6fb] uppercase">
                    {activeNode.zoneLabel}
                  </p>
                  <h3 className="font-display mt-1 text-xl font-bold text-white sm:text-2xl">
                    {activeNode.name}
                  </h3>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-[#070d1e] text-[#ff5e15]">
                  <Navigation className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeNode.summary}
              </p>

              <div className="mt-5 rounded-xl border border-slate-800/90 bg-[#070d1e]/75 px-4 py-3">
                <p className="text-xs text-slate-400">
                  {activeNode.isHub ? 'Primary ZIP Code' : 'ZIP Codes (Call to Confirm)'}
                </p>
                <p className="font-mono mt-1 text-sm font-semibold text-white tabular-nums">
                  {activeNode.zipCodes}
                </p>
              </div>

              {/* Address Badge */}
              <div className="mt-5 rounded-xl border border-[#00a6fb]/25 bg-[#00a6fb]/8 p-4">
                <p className="text-xs font-semibold text-[#5ec7ff]">Official Los Angeles Address</p>
                <p className="mt-1 text-sm font-medium text-white">
                  {BUSINESS_INFO.fullAddress}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {BUSINESS_INFO.areaContext} · {BUSINESS_INFO.hoursFull}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => handleRequestInArea(activeNode.name)}
                  className="glow-blue-btn inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#00a6fb] px-4 py-3 text-sm font-bold text-[#070d1e] transition-all hover:bg-[#33b8fc] whitespace-nowrap"
                >
                  <span>Request Service Here</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#121824] px-4 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quick Neighborhood Selector List */}
            <div className="glass-panel rounded-2xl p-5">
              <p className="mb-1 text-xs font-semibold tracking-wide text-slate-300 uppercase">
                Los Angeles &amp; Plaza Americana
              </p>
              <p className="mb-3 text-xs text-slate-400">
                Nearby areas we may serve - call to confirm
              </p>
              <div className="flex flex-wrap gap-2">
                {NEIGHBORHOOD_NODES.map((node) => {
                  const isSelected = activeNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNode(node)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'border-[#00a6fb] bg-[#00a6fb]/18 text-white'
                          : 'border-slate-800 bg-[#070d1e]/70 text-slate-300 hover:border-slate-600 hover:text-white'
                      }`}
                    >
                      {node.isHub ? 'Plaza Americana (90001)' : node.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
