export type LeadStep =
  | 'awaiting_intent'
  | 'awaiting_clarify'
  | 'awaiting_name'
  | 'awaiting_phone'
  | 'awaiting_address'
  | 'ready';

export interface LeadState {
  step: LeadStep;
  fullName: string;
  phone: string;
  address: string;
  service: string;
  urgency: string;
  details: string;
}

export const INITIAL_LEAD_STATE: LeadState = {
  step: 'awaiting_intent',
  fullName: '',
  phone: '',
  address: '',
  service: '',
  urgency: '',
  details: '',
};

export const STARTER_PRESETS: Record<
  string,
  { service: string; urgency: string; details: string; introAck: string }
> = {
  'I have an urgent plumbing issue': {
    service: 'Emergency Plumbing Repairs',
    urgency: 'Urgent Plumbing Issue',
    details: 'Urgent plumbing issue',
    introAck:
      'For urgent plumbing issues, calling +1 310-861-9785 is the fastest way to reach us 24/7.',
  },
  'I need a water softener installed': {
    service: 'Water Softener Installation',
    urgency: 'Planning Ahead',
    details: 'Water softener installation',
    introAck: 'We can help with residential Water Softener Installation in Los Angeles.',
  },
  'Schedule a backflow inspection': {
    service: 'Backflow Testing & Annual Inspection',
    urgency: 'Planning Ahead',
    details: 'Schedule a backflow inspection',
    introAck:
      'We can help schedule your residential Backflow Testing & Annual Inspection.',
  },
};

export const CLARIFY_OPTIONS = [
  'Urgent plumbing repair',
  'Water softener installation',
  'Backflow testing & inspection',
  'Garbage disposal installation',
];

export function isLikelyQuestion(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;
  if (trimmed.endsWith('?') || trimmed.startsWith('¿')) return true;
  if (
    /^(what|where|when|why|how|who|which|do you|are you|can you|could you|will you|would you|is there|is it|tell me|what's|whats|have you|cual|cuál|cuando|cuándo|cuanto|cuánto|donde|dónde|como|cómo|que|qué|tienen|hacen|estan|están|pueden|atienden|cobran)\b/i.test(
      trimmed,
    )
  ) {
    return true;
  }
  return /\b(how much|cost|price|pricing|fee|fees|discount|rate|rates|hours|open now|open 24|where are you|your address|review|reviews|rating|license|licensed|warranty|warranties|guarantee|insured|insurance|certified|certifications|years in business|response time|how fast|eta|service area|cover my area|cuanto cuesta|precio|horario|resenas|reseñas|garantia|garantía|licencia)\b/i.test(
    trimmed,
  );
}

export function extractPhone(text: string): string {
  const match = text.match(/(?:\+?1[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}|\d{7,11})/);
  if (!match) return '';
  const digits = match[0].replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) return '';
  return match[0].trim();
}

export function extractExplicitName(text: string): string {
  const match = text.match(
    /(?:my name is|name is|name:|i am|i'm|im|this is)\s+([a-zA-Z][a-zA-Z\s'.-]{0,45}?)(?=[,.;!?]|$|\s+(?:and\s+)?(?:my\s+)?(?:phone|number|address|at|in|from|call|\d))/i,
  );
  if (!match) return '';
  return cleanNameInput(match[1]);
}

export function cleanNameInput(text: string): string {
  let cleaned = text
    .trim()
    .replace(/^(?:hi|hello|hey)[,!\s]+/i, '')
    .replace(/^(?:my name is|name is|name:|i am|i'm|im|this is|it's|its)\s+/i, '')
    .replace(/[.!,]+$/, '')
    .trim();

  // Strip trailing phone/address fragments if the user combined fields on one line
  cleaned = cleaned
    .replace(/[,;]\s*(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}.*$/, '')
    .replace(/\s+(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}.*$/, '')
    .trim();

  return cleaned;
}

