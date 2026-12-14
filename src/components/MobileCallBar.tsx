import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#ff5e15]/40 bg-[#070d1e]/95 px-3 py-2 backdrop-blur-lg md:hidden">
      <a
        href={BUSINESS_INFO.phoneHref}
        className="glow-orange-btn flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#ff5e15] text-sm font-bold text-white transition-transform active:scale-[0.99]"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        <span className="tabular-nums">Call Now · {BUSINESS_INFO.phoneDisplay}</span>
      </a>
    </div>
  );
}
