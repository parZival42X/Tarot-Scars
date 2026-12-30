import { useEffect, useState, type FormEvent } from "react";
import { Heart, Trash2 } from "lucide-react";
import { formatRelativeTime } from "../lib/dates";
import { readStorage, useLocalStorage } from "../lib/storage";
import type { CommunityPost, UserProfile } from "../types";

const SEEDED_POSTS: CommunityPost[] = [
  {
    id: "seed-1",
    author: "Luna M.",
    initials: "LM",
    date: "2026-12-24T18:20:00.000Z",
    text: "Drew The Star this morning after a rough week. Sometimes the deck just knows what you needed to hear.",
    likes: 12,
    liked: false,
    mine: false,
  },
  {
    id: "seed-2",
    author: "Rowan",
    initials: "R",
    date: "2026-12-24T09:05:00.000Z",
    text: "The Tower showed up in my Past position. Reading it as permission to let the old plan go instead of fighting it.",
    likes: 8,
    liked: false,
    mine: false,
  },
  {
    id: "seed-3",
    author: "Sage A.",
    initials: "SA",
    date: "2026-12-23T21:40:00.000Z",
    text: "Does anyone else pull the same card for a week straight and then it disappears? Asking for a friend.",
    likes: 15,
    liked: false,
    mine: false,
  },
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function CommunityPage() {
  const [posts, setPosts, ready] = useLocalStorage<CommunityPost[]>(
    "community",
    []
  );
  const [profile] = useLocalStorage<UserProfile>("profile", {
    name: "Guest Reader",
  });
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (ready && readStorage<CommunityPost[] | null>("community", null) === null) {
      setPosts(SEEDED_POSTS);
    }
  }, [ready, setPosts]);

  function handlePublish(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const author = profile.name || "Guest Reader";
    const post: CommunityPost = {
      id: `${Date.now()}`,
      author,
      initials: getInitials(author),
      date: new Date().toISOString(),
      text,
      likes: 0,
      liked: false,
      mine: true,
    };

    setPosts((prev) => [post, ...prev]);
    setDraft("");
  }

  function toggleLike(postId: string) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: Math.max(0, post.likes + (post.liked ? -1 : 1)),
            }
          : post
      )
    );
  }

  function deletePost(postId: string) {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2 animate-rise">
        <p className="eyebrow">Community</p>
        <h1 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
          Shared readings
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Record what the cards brought up today. Sample reflections are included; new posts stay strictly on this device and are not published to other users.
        </p>
      </header>

      <form onSubmit={handlePublish} className="panel space-y-3 p-5">
        <label htmlFor="community-post" className="eyebrow block">
          Share a reflection
        </label>
        <textarea
          id="community-post"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={3}
          placeholder="What did you pull today, and how did it land?"
          className="w-full resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!draft.trim()}
            className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            Post reflection
          </button>
        </div>
      </form>

      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.id} className="panel animate-rise space-y-3 p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-xs font-medium text-primary">
                {post.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {post.author}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatRelativeTime(post.date)}
                  {post.mine ? " · you" : ""}
                </p>
              </div>
              {post.mine ? (
                <button
                  type="button"
                  onClick={() => deletePost(post.id)}
                  aria-label="Delete post"
                  className="text-muted-foreground transition-colors hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                </button>
              ) : null}
            </div>

            <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
              {post.text}
            </p>

            <div className="border-t border-white/[0.06] pt-3">
              <button
                type="button"
                aria-pressed={post.liked}
                onClick={() => toggleLike(post.id)}
                className={`inline-flex items-center gap-1.5 text-xs tabular-nums transition-colors ${
                  post.liked
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${post.liked ? "fill-current" : ""}`}
                  strokeWidth={1.6}
                />
                {post.likes}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
