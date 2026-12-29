import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { DeckPicker } from "../components/DeckPicker";
import { getMentorReply, MENTOR_SUGGESTIONS } from "../lib/mentor";
import { useLocalStorage } from "../lib/storage";
import type { DeckId, MentorMessage } from "../types";

interface MentorPageProps {
  initialAsk?: string;
  navigate: (to: string) => void;
}

export function MentorPage({ initialAsk = "", navigate }: MentorPageProps) {
  const [deckId, setDeckId] = useLocalStorage<DeckId>("deck", "rws");
  const [messages, setMessages] = useLocalStorage<MentorMessage[]>(
    "mentorChat",
    []
  );
  const [input, setInput] = useState(initialAsk);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInput(initialAsk);
  }, [initialAsk]);

  useEffect(() => {
    if (messages.length > 0) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages]);

  function sendPrompt(rawText: string) {
    const text = rawText.trim();
    if (!text) return;

    const userMsg: MentorMessage = {
      id: `${Date.now()}-u`,
      role: "user",
      content: text,
    };
    const replyMsg: MentorMessage = {
      id: `${Date.now()}-a`,
      role: "assistant",
      content: getMentorReply(text, deckId),
    };

    setMessages((prev) => [...prev, userMsg, replyMsg].slice(-60));
    setInput("");
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    sendPrompt(input);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2 animate-rise">
        <button
          type="button"
          onClick={() => navigate("/reading")}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
          Back to reading
        </button>
        <p className="eyebrow">Guidance</p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          Tarot mentor
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          A quiet guide built directly from this app&apos;s own Major Arcana meanings. Everything runs locally and never leaves your device.
        </p>
      </header>

      <DeckPicker value={deckId} onChange={setDeckId} showBlurb={false} />

      <div className="panel space-y-4 p-5 sm:p-6">
        {messages.length === 0 ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-sm leading-relaxed text-foreground">
              Welcome. Name a card that is on your mind, or share the cards you drew, and I&apos;ll explain what they mean.
            </div>
            <div className="flex flex-wrap gap-2">
              {MENTOR_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendPrompt(suggestion)}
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
              onClick={() => setMessages([])}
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
          <div ref={endRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 border-t border-white/[0.08] pt-4"
        >
          <label htmlFor="mentor-input" className="sr-only">
            Ask about a card
          </label>
          <textarea
            id="mentor-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={2}
            placeholder="Ask about The Moon, Strength reversed, or paste a reading…"
            className="flex-1 resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
          />
          <button
            type="submit"
            disabled={!input.trim()}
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
