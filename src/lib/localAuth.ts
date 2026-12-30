import { dateKey } from "../data/cards";
import type { CollectionState, DeckId, SavedReading } from "../types";
import { readStorage, writeStorage } from "./storage";

const ACCOUNTS_KEY = "localAccounts";
const VAULT_PREFIX = "vault:";
const LOCAL_GAINS_KEY = "localGains";
const PBKDF2_ITERATIONS = 120_000;
const MAX_LOCAL_GAINS = 60;
const MAX_ACCOUNTS = 12;

export type LocalGainSource = "daily" | "reading" | "blasphemy" | "sync";

export interface LocalCardGain {
  id: string;
  deckId: DeckId;
  cardKey: string;
  cardName: string;
  rare: boolean;
  source: LocalGainSource;
  gainedAt: string;
}

export interface LocalAccountRecord {
  id: string;
  usernameKey: string;
  displayName: string;
  saltHex: string;
  hashHex: string;
  createdAt: string;
  lastLoginAt: string;
}

export interface LocalSessionUser {
  id: string;
  usernameKey: string;
  displayName: string;
  createdAt: string;
}

export interface LocalAccountSummary {
  id: string;
  usernameKey: string;
  displayName: string;
  lastLoginAt: string;
}

interface AccountVaultSnapshot {
  collection: CollectionState;
  history: SavedReading[];
  profileName: string;
  profileAvatar?: string | null;
  localGains: LocalCardGain[];
  savedAt: string;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBytes(hex: string): Uint8Array {
  if (hex.length % 2 !== 0) return new Uint8Array();
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function derivePasswordHashHex(
  password: string,
  saltHex: string
): Promise<string> {
  if (
    typeof window === "undefined" ||
    !window.crypto ||
    !window.crypto.subtle
  ) {
    throw new Error(
      "Local password encryption is unavailable in this browser context. Use HTTPS or localhost."
    );
  }
  const encoder = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    { name: "PBKDF2" },
    false,
    ["deriveBits"]
  );
  const saltBytes = hexToBytes(saltHex);
  const saltBuffer = saltBytes.buffer.slice(
    saltBytes.byteOffset,
    saltBytes.byteOffset + saltBytes.byteLength
  ) as ArrayBuffer;
  const bits = await window.crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBuffer,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );
  return bytesToHex(new Uint8Array(bits));
}

function createRandomSaltHex(): string {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

function createAccountId(): string {
  if (typeof window !== "undefined" && window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }
  const bytes = new Uint8Array(12);
  window.crypto.getRandomValues(bytes);
  return `local_${bytesToHex(bytes)}`;
}

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, " ");
}

function validateUsername(raw: string): { key: string; display: string } {
  const display = raw.trim().replace(/\s+/g, " ");
  if (display.length < 2 || display.length > 32) {
    throw new Error("Username must be between 2 and 32 characters.");
  }
  if (!/^[a-zA-Z0-9 _.-]+$/.test(display)) {
    throw new Error(
      "Username can only use letters, numbers, spaces, dots, underscores, or hyphens."
    );
  }
  return { key: normalizeUsername(display), display };
}

function validatePassword(password: string): void {
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }
  if (password.length > 128) {
    throw new Error("Password must be 128 characters or fewer.");
  }
}

function readAccounts(): LocalAccountRecord[] {
  const raw = readStorage<LocalAccountRecord[]>(ACCOUNTS_KEY, []);
  return Array.isArray(raw) ? raw : [];
}

function writeAccounts(accounts: LocalAccountRecord[]): void {
  writeStorage(ACCOUNTS_KEY, accounts);
}

function toSessionUser(record: LocalAccountRecord): LocalSessionUser {
  return {
    id: record.id,
    usernameKey: record.usernameKey,
    displayName: record.displayName,
    createdAt: record.createdAt,
  };
}

export function listLocalAccounts(): LocalAccountSummary[] {
  return readAccounts()
    .map((acc) => ({
      id: acc.id,
      usernameKey: acc.usernameKey,
      displayName: acc.displayName,
      lastLoginAt: acc.lastLoginAt,
    }))
    .sort((a, b) => (a.lastLoginAt < b.lastLoginAt ? 1 : -1));
}

export function readLocalCardGains(): LocalCardGain[] {
  const items = readStorage<LocalCardGain[]>(LOCAL_GAINS_KEY, []);
  return Array.isArray(items) ? items : [];
}

export function appendLocalCardGain(entry: {
  deckId: DeckId;
  cardKey: string;
  cardName: string;
  rare: boolean;
  source: LocalGainSource;
}): void {
  const existing = readLocalCardGains();
  const nextItem: LocalCardGain = {
    id: `${entry.deckId}:${entry.cardKey}:${Date.now()}:${Math.random()
      .toString(36)
      .slice(2, 7)}`,
    deckId: entry.deckId,
    cardKey: entry.cardKey,
    cardName: entry.cardName,
    rare: entry.rare,
    source: entry.source,
    gainedAt: new Date().toISOString(),
  };
  writeStorage(LOCAL_GAINS_KEY, [nextItem, ...existing].slice(0, MAX_LOCAL_GAINS));
}

function captureCurrentDeviceVault(
  fallbackCollection: CollectionState,
  displayName: string
): AccountVaultSnapshot {
  const collection = readStorage<CollectionState>(
    "collection",
    fallbackCollection
  );
  const history = readStorage<SavedReading[]>("history", []);
  const profile = readStorage<{ name?: string; avatar?: string | null }>(
    "profile",
    {}
  );
  const localGains = readLocalCardGains();
  return {
    collection,
    history,
    profileName: displayName || profile.name || "Guest Reader",
    profileAvatar: profile.avatar ?? null,
    localGains,
    savedAt: new Date().toISOString(),
  };
}

