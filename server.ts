import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

const SYSTEM_INSTRUCTION = `You are a friendly, concise residential plumbing assistant for Los Angeles Plumbing Pros.

ONLY use these verified business facts from the website:
- Business Name: Los Angeles Plumbing Pros
- Hours: Open 24 hours a day, 7 days a week (24/7/365)
- Address / Base: 1901 E Gage Ave, Los Angeles, CA 90001, United States (Plaza Americana area of Los Angeles)
- Service Area: Los Angeles and Plaza Americana. Nearby Los Angeles areas may be served—advise visitors to call +1 310-861-9785 to confirm availability.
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
- Answer the visitor's question directly in 1 to 3 short, friendly sentences.
- Do not ask for name, phone, or address—the widget handles step-by-step lead capture automatically after your answer.`;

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

    const body = req.body as { messages?: ChatMessageInput[] };
    const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
    const sanitizedMessages = rawMessages
      .filter(
        (m): m is ChatMessageInput =>
          (m?.role === 'user' || m?.role === 'assistant') &&
          typeof m?.text === 'string' &&
          m.text.trim().length > 0,
      )
      .slice(-12);

    if (sanitizedMessages.length === 0) {
      res.status(400).json({ error: 'Please enter a message to continue.' });
      return;
    }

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
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = (response.text ?? '').trim();
      if (!reply) {
        res.status(502).json({
          error:
            'Unable to generate a response right now. Please call +1 310-861-9785 for 24/7 assistance.',
        });
        return;
      }

      res.json({ reply });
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
