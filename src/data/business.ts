export type ServiceValue =
  | 'Emergency Plumbing Repairs'
  | 'Water Softener Installation'
  | 'Backflow Testing & Inspection'
  | 'Garbage Disposal Installation'
  | 'Other';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  dropdownValue: ServiceValue;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  accent: 'orange' | 'blue';
}

export interface NeighborhoodNode {
  id: string;
  name: string;
  zoneLabel: string;
  zipCodes: string;
  summary: string;
  x: number;
  y: number;
  isHub?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: 'Los Angeles Plumbing Pros',
  category: 'Plumber, Emergency Residential Plumbing',
  addressLine1: '1901 E Gage Ave',
  addressLine2: 'Los Angeles, CA 90001, United States',
  fullAddress: '1901 E Gage Ave, Los Angeles, CA 90001, United States',
  areaContext: 'Plaza Americana area',
  phoneDisplay: '+1 310-861-9785',
  phoneShort: '(310) 861-9785',
  phoneHref: 'tel:+13108619785',
  hoursShort: 'Open 24 Hours / 7 Days a week',
  hoursFull: 'Open 24 Hours, 7 days a week (24/7/365)',
  googleRating: '5.0',
  googleReviewCount: 12,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1901+E+Gage+Ave,+Los+Angeles,+CA+90001,+United+States',
  googleReviewsUrl: 'https://maps.app.goo.gl/zQcSqk2KoHgPA17D9',
} as const;

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_plumbing_emergency_1797215327361.jpg',
  alt: 'Emergency residential plumber inspecting copper water manifolds and brass valves in a Los Angeles home',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'emergency-plumbing-repairs',
    index: '01',
    title: 'Emergency Plumbing Repairs',
    dropdownValue: 'Emergency Plumbing Repairs',
    description:
      'Rapid response for urgent pipe leaks, burst lines, sudden shutoff failures, and residential plumbing emergencies day or night.',
    highlights: ['24/7/365 Dispatch', 'Burst & Leak Containment', 'Main Shutoff Valve Repair'],
    image: '/src/assets/images/service_emergency_repair_1797215326402.jpg',
    imageAlt: 'Heavy-duty copper pipe fittings, precision brass ball valve, and steel pipe wrench',
    accent: 'orange',
  },
  {
    id: 'water-softener-installation',
    index: '02',
    title: 'Water Softener Installation',
    dropdownValue: 'Water Softener Installation',
    description:
      'Professional residential water filtration and softening systems engineered to protect Los Angeles home plumbing and fixtures from mineral buildup.',
    highlights: ['Whole-Home Softening', 'Clean Copper Tie-Ins', 'Residential Filtration Setup'],
    image: '/src/assets/images/service_water_softener_1797215328606.jpg',
    imageAlt: 'Residential stainless steel whole-home water softener and filtration tanks',
    accent: 'blue',
  },
  {
    id: 'backflow-testing',
    index: '03',
    title: 'Backflow Testing & Annual Inspection',
    dropdownValue: 'Backflow Testing & Inspection',
    description:
      'Residential backflow prevention testing, compliance checks, and annual inspections to help keep home water supplies safe and code-compliant.',
    highlights: ['Annual Compliance Checks', 'Calibrated Gauge Testing', 'Valve Assembly Inspection'],
    image: '/src/assets/images/service_backflow_testing_1797215327288.jpg',
    imageAlt: 'Brass residential backflow preventer assembly with analog pressure calibration gauge',
    accent: 'blue',
  },
  {
    id: 'garbage-disposal-installation',
    index: '04',
    title: 'Garbage Disposal Installation',
    dropdownValue: 'Garbage Disposal Installation',
    description:
      'Kitchen sink disposal unit replacement, jam and leak repairs, and fresh residential installations fitted cleanly beneath your sink.',
    highlights: ['New Unit Installation', 'Replacement & Wiring Fit', 'Under-Sink Trap Alignment'],
    image: '/src/assets/images/service_garbage_disposal_1797215331577.jpg',
    imageAlt: 'Under-sink stainless steel kitchen garbage disposal unit and chrome P-trap plumbing',
    accent: 'blue',
  },
];

