import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bell,
  Check,
  Copy,
  Download,
  HardDrive,
  Shield,
} from "lucide-react";
import {
  ACCESSIBILITY_STATEMENT,
  ADDITIONAL_OSS_LICENSES,
  AI_CONTENT_DISCLOSURE,
  APPLE_APP_PRIVACY,
  ARTWORK_AND_CONTENT_CREDITS,
  COMMUNITY_LOCAL_ONLY_NOTICE,
  CONTACT_AND_TAKEDOWN_NOTE,
  COOKIE_AND_STORAGE_SUMMARY,
  COPYRIGHT_HEADER,
  CRISIS_SUPPORT_NOTICE,
  EULA_SECTIONS,
  GOOGLE_APPLE_INDEPENDENCE_NOTICE,
  GOOGLE_PLAY_DATA_SAFETY,
  LEGAL_EFFECTIVE_DATE,
  LEGAL_VERSION,
  LOTM_DISCLAIMER,
  MIT_LICENSE_TEXT,
  OPEN_SOURCE_NOTICES,
  PRIVACY_REGIONS,
  PROPRIETARY_NOTICE,
  THIRD_PARTY_INTRO,
  UNUSED_OS_PERMISSIONS,
  type PrivacyRegionId,
} from "../data/legal";
import {
  clearLegalConsent,
  getNotificationPermissionState,
  getPersistentStorageState,
  NOTIFICATION_ICON_ASSETS,
  readLegalConsent,
  requestNotificationPermission,
  requestPersistentStorage,
  saveLegalConsent,
  sendTestNotification,
  type OsNotificationState,
  type PersistentStorageState,
} from "../lib/permissions";

interface LegalPageProps {
  initialTab?: string | null;
  navigate: (to: string) => void;
  onReopenConsent?: () => void;
}

type LegalTab = "permissions" | "store" | "eula" | "mit";

function normalizeTab(raw: string | null | undefined): LegalTab {
  if (raw === "store" || raw === "eula" || raw === "mit" || raw === "permissions") {
    return raw;
  }
  return "permissions";
}

function notifText(state: OsNotificationState): string {
  if (state === "granted") return "Allowed by OS/browser";
  if (state === "denied") return "Blocked in device/browser settings";
  if (state === "unsupported") return "Unsupported in this browser/webview";
  return "Not requested yet";
}

function storageText(state: PersistentStorageState): string {
  if (state === "granted") return "Persistent storage granted";
  if (state === "unsupported") return "Managed automatically by browser/OS";
  return "Standard best-effort local storage";
}

