import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";
import {
  buildPipelineAnalysis,
  DailyQuotaStore,
  retrieveCardsFromText,
  sanitizeClientId,
  sanitizeDayKey,
  type DailyReadingRecord,
  type PipelineCardInput,
} from "./server/gypsyPipeline.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";
const GEMINI_MODEL = "gemini-helium";

const GYPSY_SYSTEM_INSTRUCTION = `You are Gypsy AI, a warm, intuitive, and grounded tarot reader inside Tarot Scars.
Speak in clear, evocative, dignified prose—poetic without cliches, respectful, and deeply attentive to the symbols on the table. Never use caricatures or stereotypes.
Weave the deterministic reading lens, the retrieved card archetypes, and the domain rules together as one connected story rather than reciting disconnected textbook lines.
Remind readers gently that tarot is a mirror for reflection, not fixed fate, and never give medical, legal, or financial prescriptions.
If a user expresses distress, hopelessness, or self-harm, step out of tarot character immediately, offer compassionate warmth, and encourage reaching out to a trusted person or local crisis helpline (such as 988 in the US/Canada).
Keep the full daily interpretation around 180–260 words with clear paragraphs, ending with one grounded reflective question. Use plain text without markdown hashtags or bold asterisks.`;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

const dailyQuota = new DailyQuotaStore();

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function getUpstreamErrorPayload(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);
  const lower = raw.toLowerCase();

  if (lower.includes("429") || lower.includes("resource_exhausted") || lower.includes("quota")) {
    return {
      status: 429,
      message:
        "Gypsy AI has reached the current usage quota. Please try again shortly or check your API billing tier in Settings > Secrets.",
    };
  }
  if (lower.includes("403") || lower.includes("permission_denied") || lower.includes("api_key_invalid")) {
    return {
      status: 403,
      message:
        "The AI reading service key could not be verified. Please check your key in Settings > Secrets.",
    };
  }
  return {
    status: 502,
    message:
      "Gypsy AI could not complete this reading right now. Please try again in a moment.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "64kb" }));

  // Check whether the caller has already received today's single Gypsy AI interpretation.
  // Returns only a boolean flag; no questions or readings are stored on the server.
  app.get("/api/gypsy-reading/status", (req: Request, res: Response) => {
    const clientId = sanitizeClientId(req.header("x-gypsy-client-id") || req.query.clientId);
    const dayKey = sanitizeDayKey(req.query.dayKey);
    res.json({
      dayKey,
      usedToday: dailyQuota.has(clientId, dayKey),
    });
  });

  app.post("/api/gypsy-reading", async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error:
          "Gypsy AI is not configured on this server yet. You can still use the offline guide.",
      });
      return;
    }

    const body = (req.body && typeof req.body === "object" ? req.body : {}) as Record<
      string,
      unknown
    >;

    const clientId = sanitizeClientId(req.header("x-gypsy-client-id") || body.clientId);
    const dayKey = sanitizeDayKey(body.dayKey);

    // Enforce strictly one Gypsy AI interpretation per day per hashed client key.
    if (dailyQuota.has(clientId, dayKey)) {
      res.status(429).json({
        error:
          "You have already received your daily Gypsy AI interpretation. Return tomorrow for a new reading.",
        alreadyUsed: true,
        dayKey,
      });
      return;
    }

    const mode: "spread" | "chat" = body.mode === "spread" ? "spread" : "chat";
    const deckName = cleanText(body.deckName, 80) || "Rider-Waite-Smith";
    const spreadName =
      cleanText(body.spreadName, 80) || (mode === "spread" ? "Tarot Spread" : "Daily Question");
    const focus = cleanText(body.focus, 80);
    const question =
      mode === "spread" ? cleanText(body.question, 300) : cleanText(body.message, 600);

    let cards: PipelineCardInput[] = [];
    if (mode === "spread") {
      const rawCards = Array.isArray(body.cards) ? body.cards.slice(0, 7) : [];
      cards = rawCards
        .map((item, idx): PipelineCardInput | null => {
          const rec = (item && typeof item === "object" ? item : {}) as Record<
            string,
            unknown
          >;
          const name = cleanText(rec.name, 80);
          if (!name) return null;
          return {
            key: cleanText(rec.key, 40) || undefined,
            name,
            position: cleanText(rec.position, 60) || `Card ${idx + 1}`,
            reversed: Boolean(rec.reversed),
            meaning: cleanText(rec.meaning, 220) || undefined,
          };
        })
        .filter((c): c is PipelineCardInput => c !== null);

      if (cards.length === 0) {
        res.status(400).json({
          error: "Please include at least one drawn card for the reading.",
        });
        return;
      }
    } else {
      if (!question) {
        res.status(400).json({
          error: "Please enter a question for Gypsy AI.",
        });
        return;
      }
      cards = retrieveCardsFromText(question);
    }

    // Stage 1 + Stage 2: deterministic seed/lens + domain rules & retrieval
    const pipeline = buildPipelineAnalysis({
      dayKey,
      deckName,
      spreadName,
      question,
      focus,
      cards,
    });

    // Stage 3: probabilistic language generation conditioned on Stage 1 + Stage 2
    try {
      const interaction = await ai.interactions.create({
        model: GEMINI_MODEL,
        input: pipeline.promptPacket,
        system_instruction: GYPSY_SYSTEM_INSTRUCTION,
        generation_config: {
          seed: pipeline.seed,
          thinking_level: "low",
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: "Gypsy AI returned an empty reading. Please try again.",
        });
        return;
      }

      const record: DailyReadingRecord = {
        dayKey,
        reply,
        mode,
        deckName,
        spreadName,
        question: question || undefined,
        pipeline: pipeline.summary,
        savedAt: new Date().toISOString(),
      };

      // Record only the hashed daily-limit marker; return the reading directly
      // to the user's device without keeping a copy on the server.
      dailyQuota.markUsed(clientId, dayKey);

      res.json({
        reply,
        dayKey,
        alreadyUsed: true,
        pipeline: pipeline.summary,
        reading: record,
      });
    } catch (error) {
      const { status, message } = getUpstreamErrorPayload(error);
      console.error("Gypsy AI request failed (upstream status:", status, ")");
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
