import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Loader2, Send, Sparkles } from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { DECKS } from "../data/decks";
import {
  checkGypsyDailyStatus,
  getLocalDailyGypsyReading,
  GypsyDailyLimitError,
  isGypsyUsedTodayLocal,
  requestGypsyChatReply,
  type DailyGypsyReading,
} from "../lib/gypsyAi";
import { getMentorReply, MENTOR_SUGGESTIONS } from "../lib/mentor";
import { useLocalStorage } from "../lib/storage";
import type { DeckId, MentorMessage } from "../types";

interface MentorPageProps {
  initialAsk?: string;
  navigate: (to: string) => void;
}

type ReaderMode = "ai" | "offline";

export function MentorPage({ initialAsk = "", navigate }: MentorPageProps) {
  const [deckId, setDeckId] = useLocalStorage<DeckId>("deck", "rws");
  const [messages, setMessages] = useLocalStorage<MentorMessage[]>(
    "mentorChat",
    []
  );
  const [dailyGypsy, setDailyGypsy] = useState<DailyGypsyReading | null>(() =>
    getLocalDailyGypsyReading()
  );
  const [gypsyUsedToday, setGypsyUsedToday] = useState<boolean>(() =>
    isGypsyUsedTodayLocal()
  );
  const [mode, setMode] = useState<ReaderMode>(() =>
    isGypsyUsedTodayLocal() ? "offline" : "ai"
  );
  const [input, setInput] = useState(initialAsk);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const deckName =
    DECKS.find((d) => d.id === deckId)?.name || "Rider-Waite-Smith";

  useEffect(() => {
    setInput(initialAsk);
  }, [initialAsk]);

  useEffect(() => {
    void checkGypsyDailyStatus().then((status) => {
      if (status.usedToday) {
        setGypsyUsedToday(true);
        if (status.reading) {
          setDailyGypsy(status.reading);
        }
        setMode("offline");
      }
    });
  }, []);

  useEffect(() => {
    if (messages.length > 0 || loading) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, loading]);

  async function sendPrompt(rawText: string) {
    const text = rawText.trim();
    if (!text || loading) return;

    setErrorMsg(null);
    const userMsg: MentorMessage = {
      id: `${Date.now()}-u`,
      role: "user",
      content: text,
    };

    if (mode === "offline") {
      const replyMsg: MentorMessage = {
        id: `${Date.now()}-a`,
        role: "assistant",
        content: getMentorReply(text, deckId),
      };
      setMessages((prev) => [...prev, userMsg, replyMsg].slice(-60));
      setInput("");
      return;
    }

    if (gypsyUsedToday) {
      setErrorMsg(
        "You have already claimed today's Gypsy AI interpretation. Switch to Offline guide to keep exploring cards today."
      );
      return;
    }

    setMessages((prev) => [...prev, userMsg].slice(-60));
    setInput("");
    setLoading(true);
    try {
      const record = await requestGypsyChatReply({
        deckName,
        message: text,
      });
      setDailyGypsy(record);
      setGypsyUsedToday(true);
      const replyMsg: MentorMessage = {
        id: `${Date.now()}-a`,
        role: "assistant",
        content: record.reply,
      };
      setMessages((prev) => [...prev, replyMsg].slice(-60));
      setMode("offline");
    } catch (error) {
      if (error instanceof GypsyDailyLimitError) {
        setGypsyUsedToday(true);
        if (error.reading) setDailyGypsy(error.reading);
        setMode("offline");
        setErrorMsg(error.message);
      } else {
        setErrorMsg(
          error instanceof Error
            ? error.message
            : "Gypsy AI could not answer right now. Try switching to Offline guide."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendPrompt(input);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2 animate-rise">
        <button
          type="button"
          onClick={() => navigate("/reading")}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
          Back to reading
        </button>
        <p className="eyebrow tabular-nums">
          {gypsyUsedToday
            ? "Daily AI reading · 1 of 1 used today"
            : "Daily AI reading · 1 available today"}
        </p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          Gypsy AI
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Receive one coherent Gypsy AI interpretation each day—combining a seeded daily lens, Major Arcana domain rules, and live synthesis. Continue anytime with the instant Offline guide.
        </p>
      </header>

      {dailyGypsy ? (
        <section className="panel space-y-3 border-primary/35 p-5 sm:p-6">
          <div className="space-y-1">
            <p className="eyebrow">Today&apos;s saved Gypsy AI interpretation</p>
            <p className="text-xs text-primary">
              {dailyGypsy.pipeline.toneLens} lens ·{" "}
              {dailyGypsy.pipeline.dominantElement} ·{" "}
              {dailyGypsy.pipeline.stageSummary} ·{" "}
              {dailyGypsy.pipeline.reversalPattern}
            </p>
            {dailyGypsy.question ? (
              <p className="text-xs text-muted-foreground">
                Question: &ldquo;{dailyGypsy.question}&rdquo;
              </p>
            ) : null}
          </div>
          <div className="whitespace-pre-line text-sm leading-relaxed text-foreground">
            {dailyGypsy.reply}
          </div>
          {dailyGypsy.pipeline.matchedRules.length > 0 ? (
            <ul className="space-y-1 border-t border-white/[0.08] pt-3 text-xs leading-relaxed text-muted-foreground">
              {dailyGypsy.pipeline.matchedRules.map((rule) => (
                <li key={rule}>· {rule}</li>
              ))}
            </ul>
          ) : null}
          <p className="border-t border-white/[0.08] pt-3 text-[11px] leading-relaxed text-muted-foreground">
            AI-generated for reflection and entertainment only — not medical, legal, or financial advice. In distress? Call or text 988 (US/Canada) or visit findahelpline.com.
          </p>
        </section>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <DeckPicker value={deckId} onChange={setDeckId} showBlurb={false} />

        <div
          role="group"
          aria-label="Reader engine"
          className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1"
        >
          <button
            type="button"
            aria-pressed={mode === "ai"}
            onClick={() => {
              setMode("ai");
              setErrorMsg(null);
            }}
            className={`inline-flex whitespace-nowrap items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              mode === "ai"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
            {gypsyUsedToday ? "Gypsy AI (used)" : "Gypsy AI (1/day)"}
          </button>
          <button
            type="button"
            aria-pressed={mode === "offline"}
            onClick={() => {
              setMode("offline");
              setErrorMsg(null);
            }}
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              mode === "offline"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Offline guide
          </button>
        </div>
      </div>

      <div className="panel space-y-4 p-5 sm:p-6">
        {messages.length === 0 ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-sm leading-relaxed text-foreground">
              {mode === "ai" && !gypsyUsedToday
                ? "Your single daily Gypsy AI interpretation is ready. Ask your question and name any cards you drew, and she will weave them into one grounded reading."
                : "Use the Offline guide anytime to explore Major Arcana meanings, upright cues, and reversed symbolism."}
            </div>
            <div className="flex flex-wrap gap-2">
              {MENTOR_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => void sendPrompt(suggestion)}
                  className="rounded-full border border-primary/35 px-4 py-2 text-xs text-primary transition-colors hover:bg-primary/10"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                setErrorMsg(null);
              }}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Clear chat
            </button>
          </div>
        )}

        <div className="space-y-3" aria-live="polite">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "border border-white/[0.08] bg-white/[0.04] text-foreground"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading ? (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-primary/25 bg-primary/5 px-4 py-3 text-xs text-primary">
                <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />
                Weaving your daily reading...
              </div>
            </div>
          ) : null}
          <div ref={endRef} />
        </div>

        {errorMsg ? (
          <div className="rounded-2xl border border-accent/35 bg-accent/10 px-4 py-3 text-xs leading-relaxed text-foreground">
            {errorMsg}
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 border-t border-white/[0.08] pt-4"
        >
          <label htmlFor="mentor-input" className="sr-only">
            Ask Gypsy AI or the offline guide
          </label>
          <textarea
            id="mentor-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={2}
            maxLength={600}
            placeholder={
              mode === "ai" && !gypsyUsedToday
                ? "Ask your single daily Gypsy AI question (include any cards drawn)…"
                : "Look up The Moon, Strength reversed, or a spread in the Offline guide…"
            }
            className="flex-1 resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading || (mode === "ai" && gypsyUsedToday)}
            aria-label="Send message"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            <Send className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </form>
      </div>
    </div>
  );
}
