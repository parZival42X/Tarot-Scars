import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  Check,
  ChevronRight,
  Layers,
  Lock,
  LogIn,
  LogOut,
  RefreshCw,
  ScrollText,
  Trash2,
  UserPlus,
  X,
} from "lucide-react";
import { ProfileContactTab } from "../components/ProfileContactTab";
import { ProfileSettingsTab } from "../components/ProfileSettingsTab";
import { TarotCard } from "../components/TarotCard";
import { getCardsForDeck } from "../data/cards";
import { DECKS } from "../data/decks";
import { isSafeAvatarSrc } from "../lib/appearance";
import { useAuth } from "../lib/AuthContext";
import { useStreak } from "../lib/arcana";
import { getDeckProgress, useCollection } from "../lib/collection";
import { clearArcanaStorage, useLocalStorage } from "../lib/storage";
import type { DeckId, SavedReading, UserProfile } from "../types";

interface ProfilePageProps {
  initialTab?: string | null;
  navigate: (to: string) => void;
}

type ProfileTab = "overview" | "settings" | "contact";

function normalizeProfileTab(raw: string | null | undefined): ProfileTab {
  if (raw === "settings" || raw === "contact" || raw === "overview") {
    return raw;
  }
  return "overview";
}

const SOURCE_LABELS: Record<string, string> = {
  daily: "Daily gift",
  reading: "Reading reward",
  blasphemy: "Weekly unlock",
  sync: "Synced from device",
};

function formatGainDate(date: Date | string | null): string {
  if (!date) return "Just now";
  const parsed = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(parsed.getTime())) return "Saved";
  return parsed.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

type LocalAuthMode = "signin" | "register";