export function extractExplicitAddress(text: string): string {
  const explicitPrefix = text.match(
    /(?:address is|address:|located at|i live at|i'm at|im at|i'm in|im in|neighborhood is)\s+([^.!?\n]{2,80})/i,
  );
  if (explicitPrefix) {
    return cleanAddressInput(explicitPrefix[1]);
  }

  const streetMatch = text.match(
    /\b\d{1,5}\s+[a-zA-Z0-9.\s]{2,40}?\b(?:ave|avenue|st|street|blvd|boulevard|rd|road|dr|drive|ln|lane|way|ct|court|pl|place|pkwy|parkway)\b(?:\s*(?:#|apt|unit|ste)\s*[a-zA-Z0-9-]+)?(?:\s*,?\s*(?:los angeles|la|ca)?\s*(?:\d{5})?)?/i,
  );
  if (streetMatch) {
    return streetMatch[0].trim();
  }

  if (/\bplaza americana\b/i.test(text)) {
    return 'Plaza Americana, Los Angeles';
  }

  const zipMatch = text.match(/\b9\d{4}\b/);
  if (zipMatch) {
    return zipMatch[0];
  }

  return '';
}

export function cleanAddressInput(text: string): string {
  return text
    .trim()
    .replace(
      /^(?:my address is|address is|address:|i live at|i'm at|im at|i'm in|im in|located at|at|in)\s+/i,
      '',
    )
    .replace(/[.]+$/, '')
    .trim();
}

export function extractServiceAndUrgency(text: string): {
  service: string;
  urgency: string;
} {
  const lower = text.toLowerCase();

  const hasUrgentCue =
    /\b(urgent|urgently|emergency|burst|flood|flooding|gushing|overflow|overflowing|leak|leaking|broken pipe|shutoff|shut off|right now|asap|immediately|today|active leak|water everywhere)\b/.test(
      lower,
    );
  const hasPlanningCue =
    /\b(plan|planning|planning ahead|schedule|scheduled|appointment|install|installed|installation|replace|replacement|new unit|upcoming|inspection|testing|test)\b/.test(
      lower,
    );

  let service = '';
  if (/\b(water softener|softener|filtration|water filter|hard water)\b/.test(lower)) {
    service = 'Water Softener Installation';
  } else if (/\b(backflow|annual inspection|preventer|compliance)\b/.test(lower)) {
    service = 'Backflow Testing & Annual Inspection';
  } else if (/\b(garbage disposal|disposal|sink grinder)\b/.test(lower)) {
    service = 'Garbage Disposal Installation';
  } else if (hasUrgentCue || /\b(emergency repair|emergency plumbing|pipe repair)\b/.test(lower)) {
    service = 'Emergency Plumbing Repairs';
  } else if (/\b(other|drain|faucet|toilet|water heater|pipe|valve|plumbing)\b/.test(lower)) {
    service = 'Other Residential Plumbing';
  }

  let urgency = '';
  if (hasUrgentCue) {
    urgency = 'Urgent Plumbing Issue';
  } else if (
    hasPlanningCue ||
    service === 'Water Softener Installation' ||
    service === 'Backflow Testing & Annual Inspection'
  ) {
    urgency = 'Planning Ahead';
  }

  return { service, urgency };
}

export function nextMissingStep(lead: Omit<LeadState, 'step'>): LeadStep {
  if (!lead.service || !lead.urgency) {
    return 'awaiting_clarify';
  }
  if (!lead.fullName) {
    return 'awaiting_name';
  }
  if (!lead.phone) {
    return 'awaiting_phone';
  }
  if (!lead.address) {
    return 'awaiting_address';
  }
  return 'ready';
}

export function promptForStep(lead: LeadState): string {
  switch (lead.step) {
    case 'awaiting_clarify': {
      if (lead.urgency === 'Urgent Plumbing Issue' && !lead.service) {
        return 'What urgent plumbing issue are you seeing (for example: pipe leak, burst line, shutoff valve, or garbage disposal)?';
      }
      if (lead.service && !lead.urgency) {
        return `Got it (${lead.service}). Is this an urgent issue right now, or are you planning ahead?`;
      }
      return 'Are you dealing with an urgent plumbing repair, or looking to schedule a water softener installation, backflow inspection, or garbage disposal installation?';
    }
    case 'awaiting_name':
      return 'What is your full name?';
    case 'awaiting_phone':
      return `Thanks, ${lead.fullName}. What is the best phone number to reach you?`;
    case 'awaiting_address':
      return 'Got it. What is your service address or Los Angeles neighborhood?';
    case 'ready': {
      const emergencyNote =
        lead.urgency === 'Urgent Plumbing Issue'
          ? ' Calling +1 310-861-9785 is fastest for emergencies.'
          : ' Remember, calling +1 310-861-9785 is always fastest for emergencies.';
      return `All set, ${lead.fullName}! Tap "Text Request via SMS (310) 861-9785" below to send your prefilled request.${emergencyNote}`;
    }
    default:
      return 'Are you dealing with an urgent plumbing issue right now, or are you planning ahead for an installation or inspection?';
  }
}

export function isExplicitCorrection(text: string): boolean {
  return /\b(change|update|correct|actually|wrong|instead)\b/i.test(text);
}

export interface TurnOutcome {
  nextLead: LeadState;
  needsAiAnswer: boolean;
  localReply: string;
}

export function advanceLeadState(current: LeadState, rawInput: string): TurnOutcome {
  const trimmed = rawInput.trim();
  const starterPreset = STARTER_PRESETS[trimmed];

  if (starterPreset) {
    const updatedBase = {
      fullName: current.fullName,
      phone: current.phone,
      address: current.address,
      service: current.service || starterPreset.service,
      urgency: current.urgency || starterPreset.urgency,
      details: current.details || starterPreset.details,
    };
    const nextStep = nextMissingStep(updatedBase);
    const nextLead: LeadState = { ...updatedBase, step: nextStep };
    const nextQuestion = promptForStep(nextLead);
    return {
      nextLead,
      needsAiAnswer: false,
      localReply: `${starterPreset.introAck} ${nextQuestion}`.trim(),
    };
  }

  const correcting = isExplicitCorrection(trimmed);
  const extractedPhone = extractPhone(trimmed);
  const explicitName = extractExplicitName(trimmed);
  const explicitAddress = extractExplicitAddress(trimmed);
  const { service: detectedService, urgency: detectedUrgency } =
    extractServiceAndUrgency(trimmed);

  const questionOnly =
    isLikelyQuestion(trimmed) &&
    !extractedPhone &&
    !explicitName &&
    !explicitAddress;

  // If user asked a question mid-flow or before giving intent, never overwrite/capture it as name, phone, address, or service
  if (questionOnly) {
    return {
      nextLead: current,
      needsAiAnswer: true,
      localReply: '',
    };
  }

  // Start from existing persistent lead values — never wipe or reset captured fields!
  let fullName = current.fullName;
  let phone = current.phone;
  let address = current.address;
  let service = current.service;
  let urgency = current.urgency;
  let details = current.details;

  // Handle explicit corrections to already-captured fields
  if (correcting) {
    if (explicitName) fullName = explicitName;
    if (extractedPhone) phone = extractedPhone;
    if (explicitAddress) address = explicitAddress;
    if (detectedService) service = detectedService;
    if (detectedUrgency) urgency = detectedUrgency;
  } else {
    // Capture any opportunistically provided fields without overwriting existing ones
    if (!fullName && explicitName) fullName = explicitName;
    if (!phone && extractedPhone) phone = extractedPhone;
    if (!address && explicitAddress) address = explicitAddress;
    if (!service && detectedService) service = detectedService;
    if (!urgency && detectedUrgency) urgency = detectedUrgency;
  }

  // Step-specific acceptance for short direct replies (single word name, bare number, short address)
  if (current.step === 'awaiting_name' && !fullName) {
    const candidateName = cleanNameInput(trimmed);
    if (candidateName) {
      fullName = candidateName;
    }
  } else if (current.step === 'awaiting_phone' && !phone) {
    if (extractedPhone) {
      phone = extractedPhone;
    }
  } else if (current.step === 'awaiting_address' && !address) {
    const candidateAddress = cleanAddressInput(trimmed);
    if (candidateAddress) {
      address = candidateAddress;
    }
  } else if (current.step === 'awaiting_clarify') {
    if (!service && trimmed.length >= 2) {
      service = detectedService || 'Other Residential Plumbing';
    }
    if (!urgency) {
      urgency = detectedUrgency || 'Planning Ahead';
    }
    if (!details) {
      details = trimmed;
    }
  }

  // Capture initial issue details if none recorded yet during intent/clarify steps
  if (
    !details &&
    (current.step === 'awaiting_intent' || current.step === 'awaiting_clarify')
  ) {
    details = trimmed;
  }

  // Handle ambiguous intent where visitor didn't give a question or clear service/urgency
  if (current.step === 'awaiting_intent' && (!service || !urgency)) {
    const nextStep = nextMissingStep({
      fullName,
      phone,
      address,
      service,
      urgency,
      details,
    });
    const nextLead: LeadState = {
      step: nextStep,
      fullName,
      phone,
      address,
      service,
      urgency,
      details,
    };
    return {
      nextLead,
      needsAiAnswer: false,
      localReply: promptForStep(nextLead),
    };
  }

  // If currently awaiting_phone and user typed non-phone text without a question
  if (current.step === 'awaiting_phone' && !phone) {
    return {
      nextLead: {
        step: 'awaiting_phone',
        fullName,
        phone,
        address,
        service,
        urgency,
        details,
      },
      needsAiAnswer: false,
      localReply: `Please enter a phone number (for example, 310-555-0192) so we can include your callback number, ${fullName}.`,
    };
  }

  const nextStep = nextMissingStep({
    fullName,
    phone,
    address,
    service,
    urgency,
    details,
  });

  const nextLead: LeadState = {
    step: nextStep,
    fullName,
    phone,
    address,
    service,
    urgency,
    details,
  };

  let prefix = '';
  if (current.step === 'awaiting_intent' && urgency === 'Urgent Plumbing Issue') {
    prefix =
      'For urgent plumbing issues, calling +1 310-861-9785 is the fastest way to reach us 24/7. ';
  } else if (correcting && nextStep === 'ready') {
    prefix = 'Updated! ';
  }

  return {
    nextLead,
    needsAiAnswer: false,
    localReply: `${prefix}${promptForStep(nextLead)}`.trim(),
  };
}
