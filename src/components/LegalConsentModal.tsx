import { useEffect, useState } from "react";
import { Bell, HardDrive, ShieldCheck } from "lucide-react";
import {
  GOOGLE_APPLE_INDEPENDENCE_NOTICE,
  LEGAL_EFFECTIVE_DATE,
  LEGAL_VERSION,
  PRIVACY_REGIONS,
  type PrivacyRegionId,
} from "../data/legal";
import {
  getNotificationPermissionState,
  getPersistentStorageState,
  readLegalConsent,
  requestNotificationPermission,
  requestPersistentStorage,
  saveLegalConsent,
  type OsNotificationState,
  type PersistentStorageState,
} from "../lib/permissions";

interface LegalConsentModalProps {
  ready: boolean;
  suppressed?: boolean;
  forceOpen?: boolean;
  onCloseForced?: () => void;
  navigate: (to: string) => void;
}

function notifLabel(state: OsNotificationState): string {
  if (state === "granted") return "Allowed";
  if (state === "denied") return "Blocked in device settings";
  if (state === "unsupported") return "Unavailable on this device";
  return "Not requested";
}

function storageLabel(state: PersistentStorageState): string {
  if (state === "granted") return "Protected on device";
  if (state === "unsupported") return "Browser-managed";
  return "Standard (best-effort)";
}

export function LegalConsentModal({
  ready,
  suppressed = false,
  forceOpen = false,
  onCloseForced,
  navigate,
}: LegalConsentModalProps) {
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<PrivacyRegionId>("global");
  const [notifState, setNotifState] = useState<OsNotificationState>("default");
  const [persistState, setPersistState] =
    useState<PersistentStorageState>("not-granted");
  const [busyNotif, setBusyNotif] = useState(false);
  const [busyPersist, setBusyPersist] = useState(false);
  const [acknowledged, setAcknowledged] = useState(true);

  useEffect(() => {
    if (!ready) return;
    const existing = readLegalConsent();
    if (existing) {
      setRegion(existing.region);
    }
    if (forceOpen || (!existing && !suppressed)) {
      setNotifState(getNotificationPermissionState());
      void getPersistentStorageState().then(setPersistState);
      setOpen(true);
    }
  }, [forceOpen, ready, suppressed]);

  if (!open) return null;

  const activeRegion =
    PRIVACY_REGIONS.find((r) => r.id === region) || PRIVACY_REGIONS[0];

  async function handleRequestNotifications() {
    setBusyNotif(true);
    try {
      const next = await requestNotificationPermission();
      setNotifState(next);
    } finally {
      setBusyNotif(false);
    }
  }

  async function handleRequestPersistentStorage() {
    setBusyPersist(true);
    try {
      const next = await requestPersistentStorage();
      setPersistState(next);
    } finally {
      setBusyPersist(false);
    }
  }

  function handleAccept() {
    if (!acknowledged) return;
    saveLegalConsent(region);
    setOpen(false);
    onCloseForced?.();
  }

  function handleOpenLegalCenter() {
    setOpen(false);
    onCloseForced?.();
    navigate("/legal");
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-consent-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <div className="panel animate-rise max-h-[90dvh] w-full max-w-xl overflow-y-auto border-primary/35 p-6 shadow-2xl sm:p-7">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ShieldCheck className="h-5 w-5" strokeWidth={1.7} />
            </span>
            <div className="space-y-1">
              <p className="eyebrow">Privacy, OS permissions &amp; terms</p>
              <h2
                id="legal-consent-title"
                className="font-display text-2xl leading-tight text-foreground"
              >
                Before you draw
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Tarot Scars keeps your profile, readings, and cards strictly on this device. No cloud database records or tracking identifiers are collected by the app creator.
              </p>
            </div>
          </div>

          <div className="space-y-2 border-t border-white/[0.08] pt-4">
            <label
              htmlFor="consent-region"
              className="block text-xs font-medium text-foreground"
            >
              Local privacy region
            </label>
            <select
              id="consent-region"
              value={region}
              onChange={(e) => setRegion(e.target.value as PrivacyRegionId)}
              className="w-full rounded-xl border border-white/10 bg-[#141028] px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary/50"
            >
              {PRIVACY_REGIONS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label} — {item.law}
                </option>
              ))}
            </select>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {activeRegion.summary} {activeRegion.ageNote}
            </p>
          </div>

          <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
            <p className="text-xs font-medium text-foreground">
              Optional device / OS permissions
            </p>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Camera, microphone, location, contacts, photos, SMS, and Bluetooth are never requested. You may optionally trigger OS prompts below.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
              <div className="flex items-start gap-2.5">
                <Bell className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.7} />
                <div>
                  <p className="text-xs font-medium text-foreground">Notifications</p>
                  <p className="text-[11px] text-muted-foreground">
                    Status: {notifLabel(notifState)}
                  </p>
                </div>
              </div>
              {notifState === "default" ? (
                <button
                  type="button"
                  disabled={busyNotif}
                  onClick={() => void handleRequestNotifications()}
                  className="whitespace-nowrap rounded-full border border-primary/40 px-3.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-50"
                >
                  {busyNotif ? "Requesting..." : "Allow prompt"}
                </button>
              ) : (
                <span className="text-[11px] text-muted-foreground">Optional</span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
              <div className="flex items-start gap-2.5">
                <HardDrive
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  strokeWidth={1.7}
                />
                <div>
                  <p className="text-xs font-medium text-foreground">
                    Persistent local storage
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Status: {storageLabel(persistState)}
                  </p>
                </div>
              </div>
              {persistState === "not-granted" ? (
                <button
                  type="button"
                  disabled={busyPersist}
                  onClick={() => void handleRequestPersistentStorage()}
                  className="whitespace-nowrap rounded-full border border-primary/40 px-3.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-50"
                >
                  {busyPersist ? "Requesting..." : "Protect data"}
                </button>
              ) : (
                <span className="text-[11px] text-muted-foreground">Local only</span>
              )}
            </div>
          </div>

          <p className="border-t border-white/[0.08] pt-3 text-[11px] leading-relaxed text-muted-foreground">
            {GOOGLE_APPLE_INDEPENDENCE_NOTICE}
          </p>

          <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-relaxed text-foreground">
            <input
              type="checkbox"
              checked={acknowledged}
              onChange={(e) => setAcknowledged(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#c99b52]"
            />
            <span>
              I understand this app is for entertainment and reflection only, keeps data locally on my device, and I agree to the Terms / EULA (v{LEGAL_VERSION}, effective {LEGAL_EFFECTIVE_DATE}).
            </span>
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={handleOpenLegalCenter}
              className="text-xs text-primary underline-offset-4 hover:underline"
            >
              Read full Terms, EULA, MIT &amp; Store forms
            </button>
            <button
              type="button"
              disabled={!acknowledged}
              onClick={handleAccept}
              className="whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-45"
            >
              Accept &amp; continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
