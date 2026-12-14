import { type FormEvent, Fragment, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import {
  advanceLeadState,
  CLARIFY_OPTIONS,
  INITIAL_LEAD_STATE,
  type LeadState,
  promptForStep,
} from '../utils/chatLeadMachine';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const STARTER_MESSAGES = [
  'I have an urgent plumbing issue',
  'I need a water softener installed',
  'Schedule a backflow inspection',
];

const INITIAL_GREETING: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: `Hi! Welcome to ${BUSINESS_INFO.name} in Los Angeles. Are you dealing with an urgent plumbing issue right now, or are you planning ahead for an installation or inspection?`,
};

function buildLeadSmsHref(lead: LeadState): string {
  const lines = [
    `Hello ${BUSINESS_INFO.name},`,
    `Name: ${lead.fullName}`,
    `Phone: ${lead.phone}`,
    `Address: ${lead.address}`,
    lead.service ? `Service: ${lead.service}` : '',
    lead.urgency ? `Urgency: ${lead.urgency}` : '',
    lead.details ? `Details: ${lead.details}` : '',
  ].filter(Boolean);

  return `sms:+13108619785?body=${encodeURIComponent(lines.join('\n'))}`;
}

function renderMessageWithLinks(text: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);
  return parts.map((part, index) => {
    if (/^https?:\/\//.test(part)) {
      const cleanUrl = part.replace(/[.,;!?)]+$/, '');
      const trailing = part.slice(cleanUrl.length);
      return (
        <Fragment key={`${cleanUrl}-${index}`}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#5ec7ff] underline underline-offset-2 hover:text-white break-all"
          >
            {cleanUrl}
          </a>
          {trailing}
        </Fragment>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [lead, setLead] = useState<LeadState>(INITIAL_LEAD_STATE);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, lead.step, isOpen]);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
    }
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput('');
    setErrorMessage(null);

    const outcome = advanceLeadState(lead, trimmed);
    setLead(outcome.nextLead);

    if (!outcome.needsAiAnswer) {
      const assistantReply: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: outcome.localReply,
      };
      setMessages((prev) => [...prev, assistantReply]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(
          data.error ||
            `Unable to reach the assistant. Please call ${BUSINESS_INFO.phoneDisplay} for 24/7 help.`,
        );
      }

      const answer = (data.reply ?? '').trim();
      const followUp =
        outcome.nextLead.step === 'ready'
          ? ''
          : ` ${promptForStep(outcome.nextLead)}`;

      const assistantReply: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: `${answer}${followUp}`.trim(),
      };
      setMessages((prev) => [...prev, assistantReply]);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : `Unable to send message right now. Please call ${BUSINESS_INFO.phoneDisplay}.`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const hasStartedConversation = messages.some((m) => m.role === 'user');
  const isSmsReady = Boolean(
    lead.step === 'ready' && lead.fullName && lead.phone && lead.address && lead.service && lead.urgency,
  );
  const smsHref = isSmsReady ? buildLeadSmsHref(lead) : '';

  return (
    <div className="fixed right-3 bottom-[4.5rem] z-50 md:right-6 md:bottom-6">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open 24/7 plumbing chat assistant"
          className="glass-panel group flex h-12 items-center gap-2.5 rounded-full border border-[#ff5e15]/55 bg-[#0a1128]/95 pr-4 pl-2 text-sm font-semibold text-white shadow-2xl transition-all duration-150 hover:border-[#ff5e15] hover:bg-[#101c3d] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff5e15]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ff5e15] text-white shadow-md shadow-[#ff5e15]/40">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">Chat 24/7</span>
        </button>
      ) : (
        <section
          aria-label="Los Angeles Plumbing Pros Chat Assistant"
          className="flex max-h-[min(76vh,570px)] w-[calc(100vw-1.5rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0a1128]/95 shadow-2xl backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-[#070d1e]/95 px-4 py-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#ff5e15]/40 bg-[#ff5e15]/18 text-[#ff874f]">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display truncate text-sm font-bold text-white">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="truncate text-[11px] text-slate-400">
                  24/7 Residential Plumbing Assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat assistant"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/70 bg-[#121824] text-slate-300 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a6fb]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Messages Stream */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.role === 'user'
                      ? 'rounded-br-sm border border-[#00a6fb]/40 bg-[#00a6fb]/18 text-white'
                      : 'rounded-bl-sm border border-slate-800 bg-[#121824] text-slate-200'
                  }`}
                >
                  {msg.role === 'assistant' ? renderMessageWithLinks(msg.text) : msg.text}
                </div>
              </div>
            ))}

            {/* 3 Suggested Starter Messages */}
            {!hasStartedConversation && !isLoading && (
              <div className="pt-1">
                <p className="mb-2 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                  Quick options
                </p>
                <div className="flex flex-col gap-2">
                  {STARTER_MESSAGES.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => void sendMessage(starter)}
                      className="rounded-xl border border-slate-700/80 bg-[#121824]/90 px-3.5 py-2.5 text-left text-xs font-medium text-slate-200 transition-colors hover:border-[#ff5e15]/60 hover:bg-[#172133] hover:text-white"
                    >
                      {starter}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Clarifying Choices when Service/Urgency is Ambiguous */}
            {lead.step === 'awaiting_clarify' && !isLoading && (
              <div className="pt-1">
                <div className="flex flex-wrap gap-2">
                  {CLARIFY_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => void sendMessage(option)}
                      className="rounded-xl border border-slate-700/80 bg-[#121824]/90 px-3 py-2 text-left text-xs font-medium text-slate-200 transition-colors hover:border-[#ff5e15]/60 hover:bg-[#172133] hover:text-white"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-slate-800 bg-[#121824] px-3.5 py-2.5 text-xs text-slate-400">
                  Typing...
                </div>
              </div>
            )}

            {/* Error Feedback */}
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200"
              >
                <p>{errorMessage}</p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-2 inline-flex items-center gap-1.5 font-bold text-[#ff874f] underline underline-offset-2 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            )}

            {/* Captured Lead SMS Handoff Card */}
            {isSmsReady && (
              <div className="rounded-2xl border border-[#ff5e15]/45 bg-[#121824] p-3.5">
                <p className="font-display text-xs font-bold text-white uppercase tracking-wide">
                  Ready to Send via Text
                </p>
                <dl className="mt-2 space-y-1 text-xs text-slate-300">
                  <div>
                    <dt className="inline text-slate-400">Name: </dt>
                    <dd className="inline font-medium text-white">{lead.fullName}</dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-400">Phone: </dt>
                    <dd className="inline font-medium text-white tabular-nums">{lead.phone}</dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-400">Address: </dt>
                    <dd className="inline font-medium text-white">{lead.address}</dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-400">Service: </dt>
                    <dd className="inline font-medium text-[#5ec7ff]">{lead.service}</dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-400">Urgency: </dt>
                    <dd className="inline font-medium text-white">{lead.urgency}</dd>
                  </div>
                </dl>

                <a
                  href={smsHref}
                  className="glow-orange-btn mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff5e15] px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-[#ff6d2b]"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Text Request via SMS (310) 861-9785</span>
                </a>

                <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-slate-800 bg-[#070d1e]/85 px-2.5 py-2 text-[11px] text-slate-300">
                  <AlertTriangle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff5e15]"
                    aria-hidden="true"
                  />
                  <span>
                    For emergencies, calling{' '}
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-bold text-white underline underline-offset-2 hover:text-[#ff874f] tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>{' '}
                    is fastest 24/7.
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800 bg-[#070d1e]/95 p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              placeholder={
                lead.step === 'awaiting_name'
                  ? 'Enter your full name...'
                  : lead.step === 'awaiting_phone'
                    ? 'Enter your phone number...'
                    : lead.step === 'awaiting_address'
                      ? 'Enter your address or neighborhood...'
                      : 'Ask a question or share your details...'
              }
              aria-label="Message Los Angeles Plumbing Pros assistant"
              className="h-10 flex-1 rounded-xl border border-slate-700/80 bg-[#121824] px-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#00a6fb] focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || input.trim().length === 0}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ff5e15] text-white transition-colors hover:bg-[#ff6d2b] disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
