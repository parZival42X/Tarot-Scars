import { useMemo, useState } from "react";
import { ArrowRight, Check, Flame } from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { TarotCard } from "../components/TarotCard";
import { dateKey, getCardOfTheDay } from "../data/cards";
import { DECKS } from "../data/decks";
import { getSpreadById } from "../data/spreads";
import { useDailyPractice, useStreak } from "../lib/arcana";
import { formatShortDate } from "../lib/dates";
import { useLocalStorage } from "../lib/storage";
import type { DeckId, SavedReading } from "../types";

interface HomePageProps {
  navigate: (to: string) => void;
}

export function HomePage({ navigate }: HomePageProps) {
  const [deckId, setDeckId] = useLocalStorage<DeckId>("deck", "rws");
  const [history] = useLocalStorage<SavedReading[]>("history", []);
  const [revealed, setRevealed] = useState(true);
  const { current, best, days } = useStreak();
  const practice = useDailyPractice();

  const todayKey = useMemo(() => dateKey(new Date()), []);
  const dailyCard = useMemo(
    () => getCardOfTheDay(todayKey, deckId),
    [todayKey, deckId]
  );
  const deckName = DECKS.find((d) => d.id === deckId)?.name || "Rider-Waite-Smith";
  const recentReadings = history.slice(0, 4);

  return (
    <div className="space-y-8">
      <section className="panel animate-rise grid items-stretch gap-8 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="eyebrow">Card of the day · {deckName}</p>
            <h1 className="font-display text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              {revealed ? dailyCard.name : "A quiet ritual, then the day."}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
              {revealed
                ? dailyCard.reversed
                  ? dailyCard.reversedMeaning
                  : dailyCard.upright
                : "Reveal today's card to reflect on its message before setting an intention."}
            </p>
            {revealed ? (
              <p className="text-xs text-muted-foreground">
                Numeral {dailyCard.numeral} ·{" "}
                {dailyCard.reversed ? "Reversed" : "Upright"} ·{" "}
                <button
                  type="button"
                  onClick={() => navigate("/cards")}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  Browse all 22 cards
                </button>
              </p>
            ) : null}
          </div>

          <div className="space-y-5">
            <DeckPicker value={deckId} onChange={setDeckId} showBlurb={false} />
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate("/reading")}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Start a reading
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => navigate("/yes-no")}
                className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-3 text-sm text-primary transition-colors hover:bg-primary/10"
              >
                Yes / No pull
              </button>
              <button
                type="button"
                onClick={() => setRevealed((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-foreground transition-colors hover:bg-white/[0.06]"
              >
                {revealed ? "Turn card down" : "Reveal card"}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            aria-label={revealed ? "Turn card face down" : "Reveal card of the day"}
            className="animate-float rounded-[26px] transition-transform duration-200 hover:scale-[1.02]"
          >
            <TarotCard
              card={dailyCard}
              faceDown={!revealed}
              size="lg"
              className="w-56 sm:w-60"
            />
          </button>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel space-y-5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="eyebrow">Momentum</p>
              <h2 className="font-display text-2xl text-foreground">
                Practice streak
              </h2>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-medium tabular-nums text-primary">
              <Flame className="h-4 w-4" strokeWidth={1.8} />
              <span>{current}</span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {days.map((day) => (
              <div key={day.key} className="space-y-1.5 text-center">
                <div
                  className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full border text-xs transition-colors ${
                    day.active
                      ? "border-primary/60 bg-primary/20 text-primary"
                      : "border-white/10 text-muted-foreground"
                  } ${day.isToday ? "ring-1 ring-primary/50" : ""}`}
                >
                  {day.active ? (
                    <Check className="h-4 w-4" strokeWidth={2} />
                  ) : (
                    day.label
                  )}
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {day.isToday ? "Today" : day.label}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground tabular-nums">
            {current > 0
              ? `Active streak: ${current} day${current === 1 ? "" : "s"} · Longest run: ${best} day${best === 1 ? "" : "s"}.`
              : "Complete any practice step or draw a card to begin your streak."}
          </p>
        </section>

        <section className="panel space-y-5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="eyebrow">Daily ritual</p>
              <h2 className="font-display text-2xl text-foreground">
                Today&apos;s practice
              </h2>
            </div>
            <span className="text-xs tabular-nums text-muted-foreground">
              {practice.done.length} of {practice.items.length} done
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-primary transition-transform duration-300"
              style={{ width: `${practice.progress * 100}%` }}
            />
          </div>

          <ul className="space-y-2">
            {practice.items.map((item) => {
              const checked = practice.done.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={checked}
                    onClick={() => practice.toggle(item.id)}
                    className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                      checked
                        ? "border-primary/35 bg-primary/10"
                        : "border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-white/25 text-transparent"
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-sm font-medium ${
                          checked
                            ? "text-muted-foreground line-through"
                            : "text-foreground"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {item.detail}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {practice.progress === 1 ? (
            <p className="text-xs text-primary">Today is complete. Rest well.</p>
          ) : null}
        </section>
      </div>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="eyebrow">Your journal</p>
            <h2 className="font-display text-2xl text-foreground">
              Recent readings
            </h2>
          </div>
          {history.length > 0 ? (
            <button
              type="button"
              onClick={() => navigate("/reading")}
              className="whitespace-nowrap text-xs font-medium text-primary hover:underline"
            >
              New reading
            </button>
          ) : null}
        </div>

        {recentReadings.length === 0 ? (
          <div className="panel flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-display text-lg text-foreground">
                Your journal is empty
              </p>
              <p className="text-sm text-muted-foreground">
                Name one intention before you draw. Saved spreads stay private on this device.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/reading")}
              className="whitespace-nowrap shrink-0 rounded-full border border-primary/40 px-5 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
            >
              Set an intention
            </button>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {recentReadings.map((reading) => {
              const spread = getSpreadById(reading.spreadId);
              return (
                <li key={reading.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/journal/${reading.id}`)}
                    className="panel flex h-full w-full flex-col justify-between gap-3 p-5 text-left transition-colors hover:bg-white/[0.06]"
                  >
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">
                        {formatShortDate(reading.date)} · {spread.name}
                        {reading.focus ? ` · ${reading.focus}` : ""}
                      </p>
                      <p className="font-display text-lg leading-snug text-foreground">
                        {reading.question || spread.name}
                      </p>
                    </div>
                    <p className="text-xs text-primary">
                      {reading.cards.map((c) => c.name).join(" · ")}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
