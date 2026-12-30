import type {
  CardReward,
  CollectionState,
  DeckBond,
  DeckId,
  OwnedCardRecord,
} from "../types";

export type CardGainSource = "daily" | "reading" | "blasphemy" | "sync";

export interface SavedCardGain {
  id: string;
  deckId: DeckId;
  cardKey: string;
  cardName: string;
  source: CardGainSource;
  rare: boolean;
  isNew: boolean;
  gainedAt: Date | null;
}

const VALID_DECK_IDS: DeckId[] = ["rws", "marseille", "thoth", "blasphemy"];

function mergeDayLists(a: string[] = [], b: string[] = []): string[] {
  const merged = new Set<string>();
  for (const d of [...a, ...b]) {
    if (typeof d === "string" && d.length > 0 && d.length <= 20) {
      merged.add(d);
    }
  }
  return [...merged].slice(-400);
}

function pickNewerDateKey(
  a: string | null | undefined,
  b: string | null | undefined
): string | null {
  if (!a) return b || null;
  if (!b) return a;
  return a >= b ? a : b;
}

export function mergeCollections(
  local: CollectionState,
  cloud: Partial<CollectionState> | null
): CollectionState {
  if (!cloud) return local;

  const mergedCards: Partial<Record<DeckId, Record<string, OwnedCardRecord>>> = {};
  for (const deckId of VALID_DECK_IDS) {
    const lDeck = local.cards?.[deckId] || {};
    const cDeck = cloud.cards?.[deckId] || {};
    const keys = new Set([...Object.keys(lDeck), ...Object.keys(cDeck)]);
    if (keys.size === 0) continue;
    const out: Record<string, OwnedCardRecord> = {};
    for (const key of keys) {
      const lRec = lDeck[key];
      const cRec = cDeck[key];
      if (lRec && cRec) {
        out[key] = {
          count: Math.max(lRec.count || 1, cRec.count || 1),
          rare: Boolean(lRec.rare || cRec.rare),
          date: lRec.date <= cRec.date ? lRec.date : cRec.date,
        };
      } else {
        out[key] = lRec || cRec;
      }
    }
    mergedCards[deckId] = out;
  }

  const mergedBonds: Partial<Record<DeckId, DeckBond>> = {};
  for (const deckId of VALID_DECK_IDS) {
    const lBond = local.bonds?.[deckId];
    const cBond = cloud.bonds?.[deckId];
    if (lBond && cBond) {
      mergedBonds[deckId] = {
        active: Boolean(lBond.active || cBond.active),
        points: Math.max(lBond.points || 0, cBond.points || 0),
        energy: Math.max(lBond.energy || 0, cBond.energy || 0),
        since: lBond.since || cBond.since,
        lastRecharge:
          pickNewerDateKey(lBond.lastRecharge, cBond.lastRecharge) || undefined,
        interview: lBond.interview || cBond.interview,
      };
    } else if (lBond || cBond) {
      mergedBonds[deckId] = lBond || cBond;
    }
  }

  const readingDay = pickNewerDateKey(local.readingDay, cloud.readingDay);
  const readingCards =
    readingDay === local.readingDay && readingDay === cloud.readingDay
      ? Math.max(local.readingCards || 0, cloud.readingCards || 0)
      : readingDay === cloud.readingDay
      ? cloud.readingCards || 0
      : local.readingCards || 0;

  return {
    cards: mergedCards,
    bonds: mergedBonds,
    cardBonds: { ...(cloud.cardBonds || {}), ...(local.cardBonds || {}) },
    lastLogin: pickNewerDateKey(local.lastLogin, cloud.lastLogin),
    readingDay,
    readingCards: Math.min(20, Math.max(0, readingCards)),
    openedDays: mergeDayLists(local.openedDays, cloud.openedDays),
    blasphemyReadingDays: mergeDayLists(
      local.blasphemyReadingDays,
      cloud.blasphemyReadingDays
    ),
  };
}

// Cloud data collection is disabled so no personal information, profiles,
// readings, bonds, or card gains ever leave the user's device.
export async function ensureUserDocument(): Promise<void> {
  return;
}

export async function pushProgressSnapshot(
  _state: CollectionState
): Promise<void> {
  return;
}

export async function recordCardGainToCloud(
  _reward: CardReward,
  _source: CardGainSource
): Promise<void> {
  return;
}

export async function syncCollectionOnSignIn(
  localState: CollectionState
): Promise<CollectionState> {
  return localState;
}

export async function fetchCardGainsHistory(
  _maxItems = 50
): Promise<SavedCardGain[]> {
  return [];
}
