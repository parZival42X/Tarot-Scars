import { useState } from "react";
import { getCardsForDeck } from "../data/cards";
import type { LoreEntry } from "../types";
import { TarotCard } from "./TarotCard";

interface LoreArtworkProps {
  lore: LoreEntry;
  className?: string;
}

export function LoreArtwork({ lore, className = "" }: LoreArtworkProps) {
  const [failed, setFailed] = useState(false);
  const card = getCardsForDeck(lore.deck).find((c) => c.key === lore.card_key);

  if (!lore.real_image || failed) {
    return (
      <div className={`aspect-[4/7] w-full overflow-hidden rounded-xl ${className}`}>
        <TarotCard
          card={card || { name: lore.title, numeral: "", glyph: "star" }}
          size="full"
          className="h-full rounded-xl"
        />
      </div>
    );
  }

  const imageSrc = `${import.meta.env.BASE_URL}${lore.real_image.replace(/^\//, "")}`;

  return (
    <div
      className={`aspect-[4/7] w-full overflow-hidden rounded-xl border border-white/10 bg-[hsl(260_24%_10%)] ${className}`}
    >
      <img
        src={imageSrc}
        alt={`${lore.title} tarot card`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
