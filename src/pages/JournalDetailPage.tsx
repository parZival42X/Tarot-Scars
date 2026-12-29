import { ArrowLeft } from "lucide-react";
import { InterpretationsPanel, ReadingSummary } from "../components/ReadingView";
import { formatLongDate } from "../lib/dates";
import { useLocalStorage } from "../lib/storage";
import type { SavedReading } from "../types";

interface JournalDetailPageProps {
  readingId: string;
  navigate: (to: string) => void;
}

export function JournalDetailPage({
  readingId,
  navigate,
}: JournalDetailPageProps) {
  const [history, , ready] = useLocalStorage<SavedReading[]>("history", []);
  const reading = history.find((item) => item.id === readingId);

  if (!ready) {
    return <div className="panel h-40 animate-shimmer" />;
  }

  if (!reading) {
    return (
      <div className="space-y-4">
        <p className="eyebrow">Journal</p>
        <h1 className="font-display text-3xl text-foreground">
          This reading isn&apos;t here
        </h1>
        <p className="text-sm text-muted-foreground">
          It may have been cleared from this device.
        </p>
        <button
          type="button"
          onClick={() => navigate("/reading")}
          className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Start a new reading
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <header className="space-y-2">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
          Back to dashboard
        </button>
        <p className="eyebrow">Journal · {formatLongDate(reading.date)}</p>
      </header>

      <ReadingSummary reading={reading} />
      <InterpretationsPanel readingId={reading.id} />
    </div>
  );
}
