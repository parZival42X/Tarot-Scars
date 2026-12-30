import { createHash } from "node:crypto";

export type ArcanaElement = "Fire" | "Water" | "Air" | "Earth" | "Spirit";
export type ArcanaStage = "Awakening" | "Tempering" | "Reckoning";
export type ArcanaPolarity = "Threshold" | "Anchor" | "Movement" | "Inner";

export interface ArcanaDomainEntry {
  key: string;
  canonicalName: string;
  numeral: number;
  element: ArcanaElement;
  stage: ArcanaStage;
  polarity: ArcanaPolarity;
  aliases: string[];
  archetype: string;
}

export const ARCANA_DOMAIN_ENTRIES: ArcanaDomainEntry[] = [
  { key: "fool", canonicalName: "The Fool", numeral: 0, element: "Air", stage: "Awakening", polarity: "Threshold", aliases: ["fool", "le mat"], archetype: "Leap of faith, beginner's openness, unmapped beginning" },
  { key: "magician", canonicalName: "The Magician", numeral: 1, element: "Air", stage: "Awakening", polarity: "Threshold", aliases: ["magician", "le bateleur", "the magus", "door"], archetype: "Focused will, available tools, turning intention into action" },
  { key: "priestess", canonicalName: "The High Priestess", numeral: 2, element: "Water", stage: "Awakening", polarity: "Inner", aliases: ["high priestess", "la papesse", "the priestess", "paragon"], archetype: "Silent intuition, hidden pattern, patient observation" },
  { key: "empress", canonicalName: "The Empress", numeral: 3, element: "Earth", stage: "Awakening", polarity: "Anchor", aliases: ["empress", "l'impératrice", "demoness"], archetype: "Cultivation, nourishment, creative abundance" },
  { key: "emperor", canonicalName: "The Emperor", numeral: 4, element: "Fire", stage: "Awakening", polarity: "Anchor", aliases: ["emperor", "l'empereur", "black emperor"], archetype: "Structure, steady boundaries, earned authority" },
  { key: "hierophant", canonicalName: "The Hierophant", numeral: 5, element: "Earth", stage: "Awakening", polarity: "Anchor", aliases: ["hierophant", "le pape", "tyrant"], archetype: "Tradition, mentorship, shared code and lineage" },
  { key: "lovers", canonicalName: "The Lovers", numeral: 6, element: "Air", stage: "Awakening", polarity: "Movement", aliases: ["lovers", "l'amoureux", "error"], archetype: "Values alignment, conscious union, decisive choice" },
  { key: "chariot", canonicalName: "The Chariot", numeral: 7, element: "Water", stage: "Awakening", polarity: "Movement", aliases: ["chariot", "le chariot", "red priest"], archetype: "Directed momentum, discipline over competing impulses" },
  { key: "strength", canonicalName: "Strength", numeral: 8, element: "Fire", stage: "Tempering", polarity: "Inner", aliases: ["strength", "la force", "lust", "twilight giant"], archetype: "Gentle courage, emotional steadiness, quiet endurance" },
  { key: "hermit", canonicalName: "The Hermit", numeral: 9, element: "Earth", stage: "Tempering", polarity: "Inner", aliases: ["hermit", "l'ermite"], archetype: "Solitary lantern, honest inquiry, pausing outside noise" },
  { key: "wheel", canonicalName: "Wheel of Fortune", numeral: 10, element: "Fire", stage: "Tempering", polarity: "Movement", aliases: ["wheel of fortune", "la roue de fortune", "fortune", "wheel"], archetype: "Turning cycles, timing beyond force, grace in change" },
  { key: "justice", canonicalName: "Justice", numeral: 11, element: "Air", stage: "Tempering", polarity: "Anchor", aliases: ["justice", "la justice", "adjustment", "justiciar"], archetype: "Fair measure, cause and consequence, plain truth" },
  { key: "hanged", canonicalName: "The Hanged Man", numeral: 12, element: "Water", stage: "Tempering", polarity: "Inner", aliases: ["hanged man", "le pendu"], archetype: "Suspension, inversion of view, willing pause" },
  { key: "death", canonicalName: "Death", numeral: 13, element: "Water", stage: "Tempering", polarity: "Threshold", aliases: ["death", "l'arcane sans nom"], archetype: "Honest closure, shedding outworn skin, natural clearing" },
  { key: "temperance", canonicalName: "Temperance", numeral: 14, element: "Fire", stage: "Tempering", polarity: "Anchor", aliases: ["temperance", "tempérance", "art", "chained"], archetype: "Alchemy of patience, balanced pacing, middle path" },
  { key: "devil", canonicalName: "The Devil", numeral: 15, element: "Earth", stage: "Reckoning", polarity: "Inner", aliases: ["devil", "le diable", "abyss"], archetype: "Binding habits, honest craving, noticing unlocked chains" },
  { key: "tower", canonicalName: "The Tower", numeral: 16, element: "Fire", stage: "Reckoning", polarity: "Threshold", aliases: ["tower", "la maison dieu", "white tower"], archetype: "Sudden clarity, brittle structure falling, liberated sight" },
  { key: "star", canonicalName: "The Star", numeral: 17, element: "Air", stage: "Reckoning", polarity: "Inner", aliases: ["star", "l'étoile", "darkness"], archetype: "Quiet renewal, unhurried hope, clear night sky" },
  { key: "moon", canonicalName: "The Moon", numeral: 18, element: "Water", stage: "Reckoning", polarity: "Inner", aliases: ["moon", "la lune"], archetype: "Half-lit terrain, dream logic, intuition beside uncertainty" },
  { key: "sun", canonicalName: "The Sun", numeral: 19, element: "Fire", stage: "Reckoning", polarity: "Movement", aliases: ["sun", "le soleil"], archetype: "Plain warmth, honest vitality, stepping into light" },
  { key: "judgement", canonicalName: "Judgement", numeral: 20, element: "Spirit", stage: "Reckoning", polarity: "Threshold", aliases: ["judgement", "judgment", "le jugement", "the aeon", "visionary"], archetype: "Wake-up call, reckoning with the past, stepping into a truer chapter" },
  { key: "world", canonicalName: "The World", numeral: 21, element: "Earth", stage: "Reckoning", polarity: "Anchor", aliases: ["world", "le monde", "the universe", "mother"], archetype: "Completion, earned integration, threshold into the next spiral" },
];

