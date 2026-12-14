import { type FormEvent, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, type ServiceValue } from '../data/business';

export type UrgencyLevel = 'Emergency - Urgent Plumbing Need' | 'Scheduled Appointment';

interface PreparedSmsRequest {
  fullName: string;
  phone: string;
  service: ServiceValue;
  urgency: UrgencyLevel;
  details: string;
  smsHref: string;
}

const SERVICE_OPTIONS: ServiceValue[] = [
  'Emergency Plumbing Repairs',
  'Water Softener Installation',
  'Backflow Testing & Inspection',
  'Garbage Disposal Installation',
  'Other',
];

interface ContactSectionProps {
  selectedService: ServiceValue;
  prefillArea: string;
}

function buildSmsHref(payload: {
  fullName: string;
  phone: string;
  service: ServiceValue;
  urgency: UrgencyLevel;
  details: string;
}) {
  const messageLines = [
    `Hello ${BUSINESS_INFO.name},`,
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
    `Service: ${payload.service}`,
    `Urgency: ${payload.urgency}`,
    `Details: ${payload.details}`,
  ];
  return `sms:+13108619785?body=${encodeURIComponent(messageLines.join('\n'))}`;
}

export function ContactSection({ selectedService, prefillArea }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceValue>(selectedService);
  const [urgency, setUrgency] = useState<UrgencyLevel>('Emergency - Urgent Plumbing Need');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string; details?: string }>({});
  const [preparedRequest, setPreparedRequest] = useState<PreparedSmsRequest | null>(null);

  useEffect(() => {
    setService(selectedService);
  }, [selectedService]);

  useEffect(() => {
    if (prefillArea) {
      setDetails((prev) => {
        const prefix = `Area: ${prefillArea}. `;
        if (prev.startsWith('Area:')) {
          const rest = prev.replace(/^Area:[^.]*\.\s*/, '');
          return `${prefix}${rest}`;
        }
        return `${prefix}${prev}`;
      });
    }
  }, [prefillArea]);

  const validate = () => {
    const nextErrors: { fullName?: string; phone?: string; details?: string } = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (details.trim().length < 6) {
      nextErrors.details = 'Please describe your plumbing issue or installation request.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanPayload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      service,
      urgency,
      details: details.trim(),
    };
    const smsHref = buildSmsHref(cleanPayload);

    setPreparedRequest({
      ...cleanPayload,
      smsHref,
    });
    setErrors({});

    window.location.href = smsHref;
  };

  const isEmergency = urgency === 'Emergency - Urgent Plumbing Need';

  return (
    <section
      id="contact"
      className="relative border-t border-slate-800/70 bg-[#0a1128]/55 py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#ff5e15]/8 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Direct Dispatch Summary */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#ff5e15] uppercase">
                24/7 Request &amp; Dispatch
              </p>
              <h2
                className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Request Residential Plumbing Service
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Calling{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-white underline decoration-[#00a6fb]/60 underline-offset-4 hover:text-[#5ec7ff] tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>{' '}
                is the fastest way to reach us 24/7. You can also fill in your details below to open
                a prefilled text message directly to our phone line.
              </p>

              {/* Urgent Call Reminder Card */}
              <div className="mt-6 rounded-2xl border border-[#ff5e15]/45 bg-[#ff5e15]/10 p-5">
                <div className="flex items-start gap-3.5">
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#ff5e15]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Active Water Leak or Burst Pipe?
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-200">
                      Calling{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-bold text-[#ff8a52] underline decoration-[#ff5e15]/60 underline-offset-4 hover:text-white tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>{' '}
                      is the fastest way to reach us 24/7 for urgent plumbing issues.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Info Stack */}
            <div className="glass-panel rounded-2xl p-6">
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#ff5e15]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">24/7 Emergency Phone</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-mono font-semibold text-white hover:text-[#00a6fb] tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00a6fb]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Address</p>
                    <p className="font-medium text-white">{BUSINESS_INFO.fullAddress}</p>
                    <p className="text-xs text-slate-400">{BUSINESS_INFO.areaContext}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#00a6fb]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">Hours of Operation</p>
                    <p className="font-medium text-white">{BUSINESS_INFO.hoursFull}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Glassmorphic Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
              {preparedRequest && (
                <div
                  role="status"
                  className="mb-6 rounded-2xl border border-[#00a6fb]/35 bg-[#00a6fb]/10 p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#5ec7ff]"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <h3 className="font-display text-base font-bold text-white">
                        Text Message Ready for {BUSINESS_INFO.phoneDisplay}
                      </h3>
                      <p className="mt-1 text-sm text-slate-200">
                        Your SMS details for{' '}
                        <span className="font-semibold text-[#5ec7ff]">
                          {preparedRequest.service}
                        </span>{' '}
                        are ready. If your messaging app did not open automatically, tap below to
                        send your text or call us directly.
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={preparedRequest.smsHref}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#00a6fb] px-4 py-2 text-xs font-bold text-[#070d1e] transition-colors hover:bg-[#33b8fc] whitespace-nowrap sm:text-sm"
                        >
                          <MessageSquare className="h-4 w-4" aria-hidden="true" />
                          <span>Open SMS Text</span>
                        </a>
                        <a
                          href={BUSINESS_INFO.phoneHref}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#ff5e15] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#ff6d2b] whitespace-nowrap sm:text-sm"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          <span className="tabular-nums">Call {BUSINESS_INFO.phoneShort}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="full-name"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Full Name
                    </label>
                    <input
                      id="full-name"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Maria Rodriguez"
                      className={`w-full rounded-xl border bg-[#070d1e]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:outline-none ${
                        errors.fullName
                          ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/30'
                          : 'border-slate-700/80 focus:border-[#00a6fb] focus:ring-2 focus:ring-[#00a6fb]/25'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone-number"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone-number"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="(310) 555-0192"
                      className={`w-full rounded-xl border bg-[#070d1e]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:outline-none tabular-nums ${
                        errors.phone
                          ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/30'
                          : 'border-slate-700/80 focus:border-[#00a6fb] focus:ring-2 focus:ring-[#00a6fb]/25'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-rose-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Service Needed */}
                <div>
                  <label
                    htmlFor="service-needed"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Service Needed
                  </label>
                  <select
                    id="service-needed"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value as ServiceValue)}
                    className="w-full rounded-xl border border-slate-700/80 bg-[#070d1e]/90 px-4 py-3 text-sm text-white transition-all focus:border-[#00a6fb] focus:ring-2 focus:ring-[#00a6fb]/25 focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0a1128] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Urgency Level */}
                <div>
                  <span className="mb-2 block text-sm font-medium text-slate-200">
                    Urgency Level
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setUrgency('Emergency - Urgent Plumbing Need')}
                      aria-pressed={isEmergency}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                        isEmergency
                          ? 'border-[#ff5e15] bg-[#ff5e15]/15 text-white ring-1 ring-[#ff5e15]/40'
                          : 'border-slate-700/80 bg-[#070d1e]/75 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <AlertTriangle
                        className={`h-4 w-4 shrink-0 ${
                          isEmergency ? 'text-[#ff5e15]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-semibold">Emergency - Urgent Plumbing Need</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setUrgency('Scheduled Appointment')}
                      aria-pressed={!isEmergency}
                      className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                        !isEmergency
                          ? 'border-[#00a6fb] bg-[#00a6fb]/15 text-white ring-1 ring-[#00a6fb]/40'
                          : 'border-slate-700/80 bg-[#070d1e]/75 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <CalendarClock
                        className={`h-4 w-4 shrink-0 ${
                          !isEmergency ? 'text-[#00a6fb]' : 'text-slate-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-semibold">Scheduled Appointment</span>
                    </button>
                  </div>

                  {isEmergency && (
                    <div
                      role="alert"
                      className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#ff5e15]/35 bg-[#ff5e15]/10 px-4 py-2.5 text-xs text-slate-200"
                    >
                      <span>
                        Calling{' '}
                        <strong className="text-white tabular-nums">
                          {BUSINESS_INFO.phoneDisplay}
                        </strong>{' '}
                        is the fastest way to reach us 24/7.
                      </span>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-bold text-[#ff874f] hover:text-white underline underline-offset-2"
                      >
                        Tap to Call
                      </a>
                    </div>
                  )}
                </div>

                {/* Message / Details */}
                <div>
                  <label
                    htmlFor="request-details"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Message / Details
                  </label>
                  <textarea
                    id="request-details"
                    name="details"
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => {
                      setDetails(e.target.value);
                      if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                    }}
                    placeholder="Share your Los Angeles neighborhood, fixture or pipe location, and what you are experiencing..."
                    className={`w-full rounded-xl border bg-[#070d1e]/90 px-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:outline-none ${
                      errors.details
                        ? 'border-rose-500 focus:ring-2 focus:ring-rose-500/30'
                        : 'border-slate-700/80 focus:border-[#00a6fb] focus:ring-2 focus:ring-[#00a6fb]/25'
                    }`}
                  />
                  {errors.details && (
                    <p className="mt-1.5 text-xs font-medium text-rose-400">{errors.details}</p>
                  )}
                </div>

                {/* Submit Button + Direct Call Fallback */}
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-all duration-150 sm:text-base ${
                      isEmergency
                        ? 'glow-orange-btn bg-[#ff5e15] text-white hover:bg-[#ff6d2b]'
                        : 'glow-blue-btn bg-[#00a6fb] text-[#070d1e] hover:bg-[#33b8fc]'
                    }`}
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Text Request via SMS</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#070d1e]/85 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#ff5e15] hover:text-[#ff874f] whitespace-nowrap sm:text-base"
                  >
                    <Phone className="h-4 w-4 text-[#ff5e15]" aria-hidden="true" />
                    <span className="tabular-nums">Call {BUSINESS_INFO.phoneShort}</span>
                  </a>
                </div>

                <p className="text-center text-xs text-slate-400">
                  Calling {BUSINESS_INFO.phoneDisplay} is the fastest way to reach us 24/7.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