export function ProfilePage({ initialTab, navigate }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>(() =>
    normalizeProfileTab(initialTab)
  );

  useEffect(() => {
    setActiveTab(normalizeProfileTab(initialTab));
  }, [initialTab]);
  const {
    user,
    localUser,
    localAccounts,
    localCardGains,
    authReady,
    syncStatus,
    authError,
    cardGains,
    loadingGains,
    registerLocal,
    signInLocal,
    removeLocalAccount,
    updateLocalDisplayName,
    clearAuthError,
    logOut,
    refreshCloudData,
  } = useAuth();

  const [profile, setProfile] = useLocalStorage<UserProfile>("profile", {
    name: "Guest Reader",
  });
  const [nameInput, setNameInput] = useState(profile.name);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmDeleteAccount, setConfirmDeleteAccount] = useState(false);
  const [localMode, setLocalMode] = useState<LocalAuthMode>(() =>
    localAccounts.length > 0 ? "signin" : "register"
  );
  const [localUsername, setLocalUsername] = useState("");
  const [localPassword, setLocalPassword] = useState("");
  const [localPasswordConfirm, setLocalPasswordConfirm] = useState("");
  const [importCurrentData, setImportCurrentData] = useState(true);
  const [localBusy, setLocalBusy] = useState(false);
  const [localFormError, setLocalFormError] = useState<string | null>(null);
  const [localSuccessNotice, setLocalSuccessNotice] = useState<string | null>(null);
  const [showGoogleNotice, setShowGoogleNotice] = useState(false);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!showGoogleNotice) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowGoogleNotice(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showGoogleNotice]);

  const [history, , historyReady] = useLocalStorage<SavedReading[]>("history", []);
  const { current: streak } = useStreak();
  const { state: collection, today, ready: collectionReady } = useCollection();

  useEffect(() => {
    setNameInput(localUser?.displayName || profile.name || "Guest Reader");
  }, [localUser?.displayName, profile.name]);

  const deckLookup = useMemo(() => {
    const map: Record<DeckId, ReturnType<typeof getCardsForDeck>> = {
      rws: getCardsForDeck("rws"),
      marseille: getCardsForDeck("marseille"),
      thoth: getCardsForDeck("thoth"),
      blasphemy: getCardsForDeck("blasphemy"),
    };
    return map;
  }, []);

  const derivedLocalGains = useMemo(() => {
    if (localCardGains.length > 0) {
      return localCardGains.slice(0, 12).map((g) => ({
        id: g.id,
        deckId: g.deckId,
        cardKey: g.cardKey,
        cardName: g.cardName,
        rare: g.rare,
        subtitle: `${DECKS.find((d) => d.id === g.deckId)?.short || g.deckId} · ${
          SOURCE_LABELS[g.source] || g.source
        }${g.rare ? " · Rare" : ""}`,
        date: g.gainedAt,
      }));
    }

    const items: Array<{
      id: string;
      deckId: DeckId;
      cardKey: string;
      cardName: string;
      rare: boolean;
      subtitle: string;
      date: string;
    }> = [];
    for (const deck of DECKS) {
      const ownedMap = collection.cards[deck.id] || {};
      for (const [cardKey, rec] of Object.entries(ownedMap)) {
        const card = deckLookup[deck.id].find((c) => c.key === cardKey);
        items.push({
          id: `${deck.id}:${cardKey}`,
          deckId: deck.id,
          cardKey,
          cardName: card?.name || cardKey,
          rare: Boolean(rec.rare),
          subtitle: `${deck.short} · ×${rec.count || 1}${rec.rare ? " · Rare" : ""}`,
          date: rec.date,
        });
      }
    }
    return items.sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 12);
  }, [collection.cards, deckLookup, localCardGains]);

  const uniqueCardsMet = new Set(
    history.flatMap((reading) => reading.cards.map((card) => card.name))
  ).size;

  const progressList = DECKS.map((deck) => getDeckProgress(collection, deck.id));
  const totalOwned = progressList.reduce((sum, p) => sum + p.owned, 0);
  const totalCards = progressList.reduce((sum, p) => sum + p.total, 0);
  const displayName =
    user?.displayName || localUser?.displayName || profile.name || "Guest Reader";
  const initial = displayName.trim().charAt(0).toUpperCase();

  function handleSaveName(event: FormEvent) {
    event.preventDefault();
    const cleaned = nameInput.trim() || "Guest Reader";
    setProfile((prev) => ({ ...prev, name: cleaned }));
    if (localUser) {
      updateLocalDisplayName(cleaned);
    }
    setNameInput(cleaned);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  }

  function handleClearData() {
    clearArcanaStorage();
    setConfirmClear(false);
    navigate("/");
  }

  async function handleLocalSubmit(event: FormEvent) {
    event.preventDefault();
    setLocalFormError(null);
    setLocalSuccessNotice(null);
    clearAuthError();

    if (localMode === "register" && localPassword !== localPasswordConfirm) {
      setLocalFormError("Passwords do not match.");
      return;
    }

    setLocalBusy(true);
    try {
      const ok =
        localMode === "register"
          ? await registerLocal({
              username: localUsername,
              password: localPassword,
              importCurrentData,
            })
          : await signInLocal({
              username: localUsername,
              password: localPassword,
            });
      if (ok) {
        setLocalPassword("");
        setLocalPasswordConfirm("");
        setLocalUsername("");
        setLocalSuccessNotice(
          localMode === "register"
            ? "Local account created and unlocked on this device."
            : "Signed in to your local profile."
        );
        window.setTimeout(() => setLocalSuccessNotice(null), 2600);
      }
    } finally {
      setLocalBusy(false);
    }
  }

  function handlePickSavedAccount(name: string) {
    setLocalMode("signin");
    setLocalUsername(name);
    setLocalFormError(null);
    clearAuthError();
    passwordInputRef.current?.focus();
  }

  function handleDeleteActiveLocal() {
    if (!localUser) return;
    removeLocalAccount(localUser.id);
    setConfirmDeleteAccount(false);
  }

  const activeError = localFormError || authError;

  const heroAvatar =
    user?.photoURL ||
    (isSafeAvatarSrc(profile.avatar) ? profile.avatar : null);

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <section className="flex flex-wrap items-center justify-between gap-4 animate-rise">
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            title="Change profile image in Settings"
            onClick={() => setActiveTab("settings")}
            className="shrink-0 rounded-full transition-opacity hover:opacity-90"
          >
            {heroAvatar ? (
              <img
                src={heroAvatar}
                alt={displayName}
                referrerPolicy="no-referrer"
                className="h-16 w-16 shrink-0 rounded-full border border-primary/40 object-cover"
              />
            ) : (
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-primary/35 bg-primary/10 font-display text-2xl text-primary">
                {initial}
              </span>
            )}
          </button>
          <div className="min-w-0">
            <p className="eyebrow">Your profile</p>
            <h1 className="truncate font-display text-3xl leading-tight text-foreground">
              {displayName}
            </h1>
            <p className="truncate text-xs text-muted-foreground">
              {user
                ? `${user.email || "Signed in"} · ${
                    syncStatus === "syncing"
                      ? "Syncing card gains..."
                      : syncStatus === "error"
                      ? "Sync issue — local copy kept"
                      : "Synced to cloud"
                  }`
                : localUser
                ? `Local account · Saved on this device`
                : "Guest · Saved on this device only"}
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Profile sections"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
        >
          {(
            [
              { id: "overview", label: "Overview" },
              { id: "settings", label: "Settings" },
              { id: "contact", label: "Contact us" },
            ] as Array<{ id: ProfileTab; label: string }>
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeTab === item.id}
              onClick={() => setActiveTab(item.id)}
              className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                activeTab === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {activeTab === "settings" ? (
        <ProfileSettingsTab
          profile={profile}
          displayName={displayName}
          onUpdateProfile={setProfile}
        />
      ) : activeTab === "contact" ? (
        <ProfileContactTab navigate={navigate} />
      ) : (
        <>
      <section className="panel space-y-6 border-primary/25 p-6 sm:p-7">
        {user || localUser ? (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="eyebrow">
                {user ? "Cloud account" : "Local account"}
              </p>
              <h2 className="font-display text-xl text-foreground">
                {user
                  ? "Your card gains are backed up"
                  : `Signed in locally as ${localUser?.displayName}`}
              </h2>
              <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
                {user
                  ? "Every card you earn from daily gifts, readings, and weekly Blasphemy unlocks is saved to your Google account and merged across devices."
                  : "Your collection, journal, and previous card gains are saved privately in this device's local profile."}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {user ? (
                <button
                  type="button"
                  disabled={syncStatus === "syncing"}
                  onClick={() => void refreshCloudData()}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06] disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      syncStatus === "syncing" ? "animate-spin" : ""
                    }`}
                    strokeWidth={1.8}
                  />
                  Sync now
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowGoogleNotice(true)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-muted-foreground line-through decoration-white/60 opacity-80 transition-colors hover:bg-white/[0.05] hover:opacity-100"
                >
                  <LogIn className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Add Google backup
                </button>
              )}

              <button
                type="button"
                onClick={() => void logOut()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.8} />
                {user ? "Sign out" : "Lock / Sign out"}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="eyebrow">Offline profile</p>
                  <h2 className="font-display text-xl text-foreground">
                    Local account login
                  </h2>
                </div>
                <div
                  role="group"
                  aria-label="Local account action"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
                >
                  <button
                    type="button"
                    aria-pressed={localMode === "signin"}
                    onClick={() => {
                      setLocalMode("signin");
                      setLocalFormError(null);
                      clearAuthError();
                    }}
                    className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      localMode === "signin"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Sign in
                  </button>
                  <button
                    type="button"
                    aria-pressed={localMode === "register"}
                    onClick={() => {
                      setLocalMode("register");
                      setLocalFormError(null);
                      clearAuthError();
                    }}
                    className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      localMode === "register"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Create account
                  </button>
                </div>
              </div>

              {localMode === "signin" && localAccounts.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="text-xs text-muted-foreground">
                    Saved profiles on this device:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {localAccounts.map((account) => (
                      <button
                        key={account.id}
                        type="button"
                        onClick={() => handlePickSavedAccount(account.displayName)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 text-xs text-foreground transition-colors hover:border-primary/45 hover:bg-primary/10"
                      >
                        <Lock className="h-3 w-3 text-primary" strokeWidth={1.8} />
                        {account.displayName}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <form onSubmit={(e) => void handleLocalSubmit(e)} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="local-username"
                      className="block text-xs text-muted-foreground"
                    >
                      Username
                    </label>
                    <input
                      id="local-username"
                      type="text"
                      autoComplete="username"
                      required
                      maxLength={32}
                      value={localUsername}
                      onChange={(e) => setLocalUsername(e.target.value)}
                      placeholder="e.g. Seer"
                      className="w-full rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="local-password"
                      className="block text-xs text-muted-foreground"
                    >
                      Password
                    </label>
                    <input
                      ref={passwordInputRef}
                      id="local-password"
                      type="password"
                      autoComplete={
                        localMode === "register" ? "new-password" : "current-password"
                      }
                      required
                      minLength={localMode === "register" ? 6 : 1}
                      maxLength={128}
                      value={localPassword}
                      onChange={(e) => setLocalPassword(e.target.value)}
                      placeholder={
                        localMode === "register" ? "At least 6 characters" : "Enter password"
                      }
                      className="w-full rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary/50"
                    />
                  </div>
                </div>

                {localMode === "register" ? (
                  <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
                    <div className="space-y-1">
                      <label
                        htmlFor="local-password-confirm"
                        className="block text-xs text-muted-foreground"
                      >
                        Confirm password
                      </label>
                      <input
                        id="local-password-confirm"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={6}
                        maxLength={128}
                        value={localPasswordConfirm}
                        onChange={(e) => setLocalPasswordConfirm(e.target.value)}
                        placeholder="Repeat password"
                        className="w-full rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary/50"
                      />
                    </div>
                    <label className="flex cursor-pointer items-center gap-2.5 pb-2.5 text-xs text-muted-foreground">
                      <input
                        type="checkbox"
                        checked={importCurrentData}
                        onChange={(e) => setImportCurrentData(e.target.checked)}
                        className="h-4 w-4 accent-[#c99b52]"
                      />
                      Keep current cards &amp; readings
                    </label>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={localBusy}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {localMode === "register" ? (
                      <UserPlus className="h-3.5 w-3.5" strokeWidth={2} />
                    ) : (
                      <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                    )}
                    {localBusy
                      ? "Securing..."
                      : localMode === "register"
                      ? "Create local account"
                      : "Sign in locally"}
                  </button>
                  <p className="text-[11px] text-muted-foreground">
                    Works offline in your browser and Android app. Passwords are salted and hashed on this device.
                  </p>
                </div>
              </form>
            </div>

            <div className="space-y-3 border-t border-white/[0.08] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="eyebrow">Cloud backup · Unavailable</p>
              <h2 className="font-display text-xl text-muted-foreground line-through decoration-muted-foreground/70">
                Sign in with Google
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Use a <strong className="font-medium text-foreground">local account</strong> on the left to save your profile, cards, and gains on this device. Google login is currently a placeholder only.
              </p>
              <div className="pt-1">
                {!authReady ? (
                  <span className="text-xs text-muted-foreground">
                    Checking account...
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowGoogleNotice(true)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-muted-foreground line-through decoration-white/60 opacity-80 transition-colors hover:bg-white/[0.05] hover:opacity-100"
                  >
                    <LogIn className="h-3.5 w-3.5" strokeWidth={2} />
                    Sign in with Google
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {localUser && !user ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 text-xs text-muted-foreground">
            <span>
              Local profiles stay on this device. Switching accounts preserves each profile&apos;s cards and journal separately.
            </span>
            {confirmDeleteAccount ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDeleteActiveLocal}
                  className="whitespace-nowrap rounded-full bg-destructive px-3.5 py-1.5 text-xs font-semibold text-destructive-foreground"
                >
                  Confirm removal
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteAccount(false)}
                  className="whitespace-nowrap rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-foreground"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDeleteAccount(true)}
                className="whitespace-nowrap text-xs text-destructive hover:underline"
              >
                Remove local account
              </button>
            )}
          </div>
        ) : null}

        {localSuccessNotice ? (
          <p className="text-xs text-primary">{localSuccessNotice}</p>
        ) : null}
        {activeError ? (
          <p className="text-xs text-accent">{activeError}</p>
        ) : null}
      </section>

      <section className="grid grid-cols-3 gap-3">
        {[
          { value: historyReady ? history.length : "—", label: "Readings" },
          { value: historyReady ? uniqueCardsMet : "—", label: "Cards met" },
          { value: streak > 0 ? streak : "—", label: "Day streak" },
        ].map((stat) => (
          <div key={stat.label} className="panel px-4 py-4 text-center">
            <p className="font-display text-2xl tabular-nums text-foreground">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="panel space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <p className="eyebrow">
              {user ? "Saved cloud log" : localUser ? "Local profile log" : "Recent local gains"}
            </p>
            <h2 className="font-display text-xl text-foreground">
              Previous card gains
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate("/profile/collection")}
            className="text-xs text-primary hover:underline"
          >
            Open collection
          </button>
        </div>

        {user ? (
          loadingGains ? (
            <p className="text-xs text-muted-foreground">Loading saved card gains...</p>
          ) : cardGains.length === 0 ? (
            <p className="text-xs leading-relaxed text-muted-foreground">
              No card gains logged yet. Claim today&apos;s card or finish a reading to start recording your archive.
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {cardGains.slice(0, 12).map((gain) => {
                const deck = DECKS.find((d) => d.id === gain.deckId);
                const card = deckLookup[gain.deckId]?.find(
                  (c) => c.key === gain.cardKey
                );
                return (
                  <li
                    key={gain.id}
                    className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3"
                  >
                    <TarotCard card={card} gilded={gain.rare} size="sm" className="w-12" />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="truncate font-display text-base text-foreground">
                        {gain.cardName}
                      </p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {deck?.short || gain.deckId} ·{" "}
                        {SOURCE_LABELS[gain.source] || gain.source}
                        {gain.rare ? " · Rare" : ""}
                      </p>
                      <p className="text-[11px] tabular-nums text-muted-foreground/80">
                        {formatGainDate(gain.gainedAt)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )
        ) : derivedLocalGains.length === 0 ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            Claim your daily card or complete a reading to begin earning cards. Your local profile records every new and repeat card gain here automatically.
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {derivedLocalGains.map((gain) => {
              const card = deckLookup[gain.deckId]?.find(
                (c) => c.key === gain.cardKey
              );
              return (
                <li
                  key={gain.id}
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3"
                >
                  <TarotCard card={card} gilded={gain.rare} size="sm" className="w-12" />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="truncate font-display text-base text-foreground">
                      {gain.cardName}
                    </p>
                    <p className="truncate text-[11px] tabular-nums text-muted-foreground">
                      {gain.subtitle}
                    </p>
                    <p className="text-[11px] tabular-nums text-muted-foreground/80">
                      {formatGainDate(gain.date)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => navigate("/profile/collection")}
          className="panel panel-interactive flex w-full items-center gap-4 p-5 text-left"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Layers className="h-5 w-5" strokeWidth={1.6} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg text-foreground">
              Collection
            </span>
            <span className="block text-xs tabular-nums text-muted-foreground">
              {collectionReady
                ? `${totalOwned} of ${totalCards} cards`
                : "Opening your decks..."}
            </span>
            {collectionReady && collection.lastLogin !== today ? (
              <span className="mt-0.5 block text-xs text-primary">
                Today&apos;s card is ready to claim
              </span>
            ) : null}
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </button>

        <button
          type="button"
          onClick={() => navigate("/profile/lore")}
          className="panel panel-interactive flex w-full items-center gap-4 p-5 text-left"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ScrollText className="h-5 w-5" strokeWidth={1.6} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg text-foreground">
              Lore
            </span>
            <span className="block text-xs text-muted-foreground">
              The stories and artwork behind the cards you collect
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </button>
      </div>

      <div className="grid items-stretch gap-5 md:grid-cols-2">
        <form onSubmit={handleSaveName} className="panel flex flex-col justify-between gap-4 p-6">
          <div className="space-y-1">
            <p className="eyebrow">Display name</p>
            <h2 className="font-display text-xl text-foreground">Reader identity</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="profile-name" className="sr-only">
              Display name
            </label>
            <input
              id="profile-name"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              maxLength={40}
              className="flex-1 rounded-xl border border-white/10 bg-black/25 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary/50"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {savedNotice ? (
                <>
                  <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                  Saved
                </>
              ) : (
                "Save name"
              )}
            </button>
          </div>
        </form>

        <section className="panel flex flex-col justify-between gap-4 p-6">
          <div className="space-y-1">
            <p className="eyebrow">Local storage</p>
            <h2 className="font-display text-xl text-foreground">Reset device data</h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Clears your saved journal readings, collection progress, deck bonds, streaks, chat history, local accounts, and custom posts from this browser.
            </p>
          </div>
          {confirmClear ? (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleClearData}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-destructive px-4 py-2 text-xs font-semibold text-destructive-foreground"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                Confirm reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-xs text-foreground"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-destructive/40 px-4 py-2 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} />
              Clear all saved data
            </button>
          )}
        </section>
      </div>

      <section className="panel space-y-4 p-6">
        <p className="eyebrow">Legal notice</p>
        <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
          This app is not affiliated with the creators of{" "}
          <strong className="font-medium text-foreground">
            THE LORD OF THE MYSTERIES
          </strong>{" "}
          franchise and is in no way making profit from this app. It is a fun build concept and is not remaking anyone&apos;s current or past projects. Made strictly with AI and edited from similar services (2025).
        </p>

        <div className="space-y-2 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-muted-foreground">
          <p className="font-medium text-foreground">
            Google &amp; Apple independence
          </p>
          <p>
            This application is independently created and published. It is not affiliated with, sponsored by, endorsed by, or operated by Google LLC or Apple Inc. Standalone web builds and sideloaded Android APK builds are not distributed through Google Play or the Apple App Store and are not presented as products subject to Google Play or Apple App Store curation, ownership, or brand rights.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => navigate("/legal")}
              className="whitespace-nowrap rounded-full border border-primary/40 px-4 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
            >
              OS permissions &amp; local laws
            </button>
            <button
              type="button"
              onClick={() => navigate("/legal?tab=store")}
              className="whitespace-nowrap rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
            >
              Store privacy forms
            </button>
            <button
              type="button"
              onClick={() => navigate("/legal?tab=eula")}
              className="whitespace-nowrap rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
            >
              Terms / EULA
            </button>
            <button
              type="button"
              onClick={() => navigate("/legal?tab=mit")}
              className="whitespace-nowrap rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
            >
              MIT &amp; OSS notices
            </button>
          </div>
        </div>

        <div className="space-y-2 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-muted-foreground">
          <p className="font-medium text-foreground">Privacy &amp; data access</p>
          <p>
            No personal information, local accounts, card collections, journal entries, or readings are collected or stored in any cloud database accessible to the app creator. The cloud database is locked to reject all reads and writes, so everything you save stays strictly on this device.
          </p>
          <p>
            If you request the optional daily live Gypsy AI interpretation, your question is sent transiently to generate the reply without saving it, and the server keeps only a one-way daily-limit hash in memory to enforce the once-per-day quota.
          </p>
        </div>

        <div className="space-y-3 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-muted-foreground">
          <p className="font-medium text-foreground">
            Copyright (c) 2026 Steven Thorpe. All rights reserved.
          </p>
          <p>
            This application (&quot;App&quot;) and all original source code, designs, graphics, text, and other materials created by Steven Thorpe are proprietary and protected by copyright law.
          </p>
          <p>
            No person or entity may copy, reproduce, modify, distribute, publish, sublicense, sell, or create derivative works from the App, in whole or in part, without the prior written permission of Steven Thorpe.
          </p>

          <div className="space-y-2 pt-2">
            <p className="font-medium text-foreground">
              Third-Party Open-Source Software:
            </p>
            <p>
              This App includes third-party software licensed under the MIT License. Those third-party components remain the property of their respective copyright holders and are governed solely by the MIT License terms reproduced below, not by the restrictions above.
            </p>
          </div>

          <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/[0.08] bg-black/25 p-4 font-sans text-[11px] leading-relaxed text-muted-foreground">
{`MIT License

Copyright (c) 2026 Tarot Scars Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`}
          </pre>
        </div>
      </section>
      </>
      )}

      {showGoogleNotice ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="google-placeholder-title"
          onClick={() => setShowGoogleNotice(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="panel animate-rise w-full max-w-md space-y-4 border-primary/35 p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="eyebrow">Notice</p>
                <h2
                  id="google-placeholder-title"
                  className="font-display text-xl text-foreground"
                >
                  Google login unavailable
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close notice"
                onClick={() => setShowGoogleNotice(false)}
                className="rounded-full border border-white/15 p-1.5 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
              >
                <X className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-foreground">
              it&apos;s only a placeholder, google login is not possible
            </p>
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setShowGoogleNotice(false)}
                className="whitespace-nowrap rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Okay
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
