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
import { readStorage, useLocalStorage, writeStorage } from "./storage";

const STORAGE_KEY = "collection";

export const DEFAULT_COLLECTION: CollectionState = {
  cards: {},
  bonds: {},
  cardBonds: {},
  lastLogin: null,
  readingDay: null,
  readingCards: 0,
};

export const BASE_READING_BOND_POINTS = 10;
export const INTERVIEW_BONUS_POINTS = 20;
export const DAILY_READING_CARD_CAP = 3;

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

export function claimDailyCard(deckId: DeckId): CardReward | null {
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
  saveCollectionState({ ...next, lastLogin: today });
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

  if (earnedToday < DAILY_READING_CARD_CAP && drawnKeys.length > 0) {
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