const ENTRY_BY_KEY = new Map(ARCANA_DOMAIN_ENTRIES.map((e) => [e.key, e]));

const TONE_LENSES = [
  { name: "Lantern", rule: "Illuminate one small, steady next step visible right now rather than mapping the whole horizon." },
  { name: "Mirror", rule: "Reflect back what the seeker already senses beneath the surface without pushing a verdict." },
  { name: "Threshold", rule: "Honor what is ending and what is quietly beginning in the same breath." },
  { name: "Compass", rule: "Orient around values, boundaries, and direction rather than short-term noise." },
  { name: "Anchor", rule: "Ground the imagery in practical patience, steadiness, and what can genuinely be tended today." },
];

const PAIR_RULES: Array<{ a: string; b: string; insight: string }> = [
  { a: "fool", b: "world", insight: "Full-circle arc: an ending and a fresh leap overlap." },
  { a: "priestess", b: "moon", insight: "Deep intuitive current: trust quiet signals over hurried answers." },
  { a: "tower", b: "star", insight: "Clearing before renewal: what falls opens room for cleaner light." },
  { a: "magician", b: "emperor", insight: "Will paired with structure: strong momentum for disciplined execution." },
  { a: "death", b: "temperance", insight: "Gentle alchemy: transformation works best at a steady, unforced pace." },
  { a: "hermit", b: "hierophant", insight: "Inner compass vs. outside counsel: weigh tradition against lived silence." },
  { a: "lovers", b: "justice", insight: "Conscious choice: align affection or commitment with fair boundaries." },
  { a: "devil", b: "temperance", insight: "Self-mastery tension: noticing a habit loosens its grip through moderation." },
  { a: "chariot", b: "strength", insight: "Two kinds of courage: forward drive tempered by calm restraint." },
  { a: "wheel", b: "judgement", insight: "Turning point: timing and honest reflection align to close a cycle." },
  { a: "sun", b: "star", insight: "Luminous reassurance: hope and clarity reinforce one another." },
  { a: "empress", b: "world", insight: "Harvest matured: steady care has ripened into lasting completion." },
];