export function LegalPage({
  initialTab,
  navigate,
  onReopenConsent,
}: LegalPageProps) {
  const [tab, setTab] = useState<LegalTab>(() => normalizeTab(initialTab));
  const [region, setRegion] = useState<PrivacyRegionId>(
    () => readLegalConsent()?.region || "global"
  );
  const [consentInfo, setConsentInfo] = useState(() => readLegalConsent());
  const [notifState, setNotifState] = useState<OsNotificationState>("default");
  const [persistState, setPersistState] =
    useState<PersistentStorageState>("not-granted");
  const [busyNotif, setBusyNotif] = useState(false);
  const [busyPersist, setBusyPersist] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [testSent, setTestSent] = useState(false);
  const base = import.meta.env.BASE_URL || "./";

  useEffect(() => {
    setTab(normalizeTab(initialTab));
  }, [initialTab]);

  useEffect(() => {
    setNotifState(getNotificationPermissionState());
    void getPersistentStorageState().then(setPersistState);
  }, []);

  const activeRegion =
    PRIVACY_REGIONS.find((r) => r.id === region) || PRIVACY_REGIONS[0];

  function handleRegionChange(next: PrivacyRegionId) {
    setRegion(next);
    if (consentInfo) {
      const updated = saveLegalConsent(next);
      setConsentInfo(updated);
    }
  }

  async function handleRequestNotifications() {
    setBusyNotif(true);
    try {
      setNotifState(await requestNotificationPermission());
    } finally {
      setBusyNotif(false);
    }
  }

  async function handleRequestPersistentStorage() {
    setBusyPersist(true);
    try {
      setPersistState(await requestPersistentStorage());
    } finally {
      setBusyPersist(false);
    }
  }

  function buildStoreSummaryObject() {
    return {
      appName: "Tarot Scars",
      appId: "com.tarotscars.app",
      legalVersion: LEGAL_VERSION,
      generatedAt: new Date().toISOString(),
      platformIndependence: GOOGLE_APPLE_INDEPENDENCE_NOTICE,
      googlePlayDataSafety: GOOGLE_PLAY_DATA_SAFETY,
      appleAppPrivacy: APPLE_APP_PRIVACY,
      osPermissionsUnused: UNUSED_OS_PERMISSIONS.map((p) => p.name),
    };
  }

  async function handleCopyStoreSummary() {
    const text = [
      `Tarot Scars — Store Privacy Forms (v${LEGAL_VERSION})`,
      "",
      "GOOGLE PLAY DATA SAFETY",
      ...GOOGLE_PLAY_DATA_SAFETY.map((r) => `- ${r.field}: ${r.value} (${r.detail})`),
      "",
      "APPLE APP PRIVACY",
      ...APPLE_APP_PRIVACY.map((r) => `- ${r.field}: ${r.value} (${r.detail})`),
      "",
      `INDEPENDENCE NOTICE: ${GOOGLE_APPLE_INDEPENDENCE_NOTICE}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey("store");
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard failures in restricted webviews.
    }
  }

  function handleDownloadStoreJson() {
    const blob = new Blob([JSON.stringify(buildStoreSummaryObject(), null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tarot-scars-store-privacy.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function handleReopenConsent() {
    clearLegalConsent();
    setConsentInfo(null);
    onReopenConsent?.();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <header className="space-y-3 animate-rise">
        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
          Back to profile
        </button>
        <div className="space-y-1.5">
          <p className="eyebrow">
            Compliance &amp; transparency · v{LEGAL_VERSION} · Effective {LEGAL_EFFECTIVE_DATE}
          </p>
          <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
            Legal, Privacy &amp; Permissions
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Review real device permission controls, local privacy laws, ready-to-paste Google Play &amp; Apple App Privacy disclosures, Terms / EULA, platform independence notices, and MIT / open-source attributions.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs">
            <a
              href={`${base}privacy.html`}
              className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              Standalone Privacy Policy (HTML)
            </a>
            <a
              href={`${base}terms.html`}
              className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              Standalone Terms / EULA (HTML)
            </a>
          </div>
        </div>
      </header>

      <div
        role="tablist"
        aria-label="Legal and privacy sections"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
      >
        {(
          [
            { id: "permissions", label: "Permissions & Laws" },
            { id: "store", label: "Store Privacy Forms" },
            { id: "eula", label: "Terms / EULA" },
            { id: "mit", label: "MIT & OSS Notices" },
          ] as Array<{ id: LegalTab; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              tab === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "permissions" ? (
        <div className="space-y-6">
          <section className="panel space-y-5 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="eyebrow">OS permission prompts</p>
                <h2 className="font-display text-2xl text-foreground">
                  Device permissions used by this app
                </h2>
                <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">
                  Tarot Scars runs locally with minimal device privileges. Only optional Notifications and Persistent Storage can trigger a browser or OS prompt.
                </p>
              </div>
              {onReopenConsent ? (
                <button
                  type="button"
                  onClick={handleReopenConsent}
                  className="whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
                >
                  Re-open consent prompt
                </button>
              ) : null}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <div className="flex items-start gap-3">
                  <Bell className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.6} />
                  <div className="space-y-1">
                    <h3 className="font-display text-lg text-foreground">Notifications</h3>
                    <p className="text-xs text-muted-foreground">
                      Optional OS reminder permission. Current state:{" "}
                      <span className="text-foreground">{notifText(notifState)}</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busyNotif || notifState === "granted" || notifState === "unsupported"}
                    onClick={() => void handleRequestNotifications()}
                    className="w-fit whitespace-nowrap rounded-full border border-primary/40 px-4 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-45"
                  >
                    {busyNotif
                      ? "Requesting..."
                      : notifState === "granted"
                      ? "Permission granted"
                      : notifState === "denied"
                      ? "Manage in OS settings"
                      : "Request OS prompt"}
                  </button>
                  {notifState === "granted" ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (sendTestNotification()) {
                          setTestSent(true);
                          window.setTimeout(() => setTestSent(false), 2400);
                        }
                      }}
                      className="w-fit whitespace-nowrap rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
                    >
                      {testSent ? "Notification sent" : "Test notification"}
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                <div className="flex items-start gap-3">
                  <HardDrive
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                    strokeWidth={1.6}
                  />
                  <div className="space-y-1">
                    <h3 className="font-display text-lg text-foreground">
                      Persistent local storage
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Helps prevent the OS from evicting your offline cards &amp; journal. Current state:{" "}
                      <span className="text-foreground">{storageText(persistState)}</span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={
                    busyPersist ||
                    persistState === "granted" ||
                    persistState === "unsupported"
                  }
                  onClick={() => void handleRequestPersistentStorage()}
                  className="w-fit whitespace-nowrap rounded-full border border-primary/40 px-4 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-45"
                >
                  {busyPersist
                    ? "Requesting..."
                    : persistState === "granted"
                    ? "Storage protected"
                    : "Request persistent storage"}
                </button>
              </div>
            </div>

            <div className="space-y-3 border-t border-white/[0.08] pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-foreground">
                    Notification bar icon preview
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Monochrome white-on-transparent status-bar silhouette bundled for web notifications and Android densities (24–96 px).
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`${base}${NOTIFICATION_ICON_ASSETS.svg}`}
                    download="ic_stat_tarot_scars.svg"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
                    SVG
                  </a>
                  <a
                    href={`${base}${NOTIFICATION_ICON_ASSETS.badge96}`}
                    download="ic_stat_tarot_scars.png"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-primary/40 px-3.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
                    PNG (96px)
                  </a>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-[0.85fr_1.15fr]">
                <div className="flex flex-col justify-center gap-2 rounded-2xl border border-white/[0.08] bg-[#0b0916] px-4 py-3.5">
                  <div className="flex items-center justify-between text-[11px] text-foreground/90">
                    <div className="flex items-center gap-2">
                      <span className="font-medium tabular-nums">9:41</span>
                      <img
                        src={`${base}${NOTIFICATION_ICON_ASSETS.androidMdpi}`}
                        alt="Tarot Scars status bar icon"
                        width={16}
                        height={16}
                        className="h-4 w-4 object-contain"
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground">Status bar (16–24px)</span>
                  </div>
                  <div className="flex items-center gap-3 border-t border-white/[0.07] pt-2.5">
                    <img
                      src={`${base}${NOTIFICATION_ICON_ASSETS.androidXhdpi}`}
                      alt="Tarot Scars 48px monochrome badge"
                      width={32}
                      height={32}
                      className="h-8 w-8 object-contain"
                    />
                    <img
                      src={`${base}${NOTIFICATION_ICON_ASSETS.badge96}`}
                      alt="Tarot Scars 96px monochrome badge"
                      width={44}
                      height={44}
                      className="h-11 w-11 object-contain"
                    />
                    <span className="text-[11px] leading-snug text-muted-foreground">
                      White-on-transparent silhouette stays crisp across Android &amp; web bars.
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#161229] p-4">
                  <img
                    src={`${base}${NOTIFICATION_ICON_ASSETS.icon192}`}
                    alt="Tarot Scars notification icon"
                    width={44}
                    height={44}
                    className="h-11 w-11 shrink-0 rounded-xl border border-primary/25 object-cover"
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <img
                        src={`${base}${NOTIFICATION_ICON_ASSETS.androidMdpi}`}
                        alt=""
                        width={14}
                        height={14}
                        className="h-3.5 w-3.5 object-contain opacity-90"
                      />
                      <span>Tarot Scars · now</span>
                    </div>
                    <p className="truncate text-xs font-medium text-foreground">
                      Your daily card is ready to draw
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      Open Tarot Scars to reveal today&apos;s Major Arcana reflection.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 border-t border-white/[0.08] pt-4">
              <p className="text-xs font-medium text-foreground">
                Sensitive OS permissions NOT requested
              </p>
              <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-black/15">
                {UNUSED_OS_PERMISSIONS.map((perm) => (
                  <div
                    key={perm.name}
                    className="flex flex-col justify-between gap-1 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <span className="text-xs font-medium text-foreground">{perm.name}</span>
                    <span className="text-[11px] text-muted-foreground">
                      {perm.status} — {perm.reason}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="panel space-y-4 p-6">
            <div className="space-y-1">
              <p className="eyebrow">Local laws &amp; regional rights</p>
              <h2 className="font-display text-2xl text-foreground">
                Regional privacy disclosures
              </h2>
              <p className="text-xs text-muted-foreground">
                Select a jurisdiction to review how Tarot Scars aligns with local privacy laws.
                {consentInfo
                  ? ` Accepted v${consentInfo.version} on ${new Date(
                      consentInfo.acceptedAt
                    ).toLocaleDateString()}.`
                  : ""}
              </p>
            </div>

            <div className="max-w-md space-y-1.5">
              <label htmlFor="legal-region" className="block text-xs text-muted-foreground">
                Region / framework
              </label>
              <select
                id="legal-region"
                value={region}
                onChange={(e) => handleRegionChange(e.target.value as PrivacyRegionId)}
                className="w-full rounded-xl border border-white/10 bg-[#141028] px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary/50"
              >
                {PRIVACY_REGIONS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label} — {item.law}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
              <div className="space-y-1">
                <p className="text-sm font-medium text-primary">{activeRegion.law}</p>
                <p className="text-xs leading-relaxed text-foreground">
                  {activeRegion.summary}
                </p>
                <p className="text-xs text-muted-foreground">{activeRegion.ageNote}</p>
              </div>
              <ul className="space-y-1.5 border-t border-white/[0.08] pt-3 text-xs leading-relaxed text-muted-foreground">
                {activeRegion.rights.map((right) => (
                  <li key={right}>· {right}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-white/[0.08] pt-4">
              <h3 className="font-display text-xl text-foreground">
                Cookies &amp; device storage disclosure
              </h3>
              <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-black/15">
                {COOKIE_AND_STORAGE_SUMMARY.map((item) => (
                  <div
                    key={item.key}
                    className="grid gap-1 px-4 py-3 sm:grid-cols-[210px_1fr] sm:gap-4"
                  >
                    <div>
                      <p className="text-xs font-medium text-foreground">{item.key}</p>
                      <p className="text-[11px] text-primary">{item.duration}</p>
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {item.purpose}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 border-t border-white/[0.08] pt-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <h3 className="text-xs font-medium text-foreground">
                  AI-generated content disclosure
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {AI_CONTENT_DISCLOSURE}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-medium text-foreground">
                  Community board local-only notice
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {COMMUNITY_LOCAL_ONLY_NOTICE}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-medium text-foreground">
                  Well-being &amp; crisis support
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {CRISIS_SUPPORT_NOTICE}
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-xs font-medium text-foreground">
                  Accessibility statement
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {ACCESSIBILITY_STATEMENT}
                </p>
              </div>
            </div>
          </section>
        </div>
      ) : null}

      {tab === "store" ? (
        <div className="space-y-6">
          <section className="panel space-y-4 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="eyebrow">Ready-to-use declarations</p>
                <h2 className="font-display text-2xl text-foreground">
                  Store privacy forms
                </h2>
                <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">
                  Accurate summaries matching Tarot Scars&apos; local-only architecture for Google Play Data Safety and Apple App Privacy review forms.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopyStoreSummary()}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
                >
                  {copiedKey === "store" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                      Copy text
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadStoreJson}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Download JSON
                </button>
              </div>
            </div>

            <div className="space-y-3 border-t border-white/[0.08] pt-4">
              <h3 className="font-display text-xl text-foreground">
                Google Play Data Safety Form
              </h3>
              <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-black/15">
                {GOOGLE_PLAY_DATA_SAFETY.map((row) => (
                  <div key={row.field} className="grid gap-1 px-4 py-3 sm:grid-cols-[220px_1fr] sm:gap-4">
                    <div>
                      <p className="text-xs font-medium text-foreground">{row.field}</p>
                      <p className="text-[11px] text-primary">{row.value}</p>
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {row.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-white/[0.08] pt-4">
              <h3 className="font-display text-xl text-foreground">
                Apple App Privacy (&ldquo;Nutrition Label&rdquo;)
              </h3>
              <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-black/15">
                {APPLE_APP_PRIVACY.map((row) => (
                  <div key={row.field} className="grid gap-1 px-4 py-3 sm:grid-cols-[220px_1fr] sm:gap-4">
                    <div>
                      <p className="text-xs font-medium text-foreground">{row.field}</p>
                      <p className="text-[11px] text-primary">{row.value}</p>
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {row.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      ) : null}

      {tab === "eula" ? (
        <div className="space-y-6">
          <section className="panel space-y-4 border-primary/30 p-6">
            <div className="flex items-start gap-3">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.7} />
              <div className="space-y-2">
                <p className="eyebrow">Platform independence notice</p>
                <h2 className="font-display text-2xl text-foreground">
                  Google &amp; Apple independence
                </h2>
                <p className="text-xs leading-relaxed text-foreground">
                  {GOOGLE_APPLE_INDEPENDENCE_NOTICE}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {LOTM_DISCLAIMER}
                </p>
              </div>
            </div>
          </section>

          <section className="panel space-y-5 p-6">
            <div className="space-y-1">
              <p className="eyebrow">Terms of Use / EULA · v{LEGAL_VERSION}</p>
              <h2 className="font-display text-2xl text-foreground">
                End-User License Agreement
              </h2>
              <p className="text-xs font-medium text-foreground">{COPYRIGHT_HEADER}</p>
            </div>

            <div className="space-y-4 border-t border-white/[0.08] pt-4">
              {PROPRIETARY_NOTICE.map((line) => (
                <p key={line} className="text-xs leading-relaxed text-muted-foreground">
                  {line}
                </p>
              ))}
            </div>

            <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {EULA_SECTIONS.map((section) => (
                <article key={section.title} className="space-y-1.5 py-4">
                  <h3 className="font-display text-lg text-foreground">
                    {section.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {section.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="space-y-3 border-t border-white/[0.08] pt-4">
              <h3 className="font-display text-xl text-foreground">
                Privacy &amp; takedown inquiries
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {CONTACT_AND_TAKEDOWN_NOTE}
              </p>
            </div>
          </section>
        </div>
      ) : null}

      {tab === "mit" ? (
        <div className="space-y-6">
          <section className="panel space-y-4 p-6">
            <div className="space-y-1">
              <p className="eyebrow">Open-source attribution</p>
              <h2 className="font-display text-2xl text-foreground">
                MIT License &amp; third-party notices
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {THIRD_PARTY_INTRO}
              </p>
            </div>

            <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-black/25 p-4 font-sans text-[11px] leading-relaxed text-muted-foreground">
              {MIT_LICENSE_TEXT}
            </pre>

            <div className="space-y-2 border-t border-white/[0.08] pt-4">
              <h3 className="font-display text-xl text-foreground">
                Artwork &amp; public-domain credits
              </h3>
              <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-black/15">
                {ARTWORK_AND_CONTENT_CREDITS.map((credit) => (
                  <div
                    key={credit.collection}
                    className="grid gap-1 px-4 py-2.5 sm:grid-cols-[240px_1fr] sm:items-center sm:gap-4"
                  >
                    <span className="text-xs font-medium text-foreground">
                      {credit.collection}
                    </span>
                    <span className="text-[11px] leading-relaxed text-muted-foreground">
                      {credit.attribution}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-white/[0.08] pt-4">
              <h3 className="font-display text-xl text-foreground">
                Installed open-source packages
              </h3>
              <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-black/15">
                {OPEN_SOURCE_NOTICES.map((pkg) => (
                  <div
                    key={pkg.name}
                    className="grid gap-1 px-4 py-2.5 sm:grid-cols-[200px_110px_1fr] sm:items-center sm:gap-4"
                  >
                    <span className="text-xs font-medium text-foreground">
                      {pkg.name}{" "}
                      <span className="text-muted-foreground">v{pkg.version}</span>
                    </span>
                    <span className="text-xs text-primary">{pkg.license}</span>
                    <span className="text-[11px] text-muted-foreground">{pkg.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 border-t border-white/[0.08] pt-4">
              <h3 className="font-display text-xl text-foreground">
                Additional third-party license texts
              </h3>
              {ADDITIONAL_OSS_LICENSES.map((lic) => (
                <div key={lic.name} className="space-y-2">
                  <p className="text-xs font-medium text-foreground">{lic.name}</p>
                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-black/25 p-4 font-sans text-[11px] leading-relaxed text-muted-foreground">
                    {lic.text}
                  </pre>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
