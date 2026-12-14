import { ArrowUpRight, Droplets, Gauge, Trash2, Wrench } from 'lucide-react';
import { SERVICES, type ServiceValue } from '../data/business';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService: (service: ServiceValue) => void;
}

function getServiceIcon(id: string) {
  switch (id) {
    case 'emergency-plumbing-repairs':
      return Wrench;
    case 'water-softener-installation':
      return Droplets;
    case 'backflow-testing':
      return Gauge;
    default:
      return Trash2;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleBookClick = (serviceValue: ServiceValue) => {
    onSelectService(serviceValue);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#00a6fb] uppercase">
              Core Residential Services
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Focused Plumbing Solutions Built for Los Angeles Homes
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            From middle-of-the-night pipe emergencies to scheduled installations and annual
            backflow compliance, every call is handled directly by our local LA team.
          </p>
        </div>

        {/* 4 Core Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = getServiceIcon(service.id);
            const isEmergency = service.accent === 'orange';

            return (
              <article
                key={service.id}
                className="glass-panel group flex flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-1"
              >
                {/* 4:3 Photography Header */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0a1128]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0d1424] via-[#0d1424]/25 to-transparent"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2.5">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border backdrop-blur-md ${
                        isEmergency
                          ? 'border-[#ff5e15]/45 bg-[#ff5e15]/20 text-[#ff874f]'
                          : 'border-[#00a6fb]/45 bg-[#00a6fb]/20 text-[#53c4ff]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-200 drop-shadow">
                      {service.index}.
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {service.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400">
                      {service.highlights.map((item, idx) => (
                        <span key={item} className="inline-flex items-center gap-2.5">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-slate-600">
                              ·
                            </span>
                          )}
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-800/80 pt-5">
                    <button
                      type="button"
                      onClick={() => handleBookClick(service.dropdownValue)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isEmergency
                          ? 'bg-[#ff5e15]/15 text-[#ff834a] border border-[#ff5e15]/35 hover:bg-[#ff5e15] hover:text-white focus-visible:outline-[#ff5e15]'
                          : 'bg-[#00a6fb]/12 text-[#5ec7ff] border border-[#00a6fb]/30 hover:bg-[#00a6fb] hover:text-[#070d1e] focus-visible:outline-[#00a6fb]'
                      }`}
                    >
                      <span>Book Service</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
