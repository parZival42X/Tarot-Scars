import { useState } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { LoreArtwork } from "../components/LoreArtwork";
import { getCardsForDeck } from "../data/cards";
import { LORE_CATEGORIES, LORE_ENTRIES } from "../data/lore";
import { useCollection } from "../lib/collection";
import { useLocalStorage } from "../lib/storage";
import type { DeckId, LoreCategory } from "../types";

interface LorePageProps {
  navigate: (to: string) => void;
}

export function LorePage({ navigate }: LorePageProps) {
  const { state, ready } = useCollection();
  const [defaultDeck] = useLocalStorage<DeckId>("deck", "rws");
  const [selectedDeck, setSelectedDeck] = useState<DeckId | null>(null);
  const [category, setCategory] = useState<"All" | LoreCategory>("All");

  const activeDeck = selectedDeck || defaultDeck;
  const owned = state.cards[activeDeck] || {};

  const unlockedLore = LORE_ENTRIES.filter(
    (entry) =>
      entry.deck === activeDeck &&
      owned[entry.card_key] &&
      (category === "All" || entry.category === category)
  );
  const lockedCards =
    category === "All"
      ? getCardsForDeck(activeDeck).filter((card) => !owned[card.key])
      : [];

  return (
    <div className="space-y-6">
      <header className="space-y-2 animate-rise">
        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
          Back to profile
        </button>
        <p className="eyebrow">
          Archive ·{" "}
          <span className="tabular-nums">
            {Object.keys(owned).length} of {getCardsForDeck(activeDeck).length} unlocked
          </span>
        </p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          Lore
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Collect a card through readings, daily claims, or weekly unlocks to reveal its artwork, title, and story.
        </p>
      </header>

      <DeckPicker value={activeDeck} onChange={setSelectedDeck} />

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter lore by category">
        {LORE_CATEGORIES.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(item)}
              className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                active
                  ? "bg-white/15 text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {!ready ? (
        <p className="animate-shimmer text-sm text-muted-foreground">
          Opening the archive...
        </p>
      ) : (
        <div className="space-y-5">
          {unlockedLore.length === 0 ? (
            <div className="panel space-y-2 p-6">
              <p className="font-display text-lg text-foreground">
                No lore unlocked here yet
              </p>
              <p className="text-sm text-muted-foreground">
                Claim a daily card in Collection or complete a reading to reveal your first artwork and story.
              </p>
            </div>
          ) : null}

          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4">
            {unlockedLore.map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => navigate(`/profile/lore/${entry.id}`)}
                  className="block w-full space-y-2 text-left transition-transform hover:-translate-y-0.5"
                >
                  <LoreArtwork lore={entry} />
                  <div>
                    <p className="font-display text-base leading-tight text-foreground">
                      {entry.title}
                    </p>
                    <p className="text-xs text-primary">{entry.category}</p>
                  </div>
                </button>
              </li>
            ))}

            {lockedCards.map((card) => (
              <li key={card.key} className="space-y-2">
                <div className="flex aspect-[4/7] w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-2 text-center text-muted-foreground">
                  <Lock className="h-5 w-5" strokeWidth={1.6} />
                  <span className="text-xs tabular-nums">{card.numeral}</span>
                  <span className="text-[11px] text-muted-foreground/80">
                    Not collected
                  </span>
                </div>
                <p className="font-display text-base leading-tight text-muted-foreground">
                  Uncollected lore
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
