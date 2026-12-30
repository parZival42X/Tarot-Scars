import { LEGAL_VERSION, type PrivacyRegionId } from "../data/legal";
import { readStorage, writeStorage } from "./storage";

export const LEGAL_CONSENT_KEY = "legalConsent";

export interface LegalConsentState {
  version: string;
  acceptedAt: string;
  region: PrivacyRegionId;
}

export type OsNotificationState =
  | "granted"
  | "denied"
  | "default"
  | "unsupported";

export type PersistentStorageState = "granted" | "not-granted" | "unsupported";

export function readLegalConsent(): LegalConsentState | null {
  const saved = readStorage<LegalConsentState | null>(LEGAL_CONSENT_KEY, null);
  if (
    !saved ||
    typeof saved !== "object" ||
    saved.version !== LEGAL_VERSION ||
    typeof saved.acceptedAt !== "string"
  ) {
    return null;
  }
  return saved;
}

export function saveLegalConsent(region: PrivacyRegionId): LegalConsentState {
  const record: LegalConsentState = {
    version: LEGAL_VERSION,
    acceptedAt: new Date().toISOString(),
    region,
  };
  writeStorage(LEGAL_CONSENT_KEY, record);
  return record;
}

export function clearLegalConsent(): void {
  writeStorage<LegalConsentState | null>(LEGAL_CONSENT_KEY, null);
}

export function getNotificationPermissionState(): OsNotificationState {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  return window.Notification.permission;
}

export async function requestNotificationPermission(): Promise<OsNotificationState> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  try {
    return await window.Notification.requestPermission();
  } catch {
    return window.Notification.permission;
  }
}

export async function getPersistentStorageState(): Promise<PersistentStorageState> {
  if (
    typeof navigator === "undefined" ||
    !navigator.storage ||
    typeof navigator.storage.persisted !== "function"
  ) {
    return "unsupported";
  }
  try {
    const persisted = await navigator.storage.persisted();
    return persisted ? "granted" : "not-granted";
  } catch {
    return "unsupported";
  }
}

export const NOTIFICATION_ICON_ASSETS = {
  svg: "icons/notification-icon.svg",
  badge96: "icons/notification-badge-96.png",
  icon192: "icons/notification-icon-192.png",
  androidMdpi: "icons/android/drawable-mdpi/ic_stat_tarot_scars.png",
  androidHdpi: "icons/android/drawable-hdpi/ic_stat_tarot_scars.png",
  androidXhdpi: "icons/android/drawable-xhdpi/ic_stat_tarot_scars.png",
  androidXxhdpi: "icons/android/drawable-xxhdpi/ic_stat_tarot_scars.png",
  androidXxxhdpi: "icons/android/drawable-xxxhdpi/ic_stat_tarot_scars.png",
} as const;

export function sendTestNotification(): boolean {
  if (
    typeof window === "undefined" ||
    !("Notification" in window) ||
    window.Notification.permission !== "granted"
  ) {
    return false;
  }
  const base = import.meta.env.BASE_URL || "./";
  try {
    new window.Notification("Tarot Scars", {
      body: "Your daily card is ready to draw.",
      icon: `${base}${NOTIFICATION_ICON_ASSETS.icon192}`,
      badge: `${base}${NOTIFICATION_ICON_ASSETS.badge96}`,
      tag: "tarot-scars-preview",
    });
    return true;
  } catch {
    return false;
  }
}

export async function requestPersistentStorage(): Promise<PersistentStorageState> {
  if (
    typeof navigator === "undefined" ||
    !navigator.storage ||
    typeof navigator.storage.persist !== "function"
  ) {
    return "unsupported";
  }
  try {
    const granted = await navigator.storage.persist();
    return granted ? "granted" : "not-granted";
  } catch {
    return "unsupported";
  }
}
