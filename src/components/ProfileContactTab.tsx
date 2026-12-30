import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Send, Shield } from "lucide-react";

interface ProfileContactTabProps {
  navigate: (to: string) => void;
}

const CREATOR_NAME = "Steven Thorpe";
const CREATOR_EMAIL = "Steven.Thorpe.94@gmail.com";

export function ProfileContactTab({ navigate }: ProfileContactTabProps) {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("Tarot Scars Feedback");
  const [message, setMessage] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CREATOR_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted context
    }
  }

  function handleComposeSubmit(event: FormEvent) {
    event.preventDefault();
    const mailtoUrl = `mailto:${CREATOR_EMAIL}?subject=${encodeURIComponent(
      subject.trim() || "Tarot Scars Inquiry"
    )}&body=${encodeURIComponent(message.trim())}`;
    window.location.href = mailtoUrl;
  }

  return (
    <div className="space-y-6">
      <section className="panel space-y-5 p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/35 bg-primary/10 font-display text-xl text-primary">
              ST
            </span>
            <div className="space-y-1">
              <p className="eyebrow">Creator &amp; maintainer</p>
              <h2 className="font-display text-2xl text-foreground">
                {CREATOR_NAME}
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Independent creator of Tarot Scars — a non-profit, local-first tarot journal and deck archive.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
          <div className="space-y-1 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Direct email
            </p>
            <a
              href={`mailto:${CREATOR_EMAIL}`}
              className="inline-flex items-center gap-2 break-all text-sm font-medium text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:decoration-primary"
            >
              <Mail className="h-4 w-4 shrink-0" strokeWidth={1.7} />
              {CREATOR_EMAIL}
            </a>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-white/[0.06]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.7} />
                    Copy email
                  </>
                )}
              </button>
              <a
                href={`mailto:${CREATOR_EMAIL}`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.8} />
                Open email app
              </a>
            </div>
          </div>

          <div className="space-y-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 text-xs leading-relaxed text-muted-foreground">
            <p className="text-[11px] font-medium uppercase tracking-wider text-foreground">
              What you can contact us about
            </p>
            <ul className="space-y-1">
              <li>· Bug reports, display issues, or Android APK feedback</li>
              <li>· Feature suggestions, deck notes, or accessibility feedback</li>
              <li>· Copyright, licensing, or takedown inquiries</li>
              <li>· Questions about local-only data and privacy practices</li>
            </ul>
          </div>
        </div>
      </section>

      <form
        onSubmit={handleComposeSubmit}
        className="panel space-y-4 p-6 sm:p-7"
      >
        <div className="space-y-1">
          <p className="eyebrow">Send a message</p>
          <h2 className="font-display text-xl text-foreground">
            Draft an email locally
          </h2>
          <p className="text-xs text-muted-foreground">
            Nothing is sent through our servers. Submitting opens a prefilled draft in your device&apos;s email app.
          </p>
        </div>

        <div className="space-y-3">
          <div className="space-y-1">
            <label
              htmlFor="contact-subject"
              className="block text-xs text-muted-foreground"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              maxLength={120}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary/50"
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="contact-message"
              className="block text-xs text-muted-foreground"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              maxLength={2000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share feedback, report an issue, or send a legal/licensing question..."
              className="w-full resize-none rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Send className="h-3.5 w-3.5" strokeWidth={1.8} />
            Open in email app
          </button>
          <button
            type="button"
            onClick={() => navigate("/legal")}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <Shield className="h-3.5 w-3.5 text-primary" strokeWidth={1.7} />
            Legal, Privacy &amp; Permissions
          </button>
        </div>
      </form>
    </div>
  );
}
