import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Flame,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { TarotCard } from "../components/TarotCard";
import { dateKey, findCardByName, getCardOfTheDay } from "../data/cards";
import { DECKS } from "../data/decks";
import { getSpreadById } from "../data/spreads";
import { useDailyPractice, useStreak } from "../lib/arcana";
import { getBlasphemyStatus, useCollection } from "../lib/collection";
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
  const { state: collection } = useCollection();

  const todayKey = useMemo(() => dateKey(new Date()), []);
  const dailyCard = useMemo(
    () => getCardOfTheDay(todayKey, deckId),
    [todayKey, deckId]
  );
  const blasphemy = getBlasphemyStatus(collection, todayKey);
  const deckName =
    DECKS.find((d) => d.id === deckId)?.name || "Rider-Waite-Smith";
  const recentReadings = history.slice(0, 4);

  const quickPaths = [
    {
      to: "/yes-no",
      title: "Yes / No tarot",
      detail: "Quick single-card lean for a binary question.",
      meta: "One-card pull",
      icon: HelpCircle,
    },
    {
      to: "/pathways",
      title: "Pathways quiz",
      detail: "Discover your Lord of the Mysteries Sequence.",
      meta: "22 Pathways",
      icon: Compass,
    },
    {
      to: "/profile/collection/blasphemy",
      title: "Cards of Blasphemy",
      detail: "Unlock one rare card per qualified week.",
      meta: `${blasphemy.unlockedCount} of ${blasphemy.totalCards} unlocked`,
      icon: Sparkles,
    },
    {
      to: "/cards",
      title: "Card gallery",
      detail: "Browse illustrated Major Arcana across four decks.",
      meta: "88 cards",
      icon: BookOpen,
    },
  ];

  return (
    <div className="space-y-9">
      <section className="panel animate-rise relative overflow-hidden p-6 sm:p-9 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[hsl(39_58%_58%/0.12)] blur-[90px]"
        />
        <div className="relative grid items-center gap-9 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col justify-between gap-7">
            <div className="space-y-4">
              <p className="eyebrow">Card of the day · {deckName}</p>
              <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl">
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
                <p className="text-xs tabular-nums text-muted-foreground">
                  Numeral {dailyCard.numeral} ·{" "}
                  {dailyCard.reversed ? "Reversed" : "Upright"}
                  {dailyCard.pathway ? ` · ${dailyCard.pathway}` : ""}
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
                  onClick={() => setRevealed((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm text-foreground transition-colors hover:bg-white/[0.06]"
                >
                  {revealed ? "Turn card down" : "Reveal card"}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center py-2">
            <button
              type="button"
              onClick={() => setRevealed((prev) => !prev)}
              aria-label={
                revealed ? "Turn card face down" : "Reveal card of the day"
              }
              className="animate-float rounded-[26px] transition-transform duration-200 hover:scale-[1.02]"
            >
              <TarotCard
                card={dailyCard}
                faceDown={!revealed}
                size="lg"
                className="w-56 sm:w-64"
              />
            </button>
          </div>
        </div>
      </section>

      <section aria-label="Explore features" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {quickPaths.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => navigate(item.to)}
              className="panel panel-interactive flex h-full flex-col justify-between gap-4 p-5 text-left"
            >
              <div className="space-y-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" strokeWidth={1.7} />
                </span>
                <div className="space-y-1">
                  <h2 className="font-display text-lg leading-snug text-foreground">
                    {item.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
              <p className="text-[11px] font-medium tabular-nums text-primary/90">
                {item.meta}
              </p>
            </button>
          );
        })}
      </section>

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        <section className="panel flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
          <div className="space-y-6">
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
                    className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border text-xs transition-colors ${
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
          </div>

          <div className="space-y-2 border-t border-white/[0.07] pt-4">
            <p className="text-xs leading-relaxed tabular-nums text-muted-foreground">
              {current > 0
                ? `Active streak: ${current} day${current === 1 ? "" : "s"} · Longest run: ${best} day${best === 1 ? "" : "s"}.`
                : "Complete any practice step or draw a card to begin your streak."}
            </p>
            <p className="text-xs tabular-nums text-primary/90">
              Blasphemy progress: {blasphemy.daysIntoCurrentCard} of{" "}
              {blasphemy.daysRequiredPerCard} qualified days toward{" "}
              {blasphemy.nextCardName ? "your next card" : "deck completion"}.
            </p>
          </div>
        </section>

        <section className="panel flex h-full flex-col justify-between gap-5 p-6 sm:p-7">
          <div className="space-y-5">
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
                className="h-full rounded-full bg-primary transition-all duration-200"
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
          </div>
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
          <ul className="grid gap-4 sm:grid-cols-2">
            {recentReadings.map((reading) => {
              const spread = getSpreadById(reading.spreadId);
              const firstCard = reading.cards[0];
              const cardArt = firstCard
                ? findCardByName(firstCard.name, reading.deckId)
                : undefined;
              return (
                <li key={reading.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/journal/${reading.id}`)}
                    className="panel panel-interactive flex h-full w-full items-center gap-4 p-4 text-left"
                  >
                    <TarotCard
                      card={
                        cardArt
                          ? { ...cardArt, reversed: firstCard?.reversed }
                          : undefined
                      }
                      size="sm"
                      className="w-14 shrink-0"
                    />
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <p className="truncate text-xs tabular-nums text-muted-foreground">
                        {formatShortDate(reading.date)} · {spread.name}
                        {reading.focus ? ` · ${reading.focus}` : ""}
                      </p>
                      <p className="line-clamp-2 font-display text-lg leading-snug text-foreground">
                        {reading.question || spread.name}
                      </p>
                      <p className="truncate text-xs text-primary">
                        {reading.cards.map((c) => c.name).join(" · ")}
                      </p>
                    </div>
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
