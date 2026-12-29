import { ArrowLeft } from "lucide-react";
import { LoreArtwork } from "../components/LoreArtwork";
import { DECKS } from "../data/decks";
import { LORE_ENTRIES } from "../data/lore";
import { useCollection } from "../lib/collection";

interface LoreDetailPageProps {
  loreId: string;
  navigate: (to: string) => void;
}

export function LoreDetailPage({ loreId, navigate }: LoreDetailPageProps) {
  const { state, ready } = useCollection();
  const entry = LORE_ENTRIES.find((item) => item.id === loreId);
  const unlocked = Boolean(entry && state.cards[entry.deck]?.[entry.card_key]);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <button
        type="button"
        onClick={() => navigate("/profile/lore")}
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
        Back to lore
      </button>

      {!ready ? (
        <p className="animate-shimmer text-sm text-muted-foreground">
          Opening the archive...
        </p>
      ) : !entry ? (
        <p className="panel p-6 text-sm text-muted-foreground">
          This lore card couldn&apos;t be found.
        </p>
      ) : !unlocked ? (
        <p className="panel p-6 text-sm text-muted-foreground">
          Collect this card to unlock its lore.
        </p>
      ) : (
        <article className="panel animate-rise space-y-6 p-6 sm:p-8">
          <div className="mx-auto w-56">
            <LoreArtwork lore={entry} />
          </div>
          <header className="space-y-1 text-center">
            <h1 className="font-display text-3xl leading-tight text-foreground">
              {entry.title}
            </h1>
            <p className="text-xs text-primary">
              {entry.category} · {DECKS.find((d) => d.id === entry.deck)?.name}
            </p>
          </header>
          <p className="mx-auto max-w-prose whitespace-pre-line text-base leading-relaxed text-foreground/90">
            {entry.lore_description}
          </p>
        </article>
      )}
    </div>
  );
}
