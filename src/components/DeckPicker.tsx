import { DECKS } from "../data/decks";
import type { DeckId } from "../types";

interface DeckPickerProps {
  value: DeckId;
  onChange: (deckId: DeckId) => void;
  showBlurb?: boolean;
}

export function DeckPicker({ value, onChange, showBlurb = true }: DeckPickerProps) {
  const activeDeck = DECKS.find((deck) => deck.id === value) || DECKS[0];

  return (
    <div className="space-y-2.5">
      <div
        role="group"
        aria-label="Choose tarot deck tradition"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
      >
        {DECKS.map((deck) => {
          const active = deck.id === value;
          return (
            <button
              key={deck.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(deck.id)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {deck.short}
            </button>
          );
        })}
      </div>
      {showBlurb ? (
        <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
          {activeDeck.blurb}
        </p>
      ) : null}
    </div>
  );
}
