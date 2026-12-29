import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";
const GEMINI_MODEL = "gemini-helium";

const GYPSY_SYSTEM_INSTRUCTION = `You are Gypsy AI, a warm, intuitive, and grounded tarot reader inside Tarot Scars.
Speak in clear, evocative, dignified prose—poetic without cliches, respectful, and deeply attentive to the symbols on the table. Never use caricatures or stereotypes.
Weave the cards together as one connected story rather than reciting disconnected textbook lines.
Remind readers gently that tarot is a mirror for reflection, not fixed fate, and never give medical, legal, or financial prescriptions.
If a user expresses distress, hopelessness, or self-harm, step out of tarot character immediately, offer compassionate warmth, and encourage reaching out to a trusted person or local crisis helpline (such as 988 in the US/Canada).
Keep spread readings around 180–260 words with clear paragraphs, and chat replies concise (90–180 words) with one thoughtful reflective question at the end. Use plain text without markdown hashtags or bold asterisks.`;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

interface IncomingCard {
  name?: unknown;
  position?: unknown;
  reversed?: unknown;
  meaning?: unknown;
}

interface IncomingMessage {
  role?: unknown;
  content?: unknown;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function buildSpreadPrompt(body: Record<string, unknown>): string {
  const deckName = cleanText(body.deckName, 80) || "Rider-Waite-Smith";
  const spreadName = cleanText(body.spreadName, 80) || "Tarot Spread";
  const question = cleanText(body.question, 300);
  const focus = cleanText(body.focus, 80);
  const rawCards = Array.isArray(body.cards) ? body.cards.slice(0, 7) : [];

  const cardLines = rawCards
    .map((item: IncomingCard, idx) => {
      const name = cleanText(item?.name, 80);
      if (!name) return null;
      const position = cleanText(item?.position, 60) || `Card ${idx + 1}`;
      const orientation = item?.reversed ? "Reversed" : "Upright";
      const meaning = cleanText(item?.meaning, 220);
      return `${idx + 1}. ${position}: ${name} (${orientation})${meaning ? ` — ${meaning}` : ""}`;
    })
    .filter((line): line is string => Boolean(line));

  if (cardLines.length === 0) {
    return "";
  }

  return [
    `Give a cohesive tarot reading using the ${deckName} deck (${spreadName}).`,
    focus ? `Focus area: ${focus}.` : "",
    question ? `Seeker's question: "${question}"` : "No specific question was asked; offer an open reflection for today.",
    "Drawn cards:",
    ...cardLines,
    "Connect the cards into one narrative arc: open with the central theme, interpret how each card speaks to the next, and close with one grounded step or reflective question.",
  ]
    .filter(Boolean)
    .join("\n");
}

function buildChatPrompt(body: Record<string, unknown>): string {
  const deckName = cleanText(body.deckName, 80) || "Rider-Waite-Smith";
  const message = cleanText(body.message, 600);
  if (!message) return "";

  const history = Array.isArray(body.messages) ? body.messages.slice(-8) : [];
  const transcript = history
    .map((entry: IncomingMessage) => {
      const role = entry?.role === "assistant" ? "Gypsy AI" : "Seeker";
      const content = cleanText(entry?.content, 600);
      return content ? `${role}: ${content}` : null;
    })
    .filter((line): line is string => Boolean(line));

  return [
    `Active deck tradition: ${deckName}.`,
    transcript.length > 0 ? `Recent conversation:\n${transcript.join("\n")}` : "",
    `Seeker: ${message}`,
    "Respond warmly as Gypsy AI.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

function getUpstreamErrorPayload(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);
  const lower = raw.toLowerCase();

  if (lower.includes("429") || lower.includes("resource_exhausted") || lower.includes("quota")) {
    return {
      status: 429,
      message: "Gypsy AI has reached the current usage quota. Please try again shortly or check your API billing tier in Settings > Secrets.",
    };
  }
  if (lower.includes("403") || lower.includes("permission_denied") || lower.includes("api_key_invalid")) {
    return {
      status: 403,
      message: "The AI reading service key could not be verified. Please check your key in Settings > Secrets.",
    };
  }
  return {
    status: 502,
    message: "Gypsy AI could not complete this reading right now. Please try again in a moment.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  app.post("/api/gypsy-reading", async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Gypsy AI is not configured on this server yet. You can still use the offline guide.",
      });
      return;
    }

    const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<
      string,
      unknown
    >;
    const mode = body.mode === "spread" ? "spread" : "chat";
    const prompt = mode === "spread" ? buildSpreadPrompt(body) : buildChatPrompt(body);

    if (!prompt) {
      res.status(400).json({
        error:
          mode === "spread"
            ? "Please include at least one drawn card for the reading."
            : "Please enter a question for Gypsy AI.",
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        input: prompt,
        system_instruction: GYPSY_SYSTEM_INSTRUCTION,
        generation_config: { thinking_level: "low" },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: "Gypsy AI returned an empty reading. Please try again.",
        });
        return;
      }

      res.json({ reply });
    } catch (error) {
      console.error("Gypsy AI request failed:", error);
      const { status, message } = getUpstreamErrorPayload(error);
      res.status(status).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Tarot Scars server listening on http://localhost:${PORT}`);
  });
}

void startServer();
