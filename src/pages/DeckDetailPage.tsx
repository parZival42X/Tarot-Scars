import { useState } from "react";
import { ArrowLeft, BatteryCharging, Check, Heart, Lock, MessageSquare } from "lucide-react";
import { TarotCard } from "../components/TarotCard";
import { getCardsForDeck } from "../data/cards";
import { DECK_INFO, DECKS } from "../data/decks";
import {
  BOND_LEVELS,
  bondWithDeck,
  getBlasphemyStatus,
  getBondLevel,
  getDeckProgress,
  rechargeDeck,
  setBondedCard,
  unbondDeck,
  useCollection,
} from "../lib/collection";
import type { DeckId } from "../types";

interface DeckDetailPageProps {
  deckId: DeckId;
  navigate: (to: string) => void;
}

export function DeckDetailPage({ deckId, navigate }: DeckDetailPageProps) {
  const { state, today, ready } = useCollection();
  const [confirmUnbond, setConfirmUnbond] = useState(false);

  const deck = DECKS.find((d) => d.id === deckId) || DECKS[0];
  const info = DECK_INFO[deck.id];
  const isBlasphemy = deck.id === "blasphemy";
  const blasphemy = getBlasphemyStatus(state, today || undefined);
  const cards = getCardsForDeck(deck.id);
  const ownedMap = state.cards[deck.id] || {};
  const progress = getDeckProgress(state, deck.id);
  const bond = state.bonds[deck.id];
  const bondLevel = getBondLevel(state, deck.id);
  const bondedCardKey = state.cardBonds[deck.id] || "";

  if (!ready) {
    return <p className="animate-shimmer text-sm text-muted-foreground">Opening your deck...</p>;
  }

  return (
    <div className="space-y-7">
      <header className="space-y-2 animate-rise">
        <button
          type="button"
          onClick={() => navigate("/profile/collection")}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
          Back to collection
        </button>
        <p className="eyebrow">Deck archive</p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          {deck.name}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {deck.blurb}
        </p>
        <p className="text-xs tabular-nums text-muted-foreground">
          {progress.owned} of {progress.total} collected
          {progress.rare > 0 ? ` · ${progress.rare} rare` : ""}
        </p>
      </header>

      {isBlasphemy ? (
        <section className="panel space-y-4 border-[#b88b4a]/45 p-6">
          <div className="space-y-1">
            <p className="eyebrow">Rare deck condition</p>
            <h2 className="font-display text-2xl text-foreground">
              {blasphemy.nextCardName
                ? `Next unlock: ${blasphemy.nextCardName}`
                : "All 22 cards unlocked"}
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Open Tarot Scars and complete at least one daily reading (a full spread or Yes / No pull) for 7 days per card. Progress carries forward across days without resetting.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap justify-between gap-2 text-xs tabular-nums text-muted-foreground">
              <span>
                {blasphemy.daysIntoCurrentCard} of {blasphemy.daysRequiredPerCard} qualified days toward current card
              </span>
              <span>{blasphemy.qualifiedTotal} total qualified days</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#c99b52]"
                style={{
                  width: `${
                    (blasphemy.daysIntoCurrentCard /
                      blasphemy.daysRequiredPerCard) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              {blasphemy.openedToday ? (
                <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
              ) : (
                <Lock className="h-3.5 w-3.5" strokeWidth={1.7} />
              )}
              Opened app today: {blasphemy.openedToday ? "Yes" : "Pending"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {blasphemy.readingToday ? (
                <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
              ) : (
                <Lock className="h-3.5 w-3.5" strokeWidth={1.7} />
              )}
              Daily reading today: {blasphemy.readingToday ? "Done" : "Pending"}
            </span>
          </div>
        </section>
      ) : null}

      <section className="panel space-y-5 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="eyebrow">Deck bonding</p>
            <h2 className="font-display text-2xl text-foreground">
              {bond?.active
                ? `Level ${bondLevel} · ${bond.points} bond points`
                : "Not bonded yet"}
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {progress.owned === 0
                ? "Earn one card from this deck first."
                : bond?.active
                ? "Readings with this deck deepen your bond and unlock deck rewards."
                : "Bond with this deck to unlock interviews, boosted rare card luck, and the Bond Mirror spread."}
            </p>
          </div>

          {bond?.active ? (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => navigate(`/profile/collection/${deck.id}/interview`)}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.8} />
                Deck interview
              </button>
              <button
                type="button"
                disabled={bond.energy >= 100}
                onClick={() => rechargeDeck(deck.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs text-foreground transition-colors hover:bg-white/[0.06] disabled:opacity-40"
              >
                <BatteryCharging className="h-3.5 w-3.5" strokeWidth={1.8} />
                Recharge ({bond.energy}%)
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={progress.owned === 0}
              onClick={() => bondWithDeck(deck.id)}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              <Heart className="h-3.5 w-3.5" strokeWidth={1.8} />
              Bond with deck
            </button>
          )}
        </div>

        {bond?.active ? (
          <div className="space-y-4 border-t border-white/[0.08] pt-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground tabular-nums">
                <span>Deck energy</span>
                <span>{bond.energy}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${bond.energy}%` }}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {BOND_LEVELS.map((tier) => {
                const unlocked = bond.points >= tier.points;
                return (
                  <div
                    key={tier.level}
                    className={`rounded-2xl border p-3.5 ${
                      unlocked
                        ? "border-primary/40 bg-primary/10"
                        : "border-white/[0.08] bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground">
                        Level {tier.level} · {tier.feature}
                      </span>
                      {unlocked ? (
                        <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
                      ) : (
                        <Lock className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.7} />
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {tier.detail} ({tier.points} pts)
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end">
              {confirmUnbond ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      unbondDeck(deck.id);
                      setConfirmUnbond(false);
                    }}
                    className="rounded-full border border-destructive/50 px-3.5 py-1.5 text-xs text-destructive"
                  >
                    Un-bond
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmUnbond(false)}
                    className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-foreground"
                  >
                    Stay bonded
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmUnbond(true)}
                  className="text-xs text-muted-foreground hover:text-destructive"
                >
                  Un-bond this deck
                </button>
              )}
            </div>
          </div>
        ) : null}
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <p className="eyebrow">Cards</p>
          <h2 className="font-display text-2xl text-foreground">
            Your collection covers the 22 major arcana
          </h2>
          {bond?.active ? (
            <p className="text-xs text-muted-foreground">
              Select any collected card to mark it as your signifier card for double bond points when drawn.
            </p>
          ) : null}
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {cards.map((card, index) => {
            const record = ownedMap[card.key];
            const isBondedCard = bondedCardKey === card.key;
            const daysNeeded = (index + 1) * 7;
            return (
              <li key={card.key} className="space-y-2">
                {record ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (bond?.active) {
                        setBondedCard(deck.id, card.key);
                      } else {
                        navigate(`/profile/lore/${deck.id}-${card.key}`);
                      }
                    }}
                    className={`block w-full rounded-[22px] text-left transition-transform hover:-translate-y-0.5 ${
                      isBondedCard ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
                    }`}
                  >
                    <TarotCard card={card} gilded={record.rare} size="full" />
                  </button>
                ) : (
                  <div className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-2 rounded-[22px] border border-dashed border-white/15 bg-white/[0.02] px-2 text-center text-muted-foreground">
                    <Lock className="h-4 w-4" strokeWidth={1.6} />
                    <span className="text-[11px]">{card.numeral}</span>
                    {isBlasphemy ? (
                      <span className="text-[10px] tabular-nums text-muted-foreground/80">
                        Week {index + 1} · {daysNeeded} days
                      </span>
                    ) : null}
                  </div>
                )}
                <div>
                  <p
                    className={`font-display text-sm leading-tight ${
                      record ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {card.name}
                  </p>
                  {record ? (
                    <p className="text-[11px] tabular-nums text-muted-foreground">
                      {card.pathway ? `${card.pathway} · ` : ""}×{record.count}
                      {record.rare ? " · Rare" : ""}
                      {isBondedCard ? " · Signifier" : ""}
                    </p>
                  ) : (
                    <p className="text-[11px] text-muted-foreground/70">
                      {isBlasphemy && card.pathway
                        ? `${card.pathway} · Week ${index + 1}`
                        : "Uncollected"}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="panel space-y-4 p-6">
        <div className="space-y-1">
          <p className="eyebrow">History</p>
          <h2 className="font-display text-xl text-foreground">About this deck</h2>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {info.story}
        </p>
        <dl className="grid gap-3 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
          {info.facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 text-sm text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