export function saveLocalAccountVault(
  accountId: string,
  fallbackCollection: CollectionState,
  displayName: string
): void {
  const snapshot = captureCurrentDeviceVault(fallbackCollection, displayName);
  writeStorage(`${VAULT_PREFIX}${accountId}`, snapshot);
}

function restoreLocalAccountVault(
  account: LocalAccountRecord,
  fallbackCollection: CollectionState
): void {
  const snapshot = readStorage<AccountVaultSnapshot | null>(
    `${VAULT_PREFIX}${account.id}`,
    null
  );
  if (!snapshot) return;
  writeStorage("collection", snapshot.collection || fallbackCollection);
  writeStorage("history", Array.isArray(snapshot.history) ? snapshot.history : []);
  writeStorage("profile", {
    name: snapshot.profileName || account.displayName,
    avatar: snapshot.profileAvatar ?? null,
  });
  writeStorage(
    LOCAL_GAINS_KEY,
    Array.isArray(snapshot.localGains) ? snapshot.localGains : []
  );
}

export async function createLocalAccount(params: {
  username: string;
  password: string;
  importCurrentData: boolean;
  defaultCollection: CollectionState;
}): Promise<LocalSessionUser> {
  const { key, display } = validateUsername(params.username);
  validatePassword(params.password);

  const accounts = readAccounts();
  if (accounts.length >= MAX_ACCOUNTS) {
    throw new Error(
      `This device already stores ${MAX_ACCOUNTS} local accounts. Remove an unused one first.`
    );
  }
  if (accounts.some((acc) => acc.usernameKey === key)) {
    throw new Error("A local account with that username already exists on this device.");
  }

  const saltHex = createRandomSaltHex();
  const hashHex = await derivePasswordHashHex(params.password, saltHex);
  const now = new Date().toISOString();

  const record: LocalAccountRecord = {
    id: createAccountId(),
    usernameKey: key,
    displayName: display,
    saltHex,
    hashHex,
    createdAt: now,
    lastLoginAt: now,
  };

  if (params.importCurrentData) {
    const existingSnapshot = captureCurrentDeviceVault(
      params.defaultCollection,
      display
    );
    writeStorage(`${VAULT_PREFIX}${record.id}`, existingSnapshot);
    writeStorage("profile", {
      name: display,
      avatar: existingSnapshot.profileAvatar ?? null,
    });
  } else {
    const emptySnapshot: AccountVaultSnapshot = {
      collection: {
        ...params.defaultCollection,
        openedDays: [dateKey(new Date())],
      },
      history: [],
      profileName: display,
      profileAvatar: null,
      localGains: [],
      savedAt: now,
    };
    writeStorage(`${VAULT_PREFIX}${record.id}`, emptySnapshot);
    restoreLocalAccountVault(record, params.defaultCollection);
  }

  writeAccounts([...accounts, record]);
  return toSessionUser(record);
}

export async function signInLocalAccount(params: {
  username: string;
  password: string;
  activeAccountId: string | null;
  activeDisplayName: string;
  defaultCollection: CollectionState;
}): Promise<LocalSessionUser> {
  const { key } = validateUsername(params.username);
  if (!params.password) {
    throw new Error("Please enter your password.");
  }

  const accounts = readAccounts();
  const match = accounts.find((acc) => acc.usernameKey === key);
  if (!match) {
    throw new Error("Invalid username or password.");
  }

  const candidateHash = await derivePasswordHashHex(
    params.password,
    match.saltHex
  );
  if (!timingSafeEqualHex(candidateHash, match.hashHex)) {
    throw new Error("Invalid username or password.");
  }

  if (params.activeAccountId && params.activeAccountId !== match.id) {
    saveLocalAccountVault(
      params.activeAccountId,
      params.defaultCollection,
      params.activeDisplayName
    );
  }

  restoreLocalAccountVault(match, params.defaultCollection);
  const restoredProfile = readStorage<{ name?: string; avatar?: string | null }>(
    "profile",
    {}
  );
  writeStorage("profile", {
    name: match.displayName,
    avatar: restoredProfile.avatar ?? null,
  });

  const now = new Date().toISOString();
  const updated = accounts.map((acc) =>
    acc.id === match.id ? { ...acc, lastLoginAt: now } : acc
  );
  writeAccounts(updated);

  return toSessionUser({ ...match, lastLoginAt: now });
}

export function deleteLocalAccount(accountId: string): void {
  const accounts = readAccounts();
  writeAccounts(accounts.filter((acc) => acc.id !== accountId));
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(`arcana:${VAULT_PREFIX}${accountId}`);
  }
}

export function renameLocalAccount(accountId: string, newDisplayName: string): LocalSessionUser | null {
  const trimmed = newDisplayName.trim().replace(/\s+/g, " ").slice(0, 40);
  if (trimmed.length < 1) return null;
  const accounts = readAccounts();
  let updatedRecord: LocalAccountRecord | null = null;
  const next = accounts.map((acc) => {
    if (acc.id !== accountId) return acc;
    updatedRecord = { ...acc, displayName: trimmed };
    return updatedRecord;
  });
  if (!updatedRecord) return null;
  writeAccounts(next);
  return toSessionUser(updatedRecord);
}
