import { useState, type FormEvent } from "react";
import {
  BookOpen,
  Check,
  HelpCircle,
  MessageCircleHeart,
  RotateCcw,
  Shuffle,
  X,
} from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { TarotCard } from "../components/TarotCard";
import { shuffleDeck } from "../data/cards";
import {
  getYesNoResult,
  YES_NO_SAMPLE_QUESTIONS,
  type YesNoLean,
  type YesNoMethod,
} from "../data/yesNo";
import { recordActivity } from "../lib/arcana";
import {
  getBondLevel,
  recordBlasphemyDailyReading,
  useCollection,
} from "../lib/collection";
import { formatRelativeTime } from "../lib/dates";
import { useLocalStorage } from "../lib/storage";
import type { DeckId, DrawnCard, SavedReading } from "../types";

interface YesNoPageProps {
  navigate: (to: string) => void;
}

interface YesNoHistoryEntry {
  id: string;
  date: string;
  question: string;
  cardName: string;
  cardKey: string;
  deckId: DeckId;
  reversed: boolean;
  lean: YesNoLean;
  method: YesNoMethod;
  reason: string;
}

type Stage = "ask" | "pick" | "result";

function LeanBadge({ lean }: { lean: YesNoLean }) {
  if (lean === "Yes") {
    return (
      <div className="inline-flex items-center gap-2 text-primary">
        <Check className="h-5 w-5" strokeWidth={2.2} />
        <span className="font-display text-3xl leading-none">Yes</span>
      </div>
    );
  }
  if (lean === "No") {
    return (
      <div className="inline-flex items-center gap-2 text-destructive">
        <X className="h-5 w-5" strokeWidth={2.2} />
        <span className="font-display text-3xl leading-none">No</span>
      </div>
    );
  }
  return (
    <div className="inline-flex items-center gap-2 text-accent">
      <HelpCircle className="h-5 w-5" strokeWidth={2} />
      <span className="font-display text-3xl leading-none">It depends</span>
    </div>
  );
}

