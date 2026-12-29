import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  Check,
  ChevronRight,
  Layers,
  LogIn,
  LogOut,
  RefreshCw,
  ScrollText,
  Trash2,
} from "lucide-react";
import { TarotCard } from "../components/TarotCard";
import { getCardsForDeck } from "../data/cards";
import { DECKS } from "../data/decks";
import { useAuth } from "../lib/AuthContext";
import { useStreak } from "../lib/arcana";
import { getDeckProgress, useCollection } from "../lib/collection";
import { clearArcanaStorage, useLocalStorage } from "../lib/storage";
import type { DeckId, SavedReading, UserProfile } from "../types";

interface ProfilePageProps {
  navigate: (to: string) => void;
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

export function ProfilePage({ navigate }: ProfilePageProps) {
  const {
    user,
    authReady,
    syncStatus,
    authError,
    cardGains,
    loadingGains,
    signInWithGoogle,
    logOut,
    refreshCloudData,
  } = useAuth();

  const [profile, setProfile] = useLocalStorage<UserProfile>("profile", {
    name: "Guest Reader",
  });
  const [nameInput, setNameInput] = useState(profile.name);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [history, , historyReady] = useLocalStorage<SavedReading[]>("history", []);
  const { current: streak } = useStreak();
  const { state: collection, today, ready: collectionReady } = useCollection();

  useEffect(() => {
    setNameInput(profile.name || "Guest Reader");
  }, [profile.name]);

  const deckLookup = useMemo(() => {
    const map: Record<DeckId, ReturnType<typeof getCardsForDeck>> = {
      rws: getCardsForDeck("rws"),
      marseille: getCardsForDeck("marseille"),
      thoth: getCardsForDeck("thoth"),
      blasphemy: getCardsForDeck("blasphemy"),
    };
    return map;
  }, []);

  const localGains = useMemo(() => {
    const items: Array<{
      id: string;
      deckId: DeckId;
      cardKey: string;
      cardName: string;
      rare: boolean;
      count: number;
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
          count: rec.count || 1,
          date: rec.date,
        });
      }
    }
    return items.sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 12);
  }, [collection.cards, deckLookup]);

  const uniqueCardsMet = new Set(
    history.flatMap((reading) => reading.cards.map((card) => card.name))
  ).size;

  const progressList = DECKS.map((deck) => getDeckProgress(collection, deck.id));
  const totalOwned = progressList.reduce((sum, p) => sum + p.owned, 0);
  const totalCards = progressList.reduce((sum, p) => sum + p.total, 0);
  const displayName = user?.displayName || profile.name || "Guest Reader";
  const initial = displayName.trim().charAt(0).toUpperCase();

  function handleSaveName(event: FormEvent) {
    event.preventDefault();
    const cleaned = nameInput.trim() || "Guest Reader";
    setProfile({ name: cleaned });
    setNameInput(cleaned);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  }

  function handleClearData() {
    clearArcanaStorage();
    setConfirmClear(false);
    navigate("/");
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <section className="flex items-center gap-4 animate-rise">
        {user?.photoURL ? (
          <img
            src={user.photoURL}
            alt={displayName}
            referrerPolicy="no-referrer"
            className="h-16 w-16 shrink-0 rounded-full border border-primary/35 object-cover"
          />
        ) : (
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-primary/35 bg-primary/10 font-display text-2xl text-primary">
            {initial}
          </span>
        )}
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
              : "Saved on this device only"}
          </p>
        </div>
      </section>

      <section className="panel space-y-4 border-primary/25 p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="eyebrow">Account &amp; cloud backup</p>
            <h2 className="font-display text-xl text-foreground">
              {user ? "Your card gains are backed up" : "Sign in to save card gains"}
            </h2>
            <p className="max-w-lg text-xs leading-relaxed text-muted-foreground">
              {user
                ? "Every card you earn from daily gifts, readings, and weekly Blasphemy unlocks is saved to your account and merged across devices."
                : "Log in with Google to save your previous card gains, rare gilded copies, deck bonds, and Blasphemy progress across devices."}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {!authReady ? (
              <span className="text-xs text-muted-foreground">Checking account...</span>
            ) : user ? (
              <>
                <button
                  type="button"
                  disabled={syncStatus === "syncing"}
                  onClick={() => void refreshCloudData()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06] disabled:opacity-50"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      syncStatus === "syncing" ? "animate-spin" : ""
                    }`}
                    strokeWidth={1.8}
                  />
                  Sync now
                </button>
                <button
                  type="button"
                  onClick={() => void logOut()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
                >
                  <LogOut className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Sign out
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <LogIn className="h-3.5 w-3.5" strokeWidth={2} />
                Sign in with Google
              </button>
            )}
          </div>
        </div>
        {authError ? (
          <p className="text-xs text-accent">{authError}</p>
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
              {user ? "Saved cloud log" : "Recent local gains"}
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
        ) : localGains.length === 0 ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            Claim your daily card or complete a reading to begin earning cards. Sign in above to keep a permanent cloud log.
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {localGains.map((gain) => {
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
                    <p className="truncate text-[11px] tabular-nums text-muted-foreground">
                      {deck?.short || gain.deckId} · ×{gain.count}
                      {gain.rare ? " · Rare" : ""}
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
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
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
              Clears your saved journal readings, collection progress, deck bonds, streaks, chat history, and custom posts from this browser.
            </p>
          </div>
          {confirmClear ? (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleClearData}
                className="inline-flex items-center gap-1.5 rounded-full bg-destructive px-4 py-2 text-xs font-semibold text-destructive-foreground"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                Confirm reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs text-foreground"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-destructive/40 px-4 py-2 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} />
              Clear all saved data
            </button>
          )}
        </section>
      </div>
    </div>
  );
}
