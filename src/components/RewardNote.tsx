import { getCardsForDeck } from "../data/cards";
import { DECKS } from "../data/decks";
import type { CardReward } from "../types";
import { TarotCard } from "./TarotCard";

interface RewardNoteProps {
  reward: CardReward;
}

export function RewardNote({ reward }: RewardNoteProps) {
  const card = getCardsForDeck(reward.deckId).find((c) => c.key === reward.key);
  const deck = DECKS.find((d) => d.id === reward.deckId);

  if (!card) return null;

  return (
    <div className="flex animate-rise items-center gap-4">
      <div className="w-20 shrink-0">
        <TarotCard card={card} size="full" gilded={reward.rare} />
      </div>
      <div className="min-w-0 space-y-1">
        <p className="eyebrow">
          {reward.rare ? "Rare card" : reward.isNew ? "New card" : "Another copy"}
        </p>
        <p className="font-display text-lg leading-tight text-foreground">
          {card.name}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {reward.completed
            ? `You completed the ${deck?.name} deck.`
            : `Added to your ${deck?.name} deck.`}
        </p>
      </div>
    </div>
  );
}