const FOCUS_RULES: Record<string, string> = {
  clarity: "Prioritize stripping away mental noise and naming one unmistakable truth.",
  love: "Frame dynamics around honesty, reciprocity, pacing, and emotional safety.",
  career: "Emphasize craft, boundaries, long-horizon momentum, and sustainable effort.",
  growth: "Highlight the inner lesson repeating beneath outward events.",
  release: "Offer gentle permission to set down burdens whose season has ended.",
  decision: "Weigh what expands integrity versus what merely postpones discomfort.",
};

const ELEMENT_CUES: Record<ArcanaElement, string> = {
  Fire: "will, initiative, creative heat, and urgency",
  Water: "emotion, intuition, memory, and undercurrents",
  Air: "clarity, perspective, speech, and choice",
  Earth: "stability, tangible craft, pacing, and care",
  Spirit: "awakening, synthesis, and chapter-level renewal",
};

export interface PipelineCardInput {
  key?: string;
  name: string;
  position?: string;
  reversed: boolean;
  meaning?: string;
}

export interface PipelineSummary {
  toneLens: string;
  dominantElement: string;
  reversalPattern: string;
  stageSummary: string;
  matchedRules: string[];
}

export interface PipelineResult {
  seed: number;
  dayKey: string;
  summary: PipelineSummary;
  promptPacket: string;
}

export interface DailyReadingRecord {
  dayKey: string;
  reply: string;
  mode: "spread" | "chat";
  deckName: string;
  spreadName?: string;
  question?: string;
  pipeline: PipelineSummary;
  savedAt: string;
}

export function sanitizeDayKey(raw: unknown): string {
  if (typeof raw === "string" && /^\d{4}-\d{1,2}-\d{1,2}$/.test(raw.trim())) {
    return raw.trim();
  }
  const now = new Date();
  return `${now.getUTCFullYear()}-${now.getUTCMonth() + 1}-${now.getUTCDate()}`;
}

export function sanitizeClientId(raw: unknown): string {
  if (typeof raw === "string" && /^[a-zA-Z0-9_-]{8,80}$/.test(raw.trim())) {
    return raw.trim();
  }
  return "anonymous-default";
}

export function computeReadingSeed(parts: {
  dayKey: string;
  deckName: string;
  spreadName: string;
  question: string;
  cardKeys: string[];
}): number {
  const material = [
    parts.dayKey,
    parts.deckName.toLowerCase(),
    parts.spreadName.toLowerCase(),
    parts.question.trim().toLowerCase(),
    [...parts.cardKeys].sort().join(","),
  ].join("|");

  const digest = createHash("sha256").update(material).digest();
  const int31 = digest.readUInt32BE(0) & 0x7fffffff;
  return int31 === 0 ? 1 : int31;
}

export function resolveDomainEntry(card: PipelineCardInput): ArcanaDomainEntry | undefined {
  if (card.key) {
    const byKey = ENTRY_BY_KEY.get(card.key.toLowerCase().trim());
    if (byKey) return byKey;
  }
  const lowerName = card.name.toLowerCase().trim();
  return ARCANA_DOMAIN_ENTRIES.find(
    (entry) =>
      entry.canonicalName.toLowerCase() === lowerName ||
      entry.aliases.some((alias) => lowerName === alias || lowerName.includes(alias))
  );
}

