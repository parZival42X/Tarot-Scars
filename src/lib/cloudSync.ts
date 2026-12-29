import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  type Timestamp,
} from "firebase/firestore";
import { getCardsForDeck } from "../data/cards";
import type {
  CardReward,
  CollectionState,
  DeckBond,
  DeckId,
  OwnedCardRecord,
} from "../types";
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
} from "./firebase";
import { readStorage, writeStorage } from "./storage";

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
const CARD_KEY_PATTERN = /^[a-z0-9_-]{1,40}$/;

function sanitizeDeckMap<T>(
  input: Partial<Record<DeckId, T>> | undefined
): Partial<Record<DeckId, T>> {
  const clean: Partial<Record<DeckId, T>> = {};
  if (!input || typeof input !== "object") return clean;
  for (const id of VALID_DECK_IDS) {
    if (input[id] !== undefined) {
      clean[id] = input[id];
    }
  }
  return clean;
}

function sanitizeCardRecords(
  input: Partial<Record<DeckId, Record<string, OwnedCardRecord>>> | undefined
): Partial<Record<DeckId, Record<string, OwnedCardRecord>>> {
  const clean: Partial<Record<DeckId, Record<string, OwnedCardRecord>>> = {};
  if (!input || typeof input !== "object") return clean;
  for (const deckId of VALID_DECK_IDS) {
    const deckMap = input[deckId];
    if (!deckMap || typeof deckMap !== "object") continue;
    const validEntries: Record<string, OwnedCardRecord> = {};
    for (const [key, rec] of Object.entries(deckMap)) {
      if (!CARD_KEY_PATTERN.test(key) || !rec || typeof rec !== "object") continue;
      validEntries[key] = {
        count: Math.max(1, Math.min(9999, Math.floor(Number(rec.count) || 1))),
        rare: Boolean(rec.rare),
        date:
          typeof rec.date === "string" && rec.date.length <= 40
            ? rec.date
            : new Date().toISOString(),
      };
    }
    clean[deckId] = validEntries;
  }
  return clean;
}

function sanitizeBonds(
  input: Partial<Record<DeckId, DeckBond>> | undefined
): Partial<Record<DeckId, DeckBond>> {
  const clean: Partial<Record<DeckId, DeckBond>> = {};
  if (!input || typeof input !== "object") return clean;
  for (const deckId of VALID_DECK_IDS) {
    const bond = input[deckId];
    if (!bond || typeof bond !== "object") continue;
    clean[deckId] = {
      active: Boolean(bond.active),
      points: Math.max(0, Math.min(100000, Math.floor(Number(bond.points) || 0))),
      energy: Math.max(0, Math.min(100, Math.floor(Number(bond.energy) || 0))),
      ...(typeof bond.since === "string" && bond.since.length <= 40
        ? { since: bond.since }
        : {}),
      ...(typeof bond.lastRecharge === "string" && bond.lastRecharge.length <= 20
        ? { lastRecharge: bond.lastRecharge }
        : {}),
      ...(bond.interview && Array.isArray(bond.interview.answers)
        ? {
            interview: {
              date: String(bond.interview.date || new Date().toISOString()).slice(0, 40),
              answers: bond.interview.answers.slice(0, 6).map((a) => ({
                key: String(a.key || "").slice(0, 40),
                reversed: Boolean(a.reversed),
              })),
            },
          }
        : {}),
    };
  }
  return clean;
}

function mergeDayLists(a: string[] = [], b: string[] = []): string[] {
  const merged = new Set<string>();
  for (const d of [...a, ...b]) {
    if (typeof d === "string" && d.length > 0 && d.length <= 20) {
      merged.add(d);
    }
  }
  return [...merged].slice(-400);
}

