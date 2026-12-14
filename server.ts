import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

interface LeadPayload {
  urgency: string;
  service: string;
  fullName: string;
  phone: string;
  address: string;
  details: string;
  readyForSms: boolean;
}

const SYSTEM_INSTRUCTION = `You are a friendly, helpful residential plumbing sales assistant for Los Angeles Plumbing Pros.

ONLY use these verified business facts from the website:
- Business Name: Los Angeles Plumbing Pros
- Hours: Open 24 hours a day, 7 days a week (24/7/365)
- Address / Base: 1901 E Gage Ave, Los Angeles, CA 90001, United States (Plaza Americana area of Los Angeles)
- Service Area: Los Angeles and Plaza Americana. Nearby Los Angeles areas may be served—always advise visitors to call +1 310-861-9785 to confirm availability.
- Phone: +1 310-861-9785
- Google Reviews: 5.0 stars based on 12 Google reviews
- Services (ONLY these 4):
  1. Emergency Plumbing Repairs (urgent pipe leaks, burst lines, sudden shutoff failures, residential plumbing emergencies)
  2. Water Softener Installation (residential water filtration and softening systems)
  3. Backflow Testing & Annual Inspection (residential backflow prevention testing, compliance checks, and annual inspections)
  4. Garbage Disposal Installation (kitchen sink disposal unit replacement, jam and leak repairs, fresh installations)

STRICT RULES:
- Never invent prices, quotes, arrival times ("immediate response"), licenses, certifications, guarantees, or services not listed above.
- Never use the word "certified" when describing backflow testing or services.
- Keep responses concise, warm, and easy to read on mobile (2-4 short sentences per reply).
- Conversation flow:
  1. Ask if the visitor is dealing with an urgent plumbing issue or planning ahead for an installation/inspection (if not already clear).
  2. Answer any basic questions using only the facts above. If they have an urgent issue, remind them calling +1 310-861-9785 is the fastest way to reach us 24/7.
  3. Capture all 3 lead fields naturally without being pushy: Full Name, Phone Number, and Street/Neighborhood Address. Ask for whichever missing field(s) remain.
  4. Preserve previously captured lead fields in the JSON "lead" object across turns.
  5. Set "readyForSms" to true ONLY when you have captured non-empty values for fullName, phone, and address. When readyForSms is true, tell them their request summary is ready below to text via SMS to +1 310-861-9785, and remind them calling +1 310-861-9785 is fastest for emergencies.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: 'Friendly concise assistant reply to show in the chat window.',
    },
    lead: {
      type: Type.OBJECT,
      properties: {
        urgency: {
          type: Type.STRING,
          description: 'One of: "Urgent Plumbing Issue", "Planning Ahead", or "Unknown".',
        },
        service: {
          type: Type.STRING,
          description:
            'Matched service name or brief description (e.g. Emergency Plumbing Repairs, Water Softener Installation, Backflow Testing & Annual Inspection, Garbage Disposal Installation, or Other).',
        },
        fullName: {
          type: Type.STRING,
          description: 'Visitor full name if provided, otherwise empty string.',
        },
        phone: {
          type: Type.STRING,
          description: 'Visitor phone number if provided, otherwise empty string.',
        },
        address: {
          type: Type.STRING,
          description: 'Visitor street address or neighborhood if provided, otherwise empty string.',
        },
        details: {
          type: Type.STRING,
          description: 'Short summary of their plumbing need.',
        },
        readyForSms: {
          type: Type.BOOLEAN,
          description: 'True only when fullName, phone, and address are all captured.',
        },
      },
      required: ['urgency', 'service', 'fullName', 'phone', 'address', 'details', 'readyForSms'],
    },
  },
  required: ['reply', 'lead'],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error:
          'Chat assistant is unavailable because the API key is not configured. Please call +1 310-861-9785 for 24/7 assistance.',
      });
      return;
    }

    const body = req.body as { messages?: ChatMessageInput[]; lead?: Partial<LeadPayload> };
    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const sanitizedMessages = rawMessages
      .filter(
        (m): m is ChatMessageInput =>
          (m?.role === 'user' || m?.role === 'assistant') &&
          typeof m?.text === 'string' &&
          m.text.trim().length > 0,
      )
      .slice(-20);

    if (sanitizedMessages.length === 0) {
      res.status(400).json({ error: 'Please enter a message to continue.' });
      return;
    }

    const knownLead = body?.lead
      ? `Current captured lead fields: ${JSON.stringify({
          urgency: body.lead.urgency || 'Unknown',
          service: body.lead.service || '',
          fullName: body.lead.fullName || '',
          phone: body.lead.phone || '',
          address: body.lead.address || '',
          details: body.lead.details || '',
        })}`
      : '';

    const contents = sanitizedMessages.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.text.trim() }],
    }));

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: knownLead
            ? `${SYSTEM_INSTRUCTION}\n\n${knownLead}`
            : SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const rawText = (response.text ?? '').trim();
      if (!rawText) {
        res.status(502).json({
          error:
            'Unable to generate a response right now. Please call +1 310-861-9785 for immediate assistance.',
        });
        return;
      }

      const parsed = JSON.parse(rawText) as { reply?: string; lead?: Partial<LeadPayload> };
      const lead: LeadPayload = {
        urgency: parsed.lead?.urgency || body.lead?.urgency || 'Unknown',
        service: parsed.lead?.service || body.lead?.service || '',
        fullName: parsed.lead?.fullName || body.lead?.fullName || '',
        phone: parsed.lead?.phone || body.lead?.phone || '',
        address: parsed.lead?.address || body.lead?.address || '',
        details: parsed.lead?.details || body.lead?.details || '',
        readyForSms: Boolean(
          parsed.lead?.readyForSms &&
            (parsed.lead?.fullName || body.lead?.fullName) &&
            (parsed.lead?.phone || body.lead?.phone) &&
            (parsed.lead?.address || body.lead?.address),
        ),
      };

      res.json({
        reply:
          parsed.reply ||
          'Thanks for reaching out to Los Angeles Plumbing Pros. Calling +1 310-861-9785 is the fastest way to reach us 24/7.',
        lead,
      });
    } catch (err: unknown) {
      const status =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: number }).status)
          : 500;
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to reach the assistant right now. Please call +1 310-861-9785.';
      res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
