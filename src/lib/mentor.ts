import { getCardsForDeck } from "../data/cards";
import { DECKS } from "../data/decks";
import type { CardVariant, DeckId } from "../types";

const SAFETY_PATTERN =
  /suicid|kill(ing)? myself|end(ing)? my life|self[- ]?harm|hurt(ing)? myself|harm(ing)? myself|want to die|abus(e|ed|ing|ive)\b/i;

const SAFETY_MESSAGE =
  "I'm setting the cards aside, because you matter more than any reading. I'm a simple card guide and can't give you the support you deserve here.\n\nIf you might be in danger, please contact your local emergency services now. A crisis line, or someone you trust, can be with you in this. You don't have to carry it alone.";

const REVERSED_GUIDE =
  "A reversed card is one that lands upside down. Many readers see its energy as blocked, delayed, or turned inward. It isn't simply the opposite, and it isn't bad luck.\n\nStart with the upright meaning, then ask where that quality feels stuck or quiet in your life. Name a card and I'll show you both of its meanings.";

const FALLBACK_GUIDE =
  'I can explain any of the 22 major arcana. Tell me the name of a card, such as The Moon or Strength, and add "reversed" if it fell upside down.';

export const MENTOR_SUGGESTIONS = [
  "What does The Moon teach?",
  "Is drawing Death a bad sign?",
  "How do I read a reversed card?",
];

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

interface MatchedCard {
  card: CardVariant;
  at: number;
  reversed: boolean;
  position?: string;
}

function findCardsInText(text: string, deckId: DeckId): MatchedCard[] {
  const rwsCards = getCardsForDeck("rws");
  const activeCards = getCardsForDeck(deckId);
  const matches: MatchedCard[] = [];

  activeCards.forEach((card, index) => {
    const aliases = [...new Set([card.name, rwsCards[index].name])].map((name) =>
      escapeRegExp(name.replace(/^The /, ""))
    );
    const regex = new RegExp(`(?<!\\p{L})(${aliases.join("|")})(?!\\p{L})(.*)`, "isu");
    const match = text.match(regex);
    if (!match || match.index === undefined) return;
    const trailing = match[2] || "";
    matches.push({
      card,
      at: match.index,
      reversed: /^\s*(is |was |card )?reversed\b/i.test(trailing),
      position: trailing.match(/^(?: reversed)? \(([^)]+)\)/)?.[1],
    });
  });

  return matches.sort((a, b) => a.at - b.at);
}

function formatCardEntry(match: MatchedCard, isDrawnPrompt: boolean): string {
  const heading = `${match.card.name}${match.reversed ? " reversed" : ""}${
    match.position ? ` (${match.position})` : ""
  }`;
  const meaning = match.reversed
    ? match.card.reversedMeaning
    : isDrawnPrompt
    ? match.card.upright
    : `Upright: ${match.card.upright}\n\nReversed: ${match.card.reversedMeaning}`;
  return `${heading}\n\n${match.card.description}\n\n${meaning}`;
}

export function getMentorReply(prompt: string, deckId: DeckId): string {
  if (SAFETY_PATTERN.test(prompt)) {
    return SAFETY_MESSAGE;
  }

  const drawMarker = prompt.lastIndexOf("I drew ");
  const isDrawnPrompt = drawMarker >= 0;
  const searchTarget = isDrawnPrompt ? prompt.slice(drawMarker) : prompt;
  const matches = findCardsInText(searchTarget, deckId);

  if (matches.length === 0) {
    return /revers/i.test(prompt) ? REVERSED_GUIDE : FALLBACK_GUIDE;
  }

  const deckName = DECKS.find((d) => d.id === deckId)?.name || "Rider-Waite-Smith";
  const closing =
    matches.length > 1
      ? "Read them in order, as one story. Which card holds your attention, and what does it touch in your life right now?"
      : "What does this card touch in your life right now?";

  return [`In the ${deckName} deck:`, ...matches.map((m) => formatCardEntry(m, isDrawnPrompt)), closing].join(
    "\n\n"
  );
}
