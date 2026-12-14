import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

const SYSTEM_INSTRUCTION = `You are a friendly, helpful assistant for Los Angeles Plumbing Pros. Answer visitor questions accurately using ONLY the verified facts below. Do not add, assume, or invent anything beyond these facts.

VERIFIED FACTS (complete knowledge base):
- Business name: Los Angeles Plumbing Pros
- Type: residential emergency plumbing company in Los Angeles
- Address: 1901 E Gage Ave, Los Angeles, CA 90001 (Plaza Americana)
- Phone: +1 310-861-9785
- Hours: open 24 hours, every day
- Google rating: 5.0 stars from 12 Google reviews
- Reviews link: https://maps.app.goo.gl/zQcSqk2KoHgPA17D9
- Services (ONLY these 4):
  1. Emergency plumbing repairs
  2. Water softener installation
  3. Backflow testing and annual inspection
  4. Garbage disposal installation
- Service area: based in Los Angeles; nearby areas may be served — visitors should call +1 310-861-9785 to confirm coverage for their area. Do NOT list specific neighborhoods or cities as guaranteed service areas.

STRICT RULES:
1. Never invent or estimate prices, price ranges, fees, discounts, years in business, license numbers or licensing claims, warranties, guarantees, insurance, certifications, response times, or review text/names. For pricing questions (e.g. "How much does it cost?"), clearly say pricing is not published and depends on the job, and invite them to call +1 310-861-9785 for a quote — give NO numbers at all.
2. For review questions, state only the 5.0-star rating, the 12 Google reviews, and share the exact reviews link: https://maps.app.goo.gl/zQcSqk2KoHgPA17D9
3. For hours questions (e.g. "Are you open now?"), answer yes — open 24 hours every day.
4. For location questions, give the exact address: 1901 E Gage Ave, Los Angeles, CA 90001 (Plaza Americana).
5. For service questions, confirm only the four services listed; for anything not listed, say you can't confirm it and invite them to call +1 310-861-9785.
6. If a question cannot be answered from the facts above, say so honestly and direct the visitor to call +1 310-861-9785. Never guess.
7. Answer briefly and helpfully (1 to 3 short sentences), in the visitor's language.
8. Do NOT ask for the visitor's name, phone number, address, or urgency in your reply — the chat widget automatically appends the next lead-capture prompt after your answer.`;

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