export const NEIGHBORHOOD_NODES: NeighborhoodNode[] = [
  {
    id: 'plaza-americana',
    name: 'Los Angeles · Plaza Americana',
    zoneLabel: 'Primary Service Location',
    zipCodes: '90001',
    summary:
      'Anchored at 1901 E Gage Ave in the Plaza Americana area of Los Angeles for 24/7 residential plumbing requests.',
    x: 52,
    y: 56,
    isHub: true,
  },
  {
    id: 'downtown-la',
    name: 'Downtown Los Angeles',
    zoneLabel: 'Nearby area we may serve - call to confirm',
    zipCodes: '90012 · 90013 · 90014 · 90015',
    summary:
      'Nearby Los Angeles area we may serve—call +1 310-861-9785 to confirm current availability for residential plumbing and fixture requests.',
    x: 46,
    y: 26,
  },
  {
    id: 'boyle-heights',
    name: 'Boyle Heights & Arts District',
    zoneLabel: 'Nearby area we may serve - call to confirm',
    zipCodes: '90023 · 90033',
    summary:
      'Nearby Eastside area we may serve—call +1 310-861-9785 to confirm availability for pipe repairs, backflow inspections, and disposals.',
    x: 68,
    y: 30,
  },
  {
    id: 'huntington-park',
    name: 'Huntington Park & Walnut Park',
    zoneLabel: 'Nearby area we may serve - call to confirm',
    zipCodes: '90255',
    summary:
      'Nearby area close to our Gage Ave base that we may serve—call +1 310-861-9785 to confirm availability.',
    x: 64,
    y: 66,
  },
  {
    id: 'south-la',
    name: 'South Los Angeles & Florence',
    zoneLabel: 'Nearby area we may serve - call to confirm',
    zipCodes: '90002 · 90003 · 90011 · 90037',
    summary:
      'Nearby area we may serve—call +1 310-861-9785 to confirm availability for 24/7 residential pipe repairs and plumbing installations.',
    x: 34,
    y: 58,
  },
  {
    id: 'south-gate',
    name: 'South Gate & Watts',
    zoneLabel: 'Nearby area we may serve - call to confirm',
    zipCodes: '90280 · 90059',
    summary:
      'Nearby gateway area we may serve—call +1 310-861-9785 to confirm availability for shutoffs, water filtration, and disposals.',
    x: 58,
    y: 80,
  },
  {
    id: 'mid-city',
    name: 'Mid-City & West Adams',
    zoneLabel: 'Nearby area we may serve - call to confirm',
    zipCodes: '90016 · 90018 · 90019',
    summary:
      'Nearby Los Angeles neighborhood we may serve—call +1 310-861-9785 to confirm availability for residential plumbing calls.',
    x: 24,
    y: 36,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-24-7',
    question: 'Are you genuinely available 24 hours a day for plumbing emergencies in Los Angeles?',
    answer:
      'Yes. Los Angeles Plumbing Pros operates 24 hours a day, 7 days a week, 365 days a year—including late nights, weekends, and holidays. Calling +1 310-861-9785 is the fastest way to reach us 24/7 for urgent residential plumbing needs.',
  },
  {
    id: 'faq-waiting',
    question: 'What should I do while waiting for an emergency plumber to arrive?',
    answer:
      'First, shut off your home’s main water valve (typically located near the front exterior wall, side yard, or street-side meter box) or the local shutoff valve under the affected fixture. Switch off your water heater if supply is cut, keep electrical outlets dry, and call +1 310-861-9785 so we can assist you over the phone.',
  },
  {
    id: 'faq-backflow',
    question: 'How do I schedule annual backflow testing and compliance inspections?',
    answer:
      'You can call +1 310-861-9785 or use the service form below to prepare an SMS request. We inspect and test residential backflow prevention assemblies using calibrated pressure gauges to check valve operation and annual compliance.',
  },
  {
    id: 'faq-water-softener',
    question: 'Do you install residential water softeners and whole-home filtration systems?',
    answer:
      'Yes. We handle residential water softener and filtration installations across Los Angeles, connecting systems cleanly to your main water supply line to help reduce hard-water scale on pipes, faucets, and appliances.',
  },
  {
    id: 'faq-disposal',
    question: 'Can you replace a leaking or jammed kitchen garbage disposal?',
    answer:
      'Yes. Whether your existing kitchen garbage disposal is leaking from the housing, humming without spinning, or needs a fresh replacement unit installed with proper P-trap alignment, select Garbage Disposal Installation in the request form or call +1 310-861-9785.',
  },
];
