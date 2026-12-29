import { useState } from "react";
import { ChevronDown, MessageCircleHeart } from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { CARD_GLYPHS } from "../components/TarotCard";
import { getCardsForDeck } from "../data/cards";
import { useLocalStorage } from "../lib/storage";
import type { DeckId } from "../types";

interface CardsPageProps {
  navigate: (to: string) => void;
}

export function CardsPage({ navigate }: CardsPageProps) {
  const [deckId, setDeckId] = useLocalStorage<DeckId>("deck", "rws");
  const [openKey, setOpenKey] = useState<string | null>(null);
  const cards = getCardsForDeck(deckId);

  return (
    <div className="space-y-7">
      <header className="space-y-2 animate-rise">
        <p className="eyebrow">Card library</p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          The 22 Major Arcana
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Compare symbolism, upright cues, and reversed meanings across Rider-Waite-Smith, Tarot de Marseille, and Thoth.
        </p>
      </header>

      <DeckPicker value={deckId} onChange={setDeckId} />

      <ul className="space-y-2.5">
        {cards.map((card) => {
          const isOpen = openKey === card.key;
          const Icon = CARD_GLYPHS[card.glyph];
          return (
            <li key={card.key} className="panel overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenKey(isOpen ? null : card.key)}
                className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-white/[0.04]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg leading-tight text-foreground">
                    {card.name}
                  </span>
                  <span className="block text-xs tabular-nums text-muted-foreground">
                    {card.numeral}
                    {card.pathway ? ` · ${card.pathway}` : ""} · {card.upright}
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.7}
                />
              </button>

              {isOpen ? (
                <div className="space-y-4 border-t border-white/[0.08] px-4 pb-5 pt-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                      <p className="eyebrow">Upright</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                        {card.upright}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                      <p className="eyebrow">Reversed</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                        {card.reversedMeaning}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/mentor?ask=${encodeURIComponent(
                          `Help me understand ${card.name}.`
                        )}`
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                  >
                    <MessageCircleHeart className="h-3.5 w-3.5" strokeWidth={1.7} />
                    Ask the mentor
                  </button>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
