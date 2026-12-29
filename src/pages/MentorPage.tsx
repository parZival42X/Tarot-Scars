import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Loader2, Send, Sparkles } from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { DECKS } from "../data/decks";
import { requestGypsyChatReply } from "../lib/gypsyAi";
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
  const [mode, setMode] = useState<ReaderMode>("ai");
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

    const updatedHistory = [...messages, userMsg].slice(-60);
    setMessages(updatedHistory);
    setInput("");

    if (mode === "offline") {
      const replyMsg: MentorMessage = {
        id: `${Date.now()}-a`,
        role: "assistant",
        content: getMentorReply(text, deckId),
      };
      setMessages((prev) => [...prev, replyMsg].slice(-60));
      return;
    }

    setLoading(true);
    try {
      const replyText = await requestGypsyChatReply({
        deckName,
        message: text,
        messages: messages.slice(-8),
      });
      const replyMsg: MentorMessage = {
        id: `${Date.now()}-a`,
        role: "assistant",
        content: replyText,
      };
      setMessages((prev) => [...prev, replyMsg].slice(-60));
    } catch (error) {
      setErrorMsg(
        error instanceof Error
          ? error.message
          : "Gypsy AI could not answer right now. Try switching to Offline guide."
      );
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
        <p className="eyebrow">
          {mode === "ai" ? "Live AI reading" : "Local card guide"}
        </p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          Gypsy AI
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {mode === "ai"
            ? "Share a question or the cards you pulled for a warm, woven tarot reading powered by the server-side AI service."
            : "Instant offline guidance drawn directly from this app's own Major Arcana meanings—works anywhere without a connection."}
        </p>
      </header>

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
            Gypsy AI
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
              Welcome to the table. Name a card on your mind, share a spread you drew, or ask what pattern is unfolding today.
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
                Gypsy AI is reading the cards...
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
            Ask Gypsy AI about a card or spread
          </label>
          <textarea
            id="mentor-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={2}
            maxLength={600}
            placeholder="Ask Gypsy AI about The Moon, Strength reversed, or paste a spread…"
            className="flex-1 resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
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
