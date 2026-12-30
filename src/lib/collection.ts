import { useEffect, useState } from "react";
import { dateKey, findCardByName, getCardsForDeck } from "../data/cards";
import type {
  CardReward,
  CollectionState,
  DeckBond,
  DeckId,
  DeckInterviewAnswer,
  SavedReadingCard,
} from "../types";
import { pushProgressSnapshot, recordCardGainToCloud } from "./cloudSync";
import { appendLocalCardGain } from "./localAuth";
import { readStorage, useLocalStorage, writeStorage } from "./storage";

const STORAGE_KEY = "collection";

export const DEFAULT_COLLECTION: CollectionState = {
  cards: {},
  bonds: {},
  cardBonds: {},
  lastLogin: null,
  readingDay: null,
  readingCards: 0,
  openedDays: [],
  blasphemyReadingDays: [],
};

export const BASE_READING_BOND_POINTS = 10;
export const INTERVIEW_BONUS_POINTS = 20;
export const DAILY_READING_CARD_CAP = 3;
export const BLASPHEMY_DAYS_PER_CARD = 7;

export interface BondLevelDefinition {
  level: number;
  points: number;
  feature: string;
  detail: string;
}

export const BOND_LEVELS: BondLevelDefinition[] = [
  {
    level: 1,
    points: 0,
    feature: "Deck interview",
    detail: "Ask your deck six questions about working together.",
  },
  {
    level: 2,
    points: 30,
    feature: "Rare card luck",
    detail: "Rare card chance rises from 10% to 25%.",
  },
  {
    level: 3,
    points: 80,
    feature: "Bond mirror spread",
    detail: "A four card spread only this deck can open.",
  },
  {
    level: 4,
    points: 150,
    feature: "Golden card backs",
    detail: "This deck shuffles with gilded backs.",
  },
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function getCollectionState(): CollectionState {
  return { ...DEFAULT_COLLECTION, ...readStorage<CollectionState>(STORAGE_KEY, DEFAULT_COLLECTION) };
}

function saveCollectionState(next: CollectionState): void {
  writeStorage(STORAGE_KEY, next);
}

export function getBondLevel(state: CollectionState, deckId: DeckId): number {
  const bond = state.bonds[deckId];
  if (!bond?.active) return 0;
  return BOND_LEVELS.filter((tier) => bond.points >= tier.points).length;
}

export function getDeckProgress(state: CollectionState, deckId: DeckId) {
  const ownedMap = state.cards[deckId] || {};
  const records = Object.values(ownedMap);
  const total = getCardsForDeck(deckId).length;
  return {
    owned: records.length,
    rare: records.filter((r) => r.rare).length,
    total,
    complete: records.length === total,
  };
}

function awardCard(
  state: CollectionState,
  deckId: DeckId,
  cardKey: string
): { next: CollectionState; reward: CardReward } {
  const deckCards = state.cards[deckId] || {};
  const existing = deckCards[cardKey];
  const rareChance = getBondLevel(state, deckId) >= 2 ? 0.25 : 0.1;
  const rolledRare = Math.random() < rareChance;

  const next: CollectionState = {
    ...state,
    cards: {
      ...state.cards,
      [deckId]: {
        ...deckCards,
        [cardKey]: {
          count: (existing?.count || 0) + 1,
          rare: Boolean(existing?.rare || rolledRare),
          date: existing?.date || new Date().toISOString(),
        },
      },
    },
  };

  return {
    next,
    reward: {
      deckId,
      key: cardKey,
      rare: rolledRare,
      isNew: !existing,
      completed: !existing && getDeckProgress(next, deckId).complete,
    },
  };
}

function syncBlasphemyUnlocks(state: CollectionState): {
  next: CollectionState;
  unlockedNow: string[];
} {
  const openedSet = new Set(state.openedDays || []);
  const qualified = (state.blasphemyReadingDays || []).filter((day) =>
    openedSet.has(day)
  );
  const uniqueQualifiedCount = new Set(qualified).size;
  const deckCards = getCardsForDeck("blasphemy");
  const targetUnlocked = Math.min(
    deckCards.length,
    Math.floor(uniqueQualifiedCount / BLASPHEMY_DAYS_PER_CARD)
  );

  const existing = state.cards.blasphemy || {};
  const nextBlasphemy = { ...existing };
  const unlockedNow: string[] = [];

  for (let i = 0; i < targetUnlocked; i += 1) {
    const key = deckCards[i].key;
    if (!nextBlasphemy[key]) {
      nextBlasphemy[key] = {
        count: 1,
        rare: true,
        date: new Date().toISOString(),
      };
      unlockedNow.push(key);
    }
  }

  return {
    next:
      unlockedNow.length > 0
        ? {
            ...state,
            cards: {
              ...state.cards,
              blasphemy: nextBlasphemy,
            },
          }
        : state,
    unlockedNow,
  };
}

export interface BlasphemyStatus {
  openedToday: boolean;
  readingToday: boolean;
  qualifiedToday: boolean;
  qualifiedTotal: number;
  daysIntoCurrentCard: number;
  daysRequiredPerCard: number;
  unlockedCount: number;
  totalCards: number;
  nextCardName: string | null;
  nextCardPathway: string | null;
}

export function getBlasphemyStatus(
  state: CollectionState,
  todayKey: string = dateKey(new Date())
): BlasphemyStatus {
  const opened = new Set(state.openedDays || []);
  const read = new Set(state.blasphemyReadingDays || []);
  const qualified = [...read].filter((day) => opened.has(day));
  const deckCards = getCardsForDeck("blasphemy");
  const ownedCount = Object.keys(state.cards.blasphemy || {}).length;
  const unlockedByDays = Math.min(
    deckCards.length,
    Math.floor(qualified.length / BLASPHEMY_DAYS_PER_CARD)
  );
  const unlockedCount = Math.max(ownedCount, unlockedByDays);
  const nextCard = unlockedCount < deckCards.length ? deckCards[unlockedCount] : null;

  return {
    openedToday: opened.has(todayKey),
    readingToday: read.has(todayKey),
    qualifiedToday: opened.has(todayKey) && read.has(todayKey),
    qualifiedTotal: qualified.length,
    daysIntoCurrentCard: nextCard
      ? qualified.length % BLASPHEMY_DAYS_PER_CARD
      : BLASPHEMY_DAYS_PER_CARD,
    daysRequiredPerCard: BLASPHEMY_DAYS_PER_CARD,
    unlockedCount,
    totalCards: deckCards.length,
    nextCardName: nextCard?.name || null,
    nextCardPathway: nextCard?.pathway || null,
  };
}

export function recordAppOpened(dayKey: string = dateKey(new Date())): void {
  const state = getCollectionState();
  const opened = state.openedDays || [];
  if (opened.includes(dayKey)) return;
  const updated: CollectionState = {
    ...state,
    openedDays: [...opened, dayKey].slice(-400),
  };
  const { next } = syncBlasphemyUnlocks(updated);
  saveCollectionState(next);
}

export function recordBlasphemyDailyReading(
  dayKey: string = dateKey(new Date())
): CardReward | null {
  const state = getCollectionState();
  const opened = state.openedDays || [];
  const read = state.blasphemyReadingDays || [];
  const updated: CollectionState = {
    ...state,
    openedDays: opened.includes(dayKey) ? opened : [...opened, dayKey].slice(-400),
    blasphemyReadingDays: read.includes(dayKey)
      ? read
      : [...read, dayKey].slice(-400),
  };
  const { next, unlockedNow } = syncBlasphemyUnlocks(updated);
  saveCollectionState(next);
  void pushProgressSnapshot(next);

  if (unlockedNow.length > 0) {
    const key = unlockedNow[unlockedNow.length - 1];
    const reward: CardReward = {
      deckId: "blasphemy",
      key,
      rare: true,
      isNew: true,
      completed: getDeckProgress(next, "blasphemy").complete,
    };
    const card = getCardsForDeck("blasphemy").find((c) => c.key === key);
    appendLocalCardGain({
      deckId: "blasphemy",
      cardKey: key,
      cardName: card?.name || key,
      rare: true,
      source: "blasphemy",
    });
    void recordCardGainToCloud(reward, "blasphemy");
    return reward;
  }
  return null;
}

export function claimDailyCard(deckId: DeckId): CardReward | null {
  if (deckId === "blasphemy") return null;
  const state = getCollectionState();
  const today = dateKey(new Date());
  if (state.lastLogin === today) return null;

  const allKeys = getCardsForDeck(deckId).map((c) => c.key);
  const missingKeys = allKeys.filter((k) => !state.cards[deckId]?.[k]);
  const chosenKey =
    missingKeys.length > 0 && Math.random() < 0.75
      ? pickRandom(missingKeys)
      : pickRandom(allKeys);

  const { next, reward } = awardCard(state, deckId, chosenKey);
  const updated = { ...next, lastLogin: today };
  saveCollectionState(updated);
  const dailyCard = getCardsForDeck(deckId).find((c) => c.key === chosenKey);
  appendLocalCardGain({
    deckId,
    cardKey: chosenKey,
    cardName: dailyCard?.name || chosenKey,
    rare: reward.rare,
    source: "daily",
  });
  void pushProgressSnapshot(updated);
  void recordCardGainToCloud(reward, "daily");
  return reward;
}

export interface ReadingRewardResult {
  card: CardReward | null;
  points: number;
  tired: boolean;
}

export function recordReadingReward(
  deckId: DeckId,
  drawnCards: SavedReadingCard[]
): ReadingRewardResult {
  let state = getCollectionState();
  const today = dateKey(new Date());
  const drawnKeys = drawnCards
    .map((c) => c.key || findCardByName(c.name, deckId)?.key)
    .filter((k): k is string => Boolean(k));

  const earnedToday = state.readingDay === today ? state.readingCards : 0;
  let cardReward: CardReward | null = null;

  if (deckId !== "blasphemy" && earnedToday < DAILY_READING_CARD_CAP && drawnKeys.length > 0) {
    const newKeys = drawnKeys.filter((k) => !state.cards[deckId]?.[k]);
    const pick = pickRandom(newKeys.length > 0 ? newKeys : drawnKeys);
    const result = awardCard(state, deckId, pick);
    cardReward = result.reward;
    state = {
      ...result.next,
      readingDay: today,
      readingCards: earnedToday + 1,
    };
  }

  const bond = state.bonds[deckId];
  let points = 0;
  if (bond?.active && bond.energy >= 20) {
    points = drawnKeys.includes(state.cardBonds[deckId] || "")
      ? 20
      : BASE_READING_BOND_POINTS;
    state = {
      ...state,
      bonds: {
        ...state.bonds,
        [deckId]: {
          ...bond,
          points: bond.points + points,
          energy: Math.max(0, bond.energy - 20),
        },
      },
    };
  }

  saveCollectionState(state);
  if (cardReward) {
    const earnedCard = getCardsForDeck(deckId).find(
      (c) => c.key === cardReward?.key
    );
    appendLocalCardGain({
      deckId,
      cardKey: cardReward.key,
      cardName: earnedCard?.name || cardReward.key,
      rare: cardReward.rare,
      source: "reading",
    });
    void recordCardGainToCloud(cardReward, "reading");
  }

  const blasphemyReward = recordBlasphemyDailyReading(today);
  if (!cardReward && blasphemyReward) {
    cardReward = blasphemyReward;
  }

  return {
    card: cardReward,
    points,
    tired: Boolean(bond?.active && points === 0),
  };
}

function updateBond(deckId: DeckId, patch: Partial<DeckBond>): void {
  const state = getCollectionState();
  const existing = state.bonds[deckId] || { points: 0, energy: 100 };
  saveCollectionState({
    ...state,
    bonds: {
      ...state.bonds,
      [deckId]: { ...existing, ...patch },
    },
  });
}

export function bondWithDeck(deckId: DeckId): void {
  const existing = getCollectionState().bonds[deckId];
  updateBond(deckId, {
    points: existing?.points ?? 0,
    energy: existing?.energy ?? 100,
    active: true,
    since: existing?.since || new Date().toISOString(),
  });
}

export function unbondDeck(deckId: DeckId): void {
  updateBond(deckId, { active: false });
}

export function rechargeDeck(deckId: DeckId): void {
  updateBond(deckId, {
    energy: 100,
    lastRecharge: dateKey(new Date()),
  });
}

export function saveDeckInterview(
  deckId: DeckId,
  answers: DeckInterviewAnswer[]
): void {
  const existing = getCollectionState().bonds[deckId] || { points: 0, energy: 100 };
  updateBond(deckId, {
    interview: {
      date: new Date().toISOString(),
      answers,
    },
    points: existing.points + (existing.interview ? 0 : INTERVIEW_BONUS_POINTS),
  });
}

export function setBondedCard(deckId: DeckId, cardKey: string): void {
  const state = getCollectionState();
  saveCollectionState({
    ...state,
    cardBonds: {
      ...state.cardBonds,
      [deckId]: cardKey,
    },
  });
}

export function useCollection() {
  const [state, , ready] = useLocalStorage<CollectionState>(
    STORAGE_KEY,
    DEFAULT_COLLECTION
  );
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const syncDate = () => setToday(dateKey(new Date()));
    syncDate();
    document.addEventListener("visibilitychange", syncDate);
    return () => document.removeEventListener("visibilitychange", syncDate);
  }, []);

  return {
    state: { ...DEFAULT_COLLECTION, ...state },
    today,
    ready: ready && Boolean(today),
  };
}
