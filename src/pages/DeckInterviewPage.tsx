import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { TarotCard } from "../components/TarotCard";
import { getCardsForDeck, shuffleDeck } from "../data/cards";
import { DECKS, INTERVIEW_QUESTIONS } from "../data/decks";
import {
  getBondLevel,
  INTERVIEW_BONUS_POINTS,
  saveDeckInterview,
  useCollection,
} from "../lib/collection";
import type { DeckId, DeckInterviewAnswer } from "../types";

interface DeckInterviewPageProps {
  deckId: DeckId;
  navigate: (to: string) => void;
}

function rollInterview(deckId: DeckId): DeckInterviewAnswer[] {
  return shuffleDeck(deckId)
    .slice(0, INTERVIEW_QUESTIONS.length)
    .map((card) => ({
      key: card.key,
      reversed: Math.random() < 0.35,
    }));
}

export function DeckInterviewPage({ deckId, navigate }: DeckInterviewPageProps) {
  const { state, ready } = useCollection();
  const deck = DECKS.find((d) => d.id === deckId) || DECKS[0];
  const savedAnswers = state.bonds[deck.id]?.interview?.answers || [];

  const [answers, setAnswers] = useState<DeckInterviewAnswer[]>(savedAnswers);
  const [shownCount, setShownCount] = useState(savedAnswers.length);

  const deckCards = getCardsForDeck(deck.id);
  const finished = shownCount === INTERVIEW_QUESTIONS.length;

  function handleNext() {
    if (shownCount === 0 || finished) {
      setAnswers(rollInterview(deck.id));
      setShownCount(1);
      return;
    }
    if (shownCount + 1 === INTERVIEW_QUESTIONS.length) {
      saveDeckInterview(deck.id, answers);
    }
    setShownCount((prev) => prev + 1);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2 animate-rise">
        <button
          type="button"
          onClick={() => navigate(`/profile/collection/${deck.id}`)}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
          Back to deck
        </button>
        <p className="eyebrow">{deck.name}</p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          Deck interview
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Ask {deck.name} six questions and let its cards answer. Your first interview adds {INTERVIEW_BONUS_POINTS} bond points.
        </p>
      </header>

      {!ready ? (
        <p className="animate-shimmer text-sm text-muted-foreground">Opening your deck...</p>
      ) : getBondLevel(state, deck.id) === 0 ? (
        <p className="panel p-6 text-sm text-muted-foreground">
          Bond with this deck to unlock its interview.
        </p>
      ) : (
        <div className="space-y-5">
          <ol className="space-y-3">
            {answers.slice(0, shownCount).map((answer, index) => {
              const card = deckCards.find((c) => c.key === answer.key);
              if (!card) return null;
              return (
                <li
                  key={`${index}-${answer.key}`}
                  className="panel flex animate-rise items-center gap-4 p-4 sm:p-5"
                >
                  <div className="w-20 shrink-0 sm:w-24">
                    <TarotCard
                      card={{ ...card, reversed: answer.reversed }}
                      size="full"
                    />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <p className="text-xs text-primary">
                      {index + 1}. {INTERVIEW_QUESTIONS[index]}
                    </p>
                    <p className="font-display text-lg text-foreground">
                      {card.name}
                      {answer.reversed ? " (Reversed)" : ""}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {answer.reversed ? card.reversedMeaning : card.upright}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {shownCount > 0 && !finished ? (
            <p className="text-center font-display text-xl text-foreground">
              {INTERVIEW_QUESTIONS[shownCount]}
            </p>
          ) : null}

          <button
            type="button"
            onClick={handleNext}
            className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {shownCount === 0
              ? "Begin the interview"
              : finished
              ? "Interview again"
              : "Draw the answer"}
          </button>
        </div>
      )}
    </div>
  );
}