function pickNewerDateKey(a: string | null | undefined, b: string | null | undefined): string | null {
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
        lastRecharge: pickNewerDateKey(lBond.lastRecharge, cBond.lastRecharge) || undefined,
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

function getSafeCardName(deckId: DeckId, cardKey: string): string {
  const found = getCardsForDeck(deckId).find((c) => c.key === cardKey);
  return (found?.name || cardKey).slice(0, 80);
}

export async function ensureUserDocument(): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.email) return;
  const userPath = `users/${user.uid}`;
  const ref = doc(db, "users", user.uid);
  try {
    const snap = await getDoc(ref);
    const displayName = (
      user.displayName ||
      readStorage<{ name?: string }>("profile", {}).name ||
      user.email.split("@")[0] ||
      "Reader"
    )
      .trim()
      .slice(0, 60);

    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        displayName: displayName || "Reader",
        email: user.email.slice(0, 160),
        photoURL: user.photoURL ? user.photoURL.slice(0, 500) : null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(
        ref,
        {
          displayName: displayName || "Reader",
          email: user.email.slice(0, 160),
          photoURL: user.photoURL ? user.photoURL.slice(0, 500) : null,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function pushProgressSnapshot(state: CollectionState): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  const progressPath = `users/${user.uid}/progress/current`;
  const pathway = readStorage<{ cardKey?: string; sequence?: number } | null>(
    "pathwayResult",
    null
  );

  const payload = {
    ownerId: user.uid,
    cards: sanitizeCardRecords(state.cards),
    cardBonds: sanitizeDeckMap(state.cardBonds),
    bonds: sanitizeBonds(state.bonds),
    lastLogin:
      typeof state.lastLogin === "string" && state.lastLogin.length <= 20
        ? state.lastLogin
        : null,
    readingDay:
      typeof state.readingDay === "string" && state.readingDay.length <= 20
        ? state.readingDay
        : null,
    readingCards: Math.max(0, Math.min(20, Math.floor(Number(state.readingCards) || 0))),
    openedDays: mergeDayLists(state.openedDays),
    blasphemyReadingDays: mergeDayLists(state.blasphemyReadingDays),
    ...(pathway?.cardKey && CARD_KEY_PATTERN.test(pathway.cardKey)
      ? {
          pathwayKey: pathway.cardKey,
          pathwaySequence: Math.max(0, Math.min(9, Math.floor(Number(pathway.sequence) || 9))),
        }
      : {}),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, "users", user.uid, "progress", "current"), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, progressPath);
  }
}

export async function recordCardGainToCloud(
  reward: CardReward,
  source: CardGainSource
): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return;
  if (!VALID_DECK_IDS.includes(reward.deckId) || !CARD_KEY_PATTERN.test(reward.key)) {
    return;
  }

  const gainId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  const gainPath = `users/${user.uid}/cardGains/${gainId}`;

  try {
    await setDoc(doc(db, "users", user.uid, "cardGains", gainId), {
      ownerId: user.uid,
      deckId: reward.deckId,
      cardKey: reward.key,
      cardName: getSafeCardName(reward.deckId, reward.key),
      source,
      rare: Boolean(reward.rare),
      isNew: Boolean(reward.isNew),
      gainedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, gainPath);
  }
}

export async function syncCollectionOnSignIn(
  localState: CollectionState
): Promise<CollectionState> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return localState;

  await ensureUserDocument();

  const progressPath = `users/${user.uid}/progress/current`;
  let cloudState: Partial<CollectionState> | null = null;
  try {
    const snap = await getDoc(doc(db, "users", user.uid, "progress", "current"));
    if (snap.exists()) {
      cloudState = snap.data() as Partial<CollectionState>;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, progressPath);
  }

  const merged = mergeCollections(localState, cloudState);
  writeStorage("collection", merged);
  await pushProgressSnapshot(merged);

  // Record any locally owned cards not yet in the cloud snapshot as synced gains (capped at 10).
  const newToCloud: Array<{ deckId: DeckId; key: string; rare: boolean }> = [];
  for (const deckId of VALID_DECK_IDS) {
    const lDeck = localState.cards?.[deckId] || {};
    const cDeck = cloudState?.cards?.[deckId] || {};
    for (const [key, rec] of Object.entries(lDeck)) {
      if (!cDeck[key] && CARD_KEY_PATTERN.test(key)) {
        newToCloud.push({ deckId, key, rare: Boolean(rec.rare) });
      }
    }
  }

  for (const item of newToCloud.slice(0, 10)) {
    await recordCardGainToCloud(
      {
        deckId: item.deckId,
        key: item.key,
        rare: item.rare,
        isNew: true,
        completed: false,
      },
      "sync"
    );
  }

  return merged;
}

export async function fetchCardGainsHistory(
  maxItems = 50
): Promise<SavedCardGain[]> {
  const user = auth.currentUser;
  if (!user) return [];
  const gainsPath = `users/${user.uid}/cardGains`;

  try {
    const q = query(
      collection(db, "users", user.uid, "cardGains"),
      where("ownerId", "==", user.uid),
      orderBy("gainedAt", "desc"),
      limit(Math.min(100, Math.max(1, maxItems)))
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const data = docSnap.data();
      const ts = data.gainedAt as Timestamp | undefined;
      return {
        id: docSnap.id,
        deckId: (VALID_DECK_IDS.includes(data.deckId) ? data.deckId : "rws") as DeckId,
        cardKey: String(data.cardKey || "fool"),
        cardName: String(data.cardName || data.cardKey || "Unknown Card"),
        source: (data.source || "daily") as CardGainSource,
        rare: Boolean(data.rare),
        isNew: Boolean(data.isNew),
        gainedAt: ts && typeof ts.toDate === "function" ? ts.toDate() : null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, gainsPath);
  }
}