export function YesNoPage({ navigate }: YesNoPageProps) {
  const [deckId, setDeckId] = useLocalStorage<DeckId>("deck", "rws");
  const [recentPulls, setRecentPulls] = useLocalStorage<YesNoHistoryEntry[]>(
    "yesNoHistory",
    []
  );
  const [, setJournal] = useLocalStorage<SavedReading[]>("history", []);
  const { state: collectionState } = useCollection();

  const [stage, setStage] = useState<Stage>("ask");
  const [question, setQuestion] = useState("");
  const [method, setMethod] = useState<YesNoMethod>("meaning");
  const [pool, setPool] = useState<DrawnCard[]>([]);
  const [drawnCard, setDrawnCard] = useState<DrawnCard | null>(null);
  const [savedReadingId, setSavedReadingId] = useState<string | null>(null);

  const gildedBacks = getBondLevel(collectionState, deckId) >= 4;

  function buildShuffledPool(): DrawnCard[] {
    return shuffleDeck(deckId)
      .slice(0, 6)
      .map((card) => ({
        ...card,
        reversed: Math.random() < 0.4,
      }));
  }

  function revealCard(card: DrawnCard) {
    const result = getYesNoResult(card.key, card.reversed, method);
    setDrawnCard(card);
    setSavedReadingId(null);
    setStage("result");
    recordActivity();
    recordBlasphemyDailyReading();

    const entry: YesNoHistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: new Date().toISOString(),
      question: question.trim() || "Unspoken binary question",
      cardName: card.name,
      cardKey: card.key,
      deckId,
      reversed: card.reversed,
      lean: result.lean,
      method,
      reason: result.reason,
    };
    setRecentPulls((prev) => [entry, ...prev].slice(0, 10));
  }

  function handleShuffleSubmit(event?: FormEvent) {
    if (event) event.preventDefault();
    setPool(buildShuffledPool());
    setDrawnCard(null);
    setSavedReadingId(null);
    setStage("pick");
  }

  function handleQuickPull() {
    const fresh = buildShuffledPool();
    setPool(fresh);
    revealCard(fresh[Math.floor(Math.random() * fresh.length)]);
  }

  function handleSaveToJournal() {
    if (!drawnCard || savedReadingId) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const reading: SavedReading = {
      id,
      date: new Date().toISOString(),
      deckId,
      spreadId: "yes-no",
      question: question.trim() || "Yes / No reflection",
      focus: getYesNoResult(drawnCard.key, drawnCard.reversed, method).lean,
      cards: [
        {
          key: drawnCard.key,
          name: drawnCard.name,
          reversed: drawnCard.reversed,
          position: "The lean",
        },
      ],
    };
    setJournal((prev) => [reading, ...prev].slice(0, 100));
    setSavedReadingId(id);
  }

  function resetPull() {
    setStage("ask");
    setDrawnCard(null);
    setSavedReadingId(null);
  }

  const currentResult = drawnCard
    ? getYesNoResult(drawnCard.key, drawnCard.reversed, method)
    : null;

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <header className="space-y-2 animate-rise">
        <p className="eyebrow">Quick divination</p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          Yes / No tarot
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A quick one-card reflection—not a points game. Traditional tarot cards aren&apos;t printed with &ldquo;yes&rdquo; or &ldquo;no,&rdquo; so readers interpret a Yes, No, or It depends lean from the card&apos;s meaning or orientation.
        </p>
      </header>

      {stage === "ask" ? (
        <form onSubmit={handleShuffleSubmit} className="panel space-y-6 p-6 sm:p-8">
          <div className="space-y-2.5">
            <span className="eyebrow block">Deck tradition</span>
            <DeckPicker value={deckId} onChange={setDeckId} showBlurb={false} />
          </div>

          <div className="space-y-2.5">
            <label htmlFor="yes-no-question" className="eyebrow block">
              Your binary question
            </label>
            <textarea
              id="yes-no-question"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={2}
              placeholder="Ask something that leans yes or no…"
              className="w-full resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
            />
            <div className="flex flex-wrap gap-2">
              {YES_NO_SAMPLE_QUESTIONS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setQuestion(sample)}
                  className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-white/25 hover:text-foreground"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="eyebrow block">How to read the lean</span>
            <div
              role="group"
              aria-label="Choose Yes/No interpretation method"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
            >
              <button
                type="button"
                aria-pressed={method === "meaning"}
                onClick={() => setMethod("meaning")}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  method === "meaning"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Meaning &amp; orientation
              </button>
              <button
                type="button"
                aria-pressed={method === "orientation"}
                onClick={() => setMethod("orientation")}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  method === "orientation"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Orientation only
              </button>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {method === "meaning"
                ? "Assigns Yes, No, or It depends based on each Major Arcana card's traditional upright and reversed meaning."
                : "Reads upright cards as Yes and reversed cards as No, while still showing the card's traditional meaning for context."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Shuffle className="h-4 w-4" strokeWidth={1.8} />
              Shuffle deck
            </button>
            <button
              type="button"
              onClick={handleQuickPull}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-foreground transition-colors hover:bg-white/[0.06]"
            >
              Pull one card now
            </button>
          </div>
        </form>
      ) : null}

      {stage === "pick" ? (
        <section className="panel space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="eyebrow">Shuffled · Pick one card</p>
              <p className="font-display text-xl text-foreground">
                {question.trim() || "Hold your question in mind, then pull a card."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPool(buildShuffledPool())}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <Shuffle className="h-3.5 w-3.5" strokeWidth={1.7} />
              Reshuffle
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {pool.map((card, index) => (
              <button
                key={`${card.key}-${index}`}
                type="button"
                aria-label={`Pull card ${index + 1}`}
                onClick={() => revealCard(card)}
                className="transition-transform duration-200 hover:-translate-y-1.5 focus-visible:-translate-y-1.5"
              >
                <TarotCard faceDown gilded={gildedBacks} size="full" />
              </button>
            ))}
          </div>

          <div className="flex justify-end border-t border-white/[0.08] pt-4">
            <button
              type="button"
              onClick={resetPull}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Edit question
            </button>
          </div>
        </section>
      ) : null}

      {stage === "result" && drawnCard && currentResult ? (
        <section className="panel animate-rise grid items-center gap-8 p-6 sm:p-8 md:grid-cols-[auto_1fr]">
          <div className="flex justify-center">
            <TarotCard
              card={drawnCard}
              gilded={gildedBacks}
              size="lg"
              className="w-48 sm:w-56"
            />
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <p className="eyebrow">
                {question.trim() || "Your pull"} ·{" "}
                {method === "meaning" ? "Meaning & orientation" : "Orientation only"}
              </p>
              <LeanBadge lean={currentResult.lean} />
              <p className="text-xs text-muted-foreground">
                {drawnCard.name} · Numeral {drawnCard.numeral} ·{" "}
                {drawnCard.reversed ? "Reversed" : "Upright"}
              </p>
            </div>

            <div className="space-y-3 text-sm leading-relaxed">
              <p className="text-foreground">{currentResult.reason}</p>
              <p className="text-muted-foreground">
                <strong className="font-medium text-foreground">Card meaning:</strong>{" "}
                {drawnCard.reversed ? drawnCard.reversedMeaning : drawnCard.upright}
              </p>
              <p className="text-xs text-muted-foreground/85">
                {drawnCard.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={resetPull}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
                Ask another question
              </button>
              {savedReadingId ? (
                <button
                  type="button"
                  onClick={() => navigate(`/journal/${savedReadingId}`)}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.7} />
                  View in journal
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSaveToJournal}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
                >
                  <BookOpen className="h-3.5 w-3.5" strokeWidth={1.7} />
                  Save to journal
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/mentor?ask=${encodeURIComponent(
                      `${
                        question.trim() ? `My question was "${question.trim()}". ` : ""
                      }I drew ${drawnCard.name}${
                        drawnCard.reversed ? " reversed" : ""
                      } (Yes/No lean: ${currentResult.lean}).`
                    )}`
                  )
                }
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
              >
                <MessageCircleHeart className="h-3.5 w-3.5" strokeWidth={1.7} />
                Ask the mentor
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {recentPulls.length > 0 ? (
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="eyebrow">Recent pulls</p>
              <h2 className="font-display text-2xl text-foreground">
                Yes / No log
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setRecentPulls([])}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Clear log
            </button>
          </div>

          <ul className="space-y-2.5">
            {recentPulls.map((item) => (
              <li
                key={item.id}
                className="panel flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center sm:gap-4"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="truncate text-sm font-medium text-foreground">
                    {item.question}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.cardName}
                    {item.reversed ? " (Reversed)" : ""} ·{" "}
                    {formatRelativeTime(item.date)}
                  </p>
                </div>
                <span
                  className={`shrink-0 text-sm font-medium ${
                    item.lean === "Yes"
                      ? "text-primary"
                      : item.lean === "No"
                      ? "text-destructive"
                      : "text-accent"
                  }`}
                >
                  {item.lean}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
