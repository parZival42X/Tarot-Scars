import { useState } from "react";
import {
  ChevronDown,
  LayoutGrid,
  List,
  MessageCircleHeart,
  X,
} from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { TarotCard } from "../components/TarotCard";
import { getCardsForDeck } from "../data/cards";
import { DECKS } from "../data/decks";
import { useLocalStorage } from "../lib/storage";
import type { DeckId } from "../types";

interface CardsPageProps {
  navigate: (to: string) => void;
}

type ViewMode = "gallery" | "list";

export function CardsPage({ navigate }: CardsPageProps) {
  const [deckId, setDeckId] = useLocalStorage<DeckId>("deck", "rws");
  const [viewMode, setViewMode] = useState<ViewMode>("gallery");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const cards = getCardsForDeck(deckId);
  const activeDeck = DECKS.find((d) => d.id === deckId) || DECKS[0];
  const selectedCard = selectedKey
    ? cards.find((c) => c.key === selectedKey) || null
    : null;

  function handleSelectDeck(nextDeck: DeckId) {
    setDeckId(nextDeck);
    setSelectedKey(null);
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-5 animate-rise md:flex-row md:items-end">
        <div className="space-y-2">
          <p className="eyebrow">Card library · {activeDeck.name}</p>
          <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
            The 22 Major Arcana
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Explore full card artwork, upright cues, and reversed meanings across Rider-Waite-Smith, Tarot de Marseille, Thoth, and The Cards of Blasphemy.
          </p>
        </div>

        <div
          role="group"
          aria-label="Library layout"
          className="inline-flex shrink-0 items-center gap-1 self-start rounded-xl border border-white/10 bg-white/[0.04] p-1 md:self-auto"
        >
          <button
            type="button"
            aria-pressed={viewMode === "gallery"}
            onClick={() => setViewMode("gallery")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              viewMode === "gallery"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.8} />
            Gallery
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "list"}
            onClick={() => setViewMode("list")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              viewMode === "list"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <List className="h-3.5 w-3.5" strokeWidth={1.8} />
            List
          </button>
        </div>
      </header>

      <DeckPicker value={deckId} onChange={handleSelectDeck} />

      {viewMode === "gallery" ? (
        <div className="space-y-6">
          {selectedCard ? (
            <section className="panel animate-rise grid items-center gap-8 border-primary/35 p-6 sm:p-8 md:grid-cols-[auto_1fr]">
              <div className="flex justify-center">
                <TarotCard
                  card={selectedCard}
                  size="lg"
                  className="w-48 sm:w-56"
                />
              </div>
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="eyebrow">
                      {activeDeck.short} · Numeral {selectedCard.numeral}
                      {selectedCard.pathway ? ` · ${selectedCard.pathway}` : ""}
                    </p>
                    <h2 className="font-display text-3xl text-foreground">
                      {selectedCard.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    aria-label="Close card preview"
                    onClick={() => setSelectedKey(null)}
                    className="rounded-full border border-white/15 p-2 text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
                  >
                    <X className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedCard.description}
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                    <p className="eyebrow">Upright</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                      {selectedCard.upright}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                    <p className="eyebrow">Reversed</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                      {selectedCard.reversedMeaning}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/mentor?ask=${encodeURIComponent(
                        `Help me understand ${selectedCard.name}.`
                      )}`
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  <MessageCircleHeart className="h-3.5 w-3.5" strokeWidth={1.7} />
                  Ask the mentor
                </button>
              </div>
            </section>
          ) : null}

          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {cards.map((card) => {
              const isSelected = selectedKey === card.key;
              return (
                <li key={card.key}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedKey(isSelected ? null : card.key);
                      if (!isSelected) {
                        window.scrollTo({ top: 160, behavior: "smooth" });
                      }
                    }}
                    className={`panel panel-interactive flex h-full w-full flex-col gap-3 p-3 text-left ${
                      isSelected ? "border-primary/70 ring-1 ring-primary/40" : ""
                    }`}
                  >
                    <TarotCard card={card} size="full" />
                    <div className="space-y-0.5 px-1 pb-1">
                      <p className="text-[11px] tabular-nums text-primary/90">
                        {card.numeral}
                        {card.pathway ? ` · ${card.pathway}` : ""}
                      </p>
                      <p className="truncate font-display text-base text-foreground">
                        {card.name}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {cards.map((card) => {
            const isOpen = selectedKey === card.key;
            return (
              <li key={card.key} className="panel overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setSelectedKey(isOpen ? null : card.key)}
                  className="flex w-full items-center gap-4 p-3.5 text-left transition-colors hover:bg-white/[0.04]"
                >
                  <TarotCard card={card} size="sm" className="w-12 shrink-0" />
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
      )}
    </div>
  );
}
