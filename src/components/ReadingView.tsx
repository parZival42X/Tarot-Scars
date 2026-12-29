import { useState, type FormEvent } from "react";
import { MessageSquarePlus } from "lucide-react";
import { findCardByName } from "../data/cards";
import { getSpreadById } from "../data/spreads";
import { formatRelativeTime } from "../lib/dates";
import { useLocalStorage } from "../lib/storage";
import type { InterpretationNote, SavedReading, UserProfile } from "../types";
import { TarotCard } from "./TarotCard";

interface ReadingSummaryProps {
  reading: SavedReading;
}

export function ReadingSummary({ reading }: ReadingSummaryProps) {
  const spread = getSpreadById(reading.spreadId);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-3xl leading-tight text-foreground">
          {reading.question || spread.name}
        </h1>
        <p className="text-xs text-muted-foreground">
          {spread.name}
          {reading.focus ? ` · ${reading.focus}` : ""}
          {` · ${reading.cards.length} card${reading.cards.length === 1 ? "" : "s"}`}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reading.cards.map((drawn, index) => {
          const card = findCardByName(drawn.name, reading.deckId);
          const position =
            drawn.position || spread.positions[index]?.title || `Card ${index + 1}`;

          return (
            <article
              key={`${drawn.name}-${index}`}
              className="panel flex flex-col gap-4 p-5"
            >
              <div className="flex items-start gap-4">
                <TarotCard
                  card={{
                    ...(card || { name: drawn.name, numeral: "", glyph: "star" }),
                    reversed: drawn.reversed,
                  }}
                  size="sm"
                />
                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-primary">{position}</p>
                  <h2 className="font-display text-lg leading-snug text-foreground">
                    {drawn.name}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {drawn.reversed ? "Reversed" : "Upright"}
                  </p>
                </div>
              </div>
              {card ? (
                <div className="space-y-2 text-sm leading-relaxed">
                  <p className="text-foreground">
                    {drawn.reversed ? card.reversedMeaning : card.upright}
                  </p>
                  <p className="text-xs text-muted-foreground">{card.description}</p>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}

interface InterpretationsPanelProps {
  readingId: string;
}

export function InterpretationsPanel({ readingId }: InterpretationsPanelProps) {
  const [notesByReading, setNotesByReading] = useLocalStorage<
    Record<string, InterpretationNote[]>
  >("interpretations", {});
  const [profile] = useLocalStorage<UserProfile>("profile", {
    name: "Guest Reader",
  });
  const [draft, setDraft] = useState("");

  const notes = notesByReading[readingId] || [];

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const note: InterpretationNote = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      author: profile.name || "Guest Reader",
      date: new Date().toISOString(),
      text,
    };

    setNotesByReading((prev) => ({
      ...prev,
      [readingId]: [note, ...(prev[readingId] || [])],
    }));
    setDraft("");
  }

  return (
    <section className="panel space-y-5 p-6">
      <div className="space-y-1">
        <p className="eyebrow">Reflection</p>
        <h2 className="font-display text-xl text-foreground">Interpretations</h2>
      </div>

      {notes.length > 0 ? (
        <ul className="space-y-3">
          {notes.map((note) => (
            <li
              key={note.id}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
            >
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                {note.text}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {note.author} · {formatRelativeTime(note.date)}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          No reflections saved yet. Write down what stood out from this spread.
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <label htmlFor={`note-${readingId}`} className="sr-only">
          Add your interpretation
        </label>
        <textarea
          id={`note-${readingId}`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={3}
          placeholder="What do these cards say to you?"
          className="w-full resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-40"
        >
          <MessageSquarePlus className="h-3.5 w-3.5" strokeWidth={1.8} />
          Add interpretation
        </button>
      </form>
    </section>
  );
}