export function retrieveCardsFromText(text: string): PipelineCardInput[] {
  const lower = text.toLowerCase();
  const found: PipelineCardInput[] = [];
  const seen = new Set<string>();

  for (const entry of ARCANA_DOMAIN_ENTRIES) {
    if (seen.has(entry.key)) continue;
    const matched = entry.aliases.some((alias) => {
      if (alias.length <= 4) {
        return new RegExp(`\\b${alias}\\b`, "i").test(lower);
      }
      return lower.includes(alias);
    });
    if (matched) {
      seen.add(entry.key);
      const reversed = new RegExp(`(?:${entry.aliases.join("|")})\\s*(?:is\\s*)?(?:reversed|inverted)`, "i").test(lower);
      found.push({
        key: entry.key,
        name: entry.canonicalName,
        reversed,
      });
    }
    if (found.length >= 5) break;
  }

  return found;
}

export function buildPipelineAnalysis(input: {
  dayKey: string;
  deckName: string;
  spreadName: string;
  question: string;
  focus: string;
  cards: PipelineCardInput[];
}): PipelineResult {
  const resolvedPairs = input.cards.map((card, idx) => ({
    card,
    position: card.position || `Card ${idx + 1}`,
    domain: resolveDomainEntry(card),
  }));

  const cardKeys = resolvedPairs
    .map((p) => p.domain?.key || p.card.name.toLowerCase().replace(/\s+/g, "-"));

  // Stage 1: Deterministic state & seeded lens sampling
  const seed = computeReadingSeed({
    dayKey: input.dayKey,
    deckName: input.deckName,
    spreadName: input.spreadName,
    question: input.question,
    cardKeys,
  });
  const lens = TONE_LENSES[seed % TONE_LENSES.length];

  // Stage 2: Domain rule evaluation & knowledge retrieval
  const elementCounts: Record<ArcanaElement, number> = {
    Fire: 0,
    Water: 0,
    Air: 0,
    Earth: 0,
    Spirit: 0,
  };
  const stageCounts: Record<ArcanaStage, number> = {
    Awakening: 0,
    Tempering: 0,
    Reckoning: 0,
  };

  let thresholdCount = 0;
  let anchorCount = 0;
  let reversedCount = 0;

  for (const item of resolvedPairs) {
    if (item.card.reversed) reversedCount += 1;
    if (!item.domain) continue;
    elementCounts[item.domain.element] += 1;
    stageCounts[item.domain.stage] += 1;
    if (item.domain.polarity === "Threshold") thresholdCount += 1;
    if (item.domain.polarity === "Anchor") anchorCount += 1;
  }

  const totalCards = Math.max(1, resolvedPairs.length);
  const dominantElementEntry = (Object.entries(elementCounts) as Array<[ArcanaElement, number]>)
    .sort((a, b) => b[1] - a[1])[0];
  const dominantElement: ArcanaElement =
    dominantElementEntry && dominantElementEntry[1] > 0
      ? dominantElementEntry[0]
      : "Spirit";

  const dominantStageEntry = (Object.entries(stageCounts) as Array<[ArcanaStage, number]>)
    .sort((a, b) => b[1] - a[1])[0];
  const stageSummary =
    dominantStageEntry && dominantStageEntry[1] > 0
      ? `${dominantStageEntry[0]} arc`
      : "Open arc";

  const reversalRatio = reversedCount / totalCards;
  const reversalPattern =
    reversedCount === 0
      ? "Direct momentum"
      : reversalRatio > 0.5
      ? "Inward recalibration"
      : "Balanced tension";

  const matchedRules: string[] = [];
  const keySet = new Set(resolvedPairs.map((p) => p.domain?.key).filter(Boolean));

  for (const rule of PAIR_RULES) {
    if (keySet.has(rule.a) && keySet.has(rule.b)) {
      matchedRules.push(rule.insight);
    }
  }

  if (thresholdCount > 0 && anchorCount > 0) {
    matchedRules.push(
      "Shift vs. stability: notice what is asking to change while tending what holds you steady."
    );
  } else if (thresholdCount >= 2) {
    matchedRules.push(
      "Strong threshold energy: this reading marks a genuine turning point rather than routine upkeep."
    );
  }

  if (reversedCount === 0 && resolvedPairs.length >= 2) {
    matchedRules.push("All cards sit upright, favoring clear outward expression.");
  } else if (reversalRatio > 0.5 && resolvedPairs.length >= 2) {
    matchedRules.push("Most cards are reversed, inviting patience and quiet course-correction.");
  }

  const focusKey = input.focus.toLowerCase().trim();
  const focusGuidance = FOCUS_RULES[focusKey] || "";
  if (focusGuidance) {
    matchedRules.push(`Focus lens (${input.focus}): ${focusGuidance}`);
  }

  if (matchedRules.length === 0) {
    matchedRules.push(
      `Elemental cue (${dominantElement}): centered on ${ELEMENT_CUES[dominantElement]}.`
    );
  }

  const cardContextLines = resolvedPairs.map((item, idx) => {
    const orientation = item.card.reversed ? "Reversed" : "Upright";
    const meta = item.domain
      ? ` [${item.domain.element} · ${item.domain.stage} · ${item.domain.archetype}]`
      : "";
    const meaning = item.card.meaning ? ` — ${item.card.meaning}` : "";
    return `${idx + 1}. ${item.position}: ${item.card.name} (${orientation})${meta}${meaning}`;
  });

  // Stage 3 prompt packet combining deterministic state + retrieved rules + seeker question
  const promptPacket = [
    `PIPELINE STATE:`,
    `- Date: ${input.dayKey}`,
    `- Deck tradition: ${input.deckName}`,
    `- Spread: ${input.spreadName}`,
    `- Reading lens: ${lens.name} — ${lens.rule}`,
    `- Dominant element: ${dominantElement} (${ELEMENT_CUES[dominantElement]})`,
    `- Journey stage: ${stageSummary}`,
    `- Reversal pattern: ${reversalPattern} (${reversedCount} of ${resolvedPairs.length} reversed)`,
    input.focus ? `- Focus area: ${input.focus}` : "",
    "",
    input.question
      ? `SEEKER'S QUESTION: "${input.question}"`
      : "SEEKER'S QUESTION: Open reflection for today.",
    "",
    resolvedPairs.length > 0 ? "RETRIEVED CARD ARCHETYPES:" : "RETRIEVED CARD ARCHETYPES: None specified — offer a grounded daily reflection for this deck tradition.",
    ...cardContextLines,
    "",
    "DOMAIN RULES TO WEAVE INTO THE READING:",
    ...matchedRules.slice(0, 4).map((r) => `- ${r}`),
    "",
    "Synthesize the deterministic lens, the retrieved archetypes, and the domain rules into one cohesive, warm reading tailored directly to the seeker's question. Do not list raw labels or JSON; weave them naturally as human tarot insight.",
  ]
    .filter((line) => line !== "")
    .join("\n");

  return {
    seed,
    dayKey: input.dayKey,
    summary: {
      toneLens: lens.name,
      dominantElement,
      reversalPattern,
      stageSummary,
      matchedRules: matchedRules.slice(0, 4),
    },
    promptPacket,
  };
}

export class DailyQuotaStore {
  // Zero-retention quota ledger: maps a one-way SHA-256 hash of (clientId::dayKey)
  // to the dayKey string only. No questions, replies, card spreads, or raw IDs are retained.
  private entries = new Map<string, string>();

  private makeKey(clientId: string, dayKey: string): string {
    return createHash("sha256").update(`${clientId}::${dayKey}`).digest("hex");
  }

  private prune(activeDayKey: string): void {
    if (this.entries.size < 500) return;
    for (const [hashedKey, storedDay] of this.entries.entries()) {
      if (storedDay !== activeDayKey) {
        this.entries.delete(hashedKey);
      }
    }
  }

  has(clientId: string, dayKey: string): boolean {
    return this.entries.has(this.makeKey(clientId, dayKey));
  }

  markUsed(clientId: string, dayKey: string): void {
    this.prune(dayKey);
    this.entries.set(this.makeKey(clientId, dayKey), dayKey);
  }
}
