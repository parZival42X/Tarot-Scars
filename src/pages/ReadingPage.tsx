import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Loader2,
  Lock,
  MessageCircleHeart,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { InterpretationsPanel } from "../components/ReadingView";
import { RewardNote } from "../components/RewardNote";
import { TarotCard } from "../components/TarotCard";
import { shuffleDeck } from "../data/cards";
import { DECKS } from "../data/decks";
import { BOND_MIRROR_SPREAD, CORE_SPREADS, FOCUS_OPTIONS } from "../data/spreads";
import { recordActivity } from "../lib/arcana";
import {
  getBondLevel,
  recordReadingReward,
  useCollection,
  type ReadingRewardResult,
} from "../lib/collection";
import {
  checkGypsyDailyStatus,
  getLocalDailyGypsyReading,
  GypsyDailyLimitError,
  isGypsyUsedTodayLocal,
  requestGypsySpreadReading,
  type DailyGypsyReading,
} from "../lib/gypsyAi";
import { useLocalStorage } from "../lib/storage";
import type { DeckId, DrawnCard, SavedReading } from "../types";

interface ReadingPageProps {
  navigate: (to: string) => void;
}

type Stage = "setup" | "draw" | "result";

export function ReadingPage({ navigate }: ReadingPageProps) {
  const [deckId, setDeckId] = useLocalStorage<DeckId>("deck", "rws");
  const [, setHistory] = useLocalStorage<SavedReading[]>("history", []);
  const { state: collectionState } = useCollection();

  const [stage, setStage] = useState<Stage>("setup");
  const [question, setQuestion] = useState("");
  const [focus, setFocus] = useState("");
  const [spreadId, setSpreadId] = useState("ppf");

  const [deckPool, setDeckPool] = useState<DrawnCard[]>([]);
  const [picked, setPicked] = useState<DrawnCard[]>([]);
  const [savedReading, setSavedReading] = useState<SavedReading | null>(null);
  const [reward, setReward] = useState<ReadingRewardResult | null>(null);
  const [gypsyLoading, setGypsyLoading] = useState(false);
  const [dailyGypsy, setDailyGypsy] = useState<DailyGypsyReading | null>(() =>
    getLocalDailyGypsyReading()
  );
  const [gypsyUsedToday, setGypsyUsedToday] = useState<boolean>(() =>
    isGypsyUsedTodayLocal()
  );
  const [gypsyError, setGypsyError] = useState<string | null>(null);

  const bondLevel = getBondLevel(collectionState, deckId);
  const availableSpreads =
    bondLevel >= 3 ? [...CORE_SPREADS, BOND_MIRROR_SPREAD] : CORE_SPREADS;
  const activeSpread =
    availableSpreads.find((s) => s.id === spreadId) || availableSpreads[0];
  const gildedBacks = bondLevel >= 4;
  const activeDeckName = DECKS.find((d) => d.id === deckId)?.name || "Rider-Waite-Smith";

  function beginShuffle() {
    const shuffled = shuffleDeck(deckId)
      .slice(0, 12)
      .map((card) => ({
        ...card,
        reversed: Math.random() < 0.3,
      }));
    setDeckPool(shuffled);
    setPicked([]);
    setSavedReading(null);
    setReward(null);
    setGypsyError(null);
    void checkGypsyDailyStatus().then((status) => {
      if (status.usedToday) {
        setGypsyUsedToday(true);
        if (status.reading) setDailyGypsy(status.reading);
      }
    });
    setStage("draw");
  }

  async function handleGypsyReading() {
    if (!savedReading || picked.length === 0 || gypsyLoading || gypsyUsedToday) return;
    setGypsyLoading(true);
    setGypsyError(null);
    try {
      const record = await requestGypsySpreadReading({
        deckName: activeDeckName,
        spreadName: activeSpread.name,
        question: savedReading.question || undefined,
        focus: savedReading.focus || undefined,
        cards: picked.map((c) => ({
          key: c.key,
          name: c.name,
          position: c.position,
          reversed: c.reversed,
          meaning: c.reversed ? c.reversedMeaning : c.upright,
        })),
      });
      setDailyGypsy(record);
      setGypsyUsedToday(true);
    } catch (error) {
      if (error instanceof GypsyDailyLimitError) {
        setGypsyUsedToday(true);
        if (error.reading) setDailyGypsy(error.reading);
        setGypsyError(error.message);
      } else {
        setGypsyError(
          error instanceof Error
            ? error.message
            : "Gypsy AI could not complete this reading right now."
        );
      }
    } finally {
      setGypsyLoading(false);
    }
  }

  function handlePickCard(index: number) {
    const card = deckPool[index];
    if (!card || picked.some((p) => p.key === card.key)) return;

    const position =
      activeSpread.positions[picked.length]?.title || `Card ${picked.length + 1}`;
    const nextPicked = [...picked, { ...card, position }];
    setPicked(nextPicked);

    if (nextPicked.length === activeSpread.count) {
      const reading: SavedReading = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        date: new Date().toISOString(),
        deckId,
        spreadId: activeSpread.id,
        question: question.trim(),
        focus,
        cards: nextPicked.map((c) => ({
          key: c.key,
          name: c.name,
          reversed: c.reversed,
          position: c.position,
        })),
      };

      setHistory((prev) => [reading, ...prev].slice(0, 100));
      recordActivity();
      const rewardResult = recordReadingReward(deckId, reading.cards);
      setReward(rewardResult);
      setSavedReading(reading);
      setStage("result");
    }
  }

  function buildMentorPrompt() {
    if (!savedReading) return "";
    const summary = savedReading.cards
      .map(
        (c) =>
          `${c.name}${c.reversed ? " reversed" : ""}${
            c.position ? ` (${c.position})` : ""
          }`
      )
      .join(", ");
    const qPrefix = savedReading.question
      ? `My question was "${savedReading.question}". `
      : "";
    return `${qPrefix}I drew ${summary}.`;
  }

  function resetReading() {
    setStage("setup");
    setPicked([]);
    setSavedReading(null);
    setReward(null);
  }

  return (
    <div className="space-y-7">
      <header className="space-y-2 animate-rise">
        <p className="eyebrow">Reading room</p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          {stage === "setup"
            ? "Prepare your spread"
            : stage === "draw"
            ? `Choose ${activeSpread.count} card${activeSpread.count === 1 ? "" : "s"}`
            : savedReading?.question || activeSpread.name}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {stage === "setup"
            ? "Set a clear intention, pick your deck tradition, and choose how many cards to pull."
            : stage === "draw"
            ? `Select ${activeSpread.count - picked.length} more card${
                activeSpread.count - picked.length === 1 ? "" : "s"
              } from the shuffled spread.`
            : `${activeSpread.name}${
                savedReading?.focus ? ` · ${savedReading.focus}` : ""
              } · Saved privately to your journal.`}
        </p>
        {stage === "setup" ? (
          <button
            type="button"
            onClick={() => navigate("/yes-no")}
            className="text-xs font-medium text-primary underline-offset-4 hover:underline"
          >
            Looking for a quick binary answer? Try a Yes / No tarot pull
          </button>
        ) : null}
      </header>

      {stage === "setup" ? (
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="panel space-y-5 p-6">
            <div className="space-y-2">
              <span className="eyebrow block">Deck tradition</span>
              <DeckPicker value={deckId} onChange={setDeckId} />
            </div>

            <label className="block space-y-2">
              <span className="eyebrow block">Question or intention</span>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows={3}
                placeholder="What do I need to understand about…"
                className="w-full resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
              />
            </label>

            <div className="space-y-2">
              <span className="eyebrow block">Focus</span>
              <div className="flex flex-wrap gap-2">
                {FOCUS_OPTIONS.map((item) => {
                  const active = focus === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFocus(active ? "" : item)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                        active
                          ? "border-primary/60 bg-primary/15 text-primary"
                          : "border-white/10 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" strokeWidth={1.7} />
              Kept on this device only.
            </p>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl text-foreground">
                Choose a spread
              </h2>
              <span className="text-xs tabular-nums text-muted-foreground">
                {availableSpreads.length} spreads
              </span>
            </div>

            <div className="space-y-2.5">
              {availableSpreads.map((spread) => {
                const selected = activeSpread.id === spread.id;
                return (
                  <button
                    key={spread.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSpreadId(spread.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                      selected
                        ? "border-primary/60 bg-primary/10"
                        : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-sm font-medium ${
                          selected ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {spread.name}
                      </span>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {spread.count} card{spread.count === 1 ? "" : "s"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {spread.tagline}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground/80">
                      {spread.positions.map((p) => p.title).join(" · ")}
                    </p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={beginShuffle}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Shuffle className="h-4 w-4" strokeWidth={1.8} />
              Shuffle and draw
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </section>
        </div>
      ) : null}

      {stage === "draw" ? (
        <section className="panel space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-foreground">
              Next position:{" "}
              <span className="text-primary">
                {activeSpread.positions[picked.length]?.title}
              </span>{" "}
              — {activeSpread.positions[picked.length]?.prompt}
            </p>
            <button
              type="button"
              onClick={beginShuffle}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <Shuffle className="h-3.5 w-3.5" strokeWidth={1.7} />
              Reshuffle
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {deckPool.map((card, index) => {
              const isPicked = picked.some((p) => p.key === card.key);
              return (
                <button
                  key={card.key}
                  type="button"
                  disabled={isPicked}
                  onClick={() => handlePickCard(index)}
                  className={`transition-transform duration-200 ${
                    isPicked
                      ? "opacity-40"
                      : "hover:-translate-y-1 focus-visible:-translate-y-1"
                  }`}
                >
                  <TarotCard
                    card={card}
                    faceDown={!isPicked}
                    gilded={gildedBacks}
                    size="full"
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-muted-foreground">
            <span className="tabular-nums">
              {picked.length} of {activeSpread.count} selected
            </span>
            <button
              type="button"
              onClick={resetReading}
              className="hover:text-foreground"
            >
              Cancel reading
            </button>
          </div>
        </section>
      ) : null}

      {stage === "result" && savedReading ? (
        <div className="space-y-6 animate-rise">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {picked.map((card, index) => (
              <article
                key={`${card.key}-${index}`}
                className="panel flex flex-col gap-4 p-5"
              >
                <div className="flex items-start gap-4">
                  <TarotCard card={card} size="sm" gilded={gildedBacks} />
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs text-primary">{card.position}</p>
                    <h2 className="font-display text-lg leading-snug text-foreground">
                      {card.name}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {card.reversed ? "Reversed" : "Upright"}
                    </p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-foreground">
                  {card.reversed ? card.reversedMeaning : card.upright}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
              </article>
            ))}
          </div>

          {reward?.card || reward?.points || reward?.tired ? (
            <section className="panel space-y-4 p-6">
              {reward.card ? <RewardNote reward={reward.card} /> : null}
              {reward.points > 0 ? (
                <p className="flex items-center gap-2 text-xs text-primary">
                  <Sparkles className="h-4 w-4" strokeWidth={1.7} />
                  +{reward.points} bond points earned with your bonded deck.
                </p>
              ) : null}
              {reward.tired ? (
                <p className="text-xs text-muted-foreground">
                  Your bonded deck is low on energy. Recharge it in Collection to keep earning bond points.
                </p>
              ) : null}
            </section>
          ) : null}

          <section className="panel space-y-4 border-primary/35 p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="eyebrow tabular-nums">
                  {gypsyUsedToday
                    ? "Daily AI reading · 1 of 1 used today"
                    : "Daily AI reading · 1 available today"}
                </p>
                <h2 className="font-display text-2xl text-foreground">
                  Gypsy AI interpretation
                </h2>
                <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
                  {gypsyUsedToday
                    ? "Your single daily Gypsy AI interpretation has been used today. Return tomorrow for a fresh reading, or continue exploring with the offline guide."
                    : "Combines a seeded daily lens, traditional card pairings and domain rules, and live interpretation into one coherent reading."}
                </p>
              </div>
              {gypsyUsedToday ? (
                <button
                  type="button"
                  onClick={() => navigate("/mentor")}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  Open offline guide
                </button>
              ) : (
                <button
                  type="button"
                  disabled={gypsyLoading}
                  onClick={() => void handleGypsyReading()}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {gypsyLoading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />
                      Weaving reading...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
                      Claim daily reading
                    </>
                  )}
                </button>
              )}
            </div>

            {gypsyError ? (
              <p className="text-xs leading-relaxed text-accent">{gypsyError}</p>
            ) : null}

            {dailyGypsy ? (
              <div className="space-y-4 rounded-2xl border border-primary/20 bg-white/[0.03] p-5">
                <p className="text-xs text-primary">
                  {dailyGypsy.pipeline.toneLens} lens ·{" "}
                  {dailyGypsy.pipeline.dominantElement} ·{" "}
                  {dailyGypsy.pipeline.stageSummary} ·{" "}
                  {dailyGypsy.pipeline.reversalPattern}
                </p>
                <div className="whitespace-pre-line text-sm leading-relaxed text-foreground">
                  {dailyGypsy.reply}
                </div>
                {dailyGypsy.pipeline.matchedRules.length > 0 ? (
                  <div className="space-y-1.5 border-t border-white/[0.08] pt-3">
                    <p className="text-[11px] font-medium text-muted-foreground">
                      Domain notes that shaped this reading
                    </p>
                    <ul className="space-y-1 text-xs leading-relaxed text-muted-foreground">
                      {dailyGypsy.pipeline.matchedRules.map((rule) => (
                        <li key={rule}>· {rule}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <p className="border-t border-white/[0.08] pt-3 text-[11px] leading-relaxed text-muted-foreground">
                  AI-generated for reflection and entertainment only — not medical, legal, or financial advice. In distress? Call or text 988 (US/Canada) or visit findahelpline.com.
                </p>
              </div>
            ) : null}
          </section>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                navigate(`/mentor?ask=${encodeURIComponent(buildMentorPrompt())}`)
              }
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
            >
              <MessageCircleHeart className="h-4 w-4" strokeWidth={1.7} />
              Ask Gypsy AI
            </button>
            <button
              type="button"
              onClick={() => navigate(`/journal/${savedReading.id}`)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
            >
              <BookOpen className="h-4 w-4" strokeWidth={1.7} />
              Open in journal
            </button>
            <button
              type="button"
              onClick={resetReading}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.8} />
              Draw another
            </button>
          </div>

          <InterpretationsPanel readingId={savedReading.id} />
        </div>
      ) : null}
    </div>
  );
}
