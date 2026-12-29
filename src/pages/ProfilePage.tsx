import { useEffect, useState, type FormEvent } from "react";
import { Check, ChevronRight, Layers, ScrollText, Trash2 } from "lucide-react";
import { DECKS } from "../data/decks";
import { useStreak } from "../lib/arcana";
import { getDeckProgress, useCollection } from "../lib/collection";
import { clearArcanaStorage, useLocalStorage } from "../lib/storage";
import type { SavedReading, UserProfile } from "../types";

interface ProfilePageProps {
  navigate: (to: string) => void;
}

export function ProfilePage({ navigate }: ProfilePageProps) {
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

  const uniqueCardsMet = new Set(
    history.flatMap((reading) => reading.cards.map((card) => card.name))
  ).size;

  const progressList = DECKS.map((deck) => getDeckProgress(collection, deck.id));
  const totalOwned = progressList.reduce((sum, p) => sum + p.owned, 0);
  const totalCards = progressList.reduce((sum, p) => sum + p.total, 0);
  const initial = (profile.name || "G").trim().charAt(0).toUpperCase();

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
    <div className="mx-auto max-w-3xl space-y-7">
      <section className="flex items-center gap-4 animate-rise">
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-primary/35 bg-primary/10 font-display text-2xl text-primary">
          {initial}
        </span>
        <div className="min-w-0">
          <p className="eyebrow">Your profile</p>
          <h1 className="truncate font-display text-3xl leading-tight text-foreground">
            {profile.name || "Guest Reader"}
          </h1>
          <p className="text-xs text-muted-foreground">
            Saved on this device only
          </p>
        </div>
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

      <div className="space-y-3">
        <button
          type="button"
          onClick={() => navigate("/profile/collection")}
          className="panel flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-white/[0.06]"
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
          className="panel flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-white/[0.06]"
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

      <form onSubmit={handleSaveName} className="panel space-y-4 p-6">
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

      <section className="panel space-y-3 p-6">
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
            className="inline-flex items-center gap-1.5 rounded-full border border-destructive/40 px-4 py-2 text-xs font-medium text-destructive transition-colors hover:bg-destructive/10"
          >
            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} />
            Clear all saved data
          </button>
        )}
      </section>
    </div>
  );
}
