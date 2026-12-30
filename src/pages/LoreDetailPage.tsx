import { ArrowLeft, Lock } from "lucide-react";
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
        <div className="panel space-y-4 p-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-muted-foreground">
            <Lock className="h-5 w-5" strokeWidth={1.6} />
          </span>
          <div className="space-y-1">
            <h1 className="font-display text-2xl text-foreground">
              Lore locked
            </h1>
            <p className="mx-auto max-w-md text-sm text-muted-foreground">
              Collect this card first to unlock its title, artwork, and full story.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/profile/collection/${entry.deck}`)}
            className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            View deck progress
          </button>
        </div>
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
