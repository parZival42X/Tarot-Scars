import { useState } from "react";
import { ArrowLeft, Check, ChevronRight, Lock, Sparkles } from "lucide-react";
import { RewardNote } from "../components/RewardNote";
import { DECKS } from "../data/decks";
import {
  claimDailyCard,
  DAILY_READING_CARD_CAP,
  getBlasphemyStatus,
  getBondLevel,
  getDeckProgress,
  useCollection,
} from "../lib/collection";
import { useLocalStorage } from "../lib/storage";
import type { CardReward, DeckId } from "../types";

interface CollectionPageProps {
  navigate: (to: string) => void;
}

export function CollectionPage({ navigate }: CollectionPageProps) {
  const { state, today, ready } = useCollection();
  const [activeDeck] = useLocalStorage<DeckId>("deck", "rws");
  const [reward, setReward] = useState<CardReward | null>(null);

  const claimDeck: DeckId = activeDeck === "blasphemy" ? "rws" : activeDeck;
  const canClaim = ready && state.lastLogin !== today;
  const blasphemy = getBlasphemyStatus(state, today || undefined);

  function handleClaim() {
    const claimed = claimDailyCard(claimDeck);
    if (claimed) {
      setReward(claimed);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <header className="space-y-2 animate-rise">
        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
          Back to profile
        </button>
        <p className="eyebrow">Archive</p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          Collection
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Collect all 22 Major Arcana across three classic traditions, plus the rare weekly-unlock Cards of Blasphemy deck. Readings earn standard deck cards up to {DAILY_READING_CARD_CAP} a day.
        </p>
      </header>

      <section className="panel space-y-4 p-6">
        {reward ? (
          <RewardNote reward={reward} />
        ) : (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="eyebrow">Daily gift</p>
              <h2 className="font-display text-xl text-foreground">
                {canClaim ? "Claim today's card" : "Daily card claimed"}
              </h2>
              <p className="text-xs text-muted-foreground">
                {canClaim
                  ? `Draws from your active ${
                      DECKS.find((d) => d.id === claimDeck)?.name
                    } deck with a chance of a rare gilded copy.`
                  : "Return tomorrow for another card from your active deck."}
              </p>
            </div>
            <button
              type="button"
              disabled={!canClaim}
              onClick={handleClaim}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
              {canClaim ? "Claim card" : "Claimed today"}
            </button>
          </div>
        )}
      </section>

      <section className="panel space-y-4 border-[#b88b4a]/40 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="eyebrow">Rare deck · Weekly dedication</p>
            <h2 className="font-display text-2xl text-foreground">
              The Cards of Blasphemy
            </h2>
            <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
              Open the app and complete a daily reading (full spread or Yes / No pull) for 7 days to unlock each card in sequence.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/profile/collection/blasphemy")}
            className="whitespace-nowrap rounded-full border border-[#b88b4a]/50 px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
          >
            View deck
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums text-muted-foreground">
            <span>
              {blasphemy.nextCardName
                ? `${blasphemy.daysIntoCurrentCard} of ${blasphemy.daysRequiredPerCard} qualified days toward ${blasphemy.nextCardName}`
                : "All 22 Cards of Blasphemy unlocked"}
            </span>
            <span>
              {blasphemy.unlockedCount} of {blasphemy.totalCards} unlocked
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#c99b52]"
              style={{
                width: `${
                  (blasphemy.daysIntoCurrentCard / blasphemy.daysRequiredPerCard) *
                  100
                }%`,
              }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            {blasphemy.openedToday ? (
              <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
            ) : (
              <Lock className="h-3.5 w-3.5" strokeWidth={1.7} />
            )}
            Today: {blasphemy.openedToday ? "App opened" : "Open pending"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            {blasphemy.readingToday ? (
              <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
            ) : (
              <Lock className="h-3.5 w-3.5" strokeWidth={1.7} />
            )}
            Daily reading: {blasphemy.readingToday ? "Complete" : "Do a reading today"}
          </span>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {DECKS.map((deck) => {
          const progress = getDeckProgress(state, deck.id);
          const bondLevel = getBondLevel(state, deck.id);
          const pct =
            progress.total > 0 ? (progress.owned / progress.total) * 100 : 0;

          return (
            <button
              key={deck.id}
              type="button"
              onClick={() => navigate(`/profile/collection/${deck.id}`)}
              className="panel panel-interactive flex h-full w-full flex-col justify-between gap-3 p-5 text-left"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-xl text-foreground">
                  {deck.name}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="text-xs tabular-nums text-muted-foreground">
                {deck.rareOnly ? "Rare deck · " : ""}
                {progress.owned} of {progress.total} cards
                {progress.rare > 0 ? ` · ${progress.rare} rare` : ""}
                {bondLevel > 0 ? ` · Bond level ${bondLevel}` : ""}
                {progress.complete ? " · Complete" : ""}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
