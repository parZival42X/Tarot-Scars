import type { MentorMessage } from "../types";

export interface GypsySpreadCardInput {
  name: string;
  position?: string;
  reversed: boolean;
  meaning?: string;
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
  messages?: MentorMessage[];
}

async function callGypsyEndpoint(payload: Record<string, unknown>): Promise<string> {
  let response: Response;
  try {
    response = await fetch("/api/gypsy-reading", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Could not reach the Gypsy AI service. Switch to Offline guide if you're running without the server."
    );
  }

  let data: { reply?: string; error?: string } = {};
  try {
    data = (await response.json()) as { reply?: string; error?: string };
  } catch {
    // Non-JSON response (e.g. static host without /api routes)
    throw new Error(
      "Gypsy AI requires the live server endpoint and is unavailable on static-only hosts. Use Offline guide instead."
    );
  }

  if (!response.ok || !data.reply) {
    throw new Error(
      data.error || "Gypsy AI could not complete your reading right now."
    );
  }

  return data.reply;
}

export function requestGypsySpreadReading(
  input: GypsySpreadRequest
): Promise<string> {
  return callGypsyEndpoint({
    mode: "spread",
    ...input,
  });
}

export function requestGypsyChatReply(
  input: GypsyChatRequest
): Promise<string> {
  return callGypsyEndpoint({
    mode: "chat",
    deckName: input.deckName,
    message: input.message,
    messages: (input.messages || []).slice(-8).map((m) => ({
      role: m.role,
      content: m.content,
    })),
  });
}
