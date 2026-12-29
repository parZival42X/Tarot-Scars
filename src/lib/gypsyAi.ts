import { dateKey } from "../data/cards";
import { readStorage, writeStorage } from "./storage";

export interface GypsySpreadCardInput {
  key?: string;
  name: string;
  position?: string;
  reversed: boolean;
  meaning?: string;
}

export interface GypsyPipelineSummary {
  toneLens: string;
  dominantElement: string;
  reversalPattern: string;
  stageSummary: string;
  matchedRules: string[];
}

export interface DailyGypsyReading {
  dayKey: string;
  reply: string;
  mode: "spread" | "chat";
  deckName: string;
  spreadName?: string;
  question?: string;
  pipeline: GypsyPipelineSummary;
  savedAt: string;
}

export interface GypsySpreadRequest {
  deckName: string;
  spreadName: string;
  question?: string;
  focus?: string;
  cards: GypsySpreadCardInput[];
}

export interface GypsyChatRequest {
  deckName: string;
  message: string;
}

const DAILY_STORAGE_KEY = "gypsyDailyReading";
const CLIENT_ID_STORAGE_KEY = "gypsyClientId";

function getOrCreateClientId(): string {
  const existing = readStorage<string>(CLIENT_ID_STORAGE_KEY, "");
  if (/^[a-zA-Z0-9_-]{8,80}$/.test(existing)) {
    return existing;
  }
  const generated =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? `ts-${crypto.randomUUID()}`
      : `ts-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  writeStorage(CLIENT_ID_STORAGE_KEY, generated);
  return generated;
}

export function getTodayGypsyKey(): string {
  return dateKey(new Date());
}

export function getLocalDailyGypsyReading(): DailyGypsyReading | null {
  const saved = readStorage<DailyGypsyReading | null>(DAILY_STORAGE_KEY, null);
  if (!saved || saved.dayKey !== getTodayGypsyKey()) {
    return null;
  }
  return saved;
}

export function saveLocalDailyGypsyReading(reading: DailyGypsyReading): void {
  writeStorage(DAILY_STORAGE_KEY, reading);
}

export async function checkGypsyDailyStatus(): Promise<DailyGypsyReading | null> {
  const local = getLocalDailyGypsyReading();
  if (local) return local;

  const clientId = getOrCreateClientId();
  const dayKey = getTodayGypsyKey();
  try {
    const response = await fetch(
      `/api/gypsy-reading/status?dayKey=${encodeURIComponent(dayKey)}`,
      {
        headers: { "X-Gypsy-Client-Id": clientId },
      }
    );
    if (!response.ok) return null;
    const data = (await response.json()) as {
      usedToday?: boolean;
      reading?: DailyGypsyReading | null;
    };
    if (data.usedToday && data.reading) {
      saveLocalDailyGypsyReading(data.reading);
      return data.reading;
    }
    return null;
  } catch {
    return null;
  }
}

export class GypsyDailyLimitError extends Error {
  reading: DailyGypsyReading | null;
  constructor(message: string, reading: DailyGypsyReading | null = null) {
    super(message);
    this.name = "GypsyDailyLimitError";
    this.reading = reading;
  }
}

async function callGypsyEndpoint(
  payload: Record<string, unknown>
): Promise<DailyGypsyReading> {
  const clientId = getOrCreateClientId();
  const dayKey = getTodayGypsyKey();

  let response: Response;
  try {
    response = await fetch("/api/gypsy-reading", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Gypsy-Client-Id": clientId,
      },
      body: JSON.stringify({
        ...payload,
        dayKey,
        clientId,
      }),
    });
  } catch {
    throw new Error(
      "Could not reach the Gypsy AI service. Switch to Offline guide if you're running without the server."
    );
  }

  let data: {
    reply?: string;
    error?: string;
    alreadyUsed?: boolean;
    reading?: DailyGypsyReading | null;
    pipeline?: GypsyPipelineSummary;
  } = {};
  try {
    data = (await response.json()) as typeof data;
  } catch {
    throw new Error(
      "Gypsy AI requires the live server endpoint and is unavailable on static-only hosts. Use Offline guide instead."
    );
  }

  if (response.status === 429 && data.alreadyUsed) {
    if (data.reading) {
      saveLocalDailyGypsyReading(data.reading);
    }
    throw new GypsyDailyLimitError(
      data.error ||
        "You have already received your daily Gypsy AI interpretation. Return tomorrow for a new reading.",
      data.reading || getLocalDailyGypsyReading()
    );
  }

  if (!response.ok || !data.reply) {
    throw new Error(
      data.error || "Gypsy AI could not complete your reading right now."
    );
  }

  const record: DailyGypsyReading = data.reading || {
    dayKey,
    reply: data.reply,
    mode: payload.mode === "spread" ? "spread" : "chat",
    deckName: String(payload.deckName || "Rider-Waite-Smith"),
    spreadName: payload.spreadName ? String(payload.spreadName) : undefined,
    question: payload.question
      ? String(payload.question)
      : payload.message
      ? String(payload.message)
      : undefined,
    pipeline: data.pipeline || {
      toneLens: "Mirror",
      dominantElement: "Spirit",
      reversalPattern: "Balanced tension",
      stageSummary: "Open arc",
      matchedRules: [],
    },
    savedAt: new Date().toISOString(),
  };

  saveLocalDailyGypsyReading(record);
  return record;
}

export function requestGypsySpreadReading(
  input: GypsySpreadRequest
): Promise<DailyGypsyReading> {
  return callGypsyEndpoint({
    mode: "spread",
    ...input,
  });
}

export function requestGypsyChatReply(
  input: GypsyChatRequest
): Promise<DailyGypsyReading> {
  return callGypsyEndpoint({
    mode: "chat",
    deckName: input.deckName,
    message: input.message,
  });
}
