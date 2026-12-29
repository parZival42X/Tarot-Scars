import { useEffect, useMemo, useState } from "react";
import { dateKey } from "../data/cards";
import type { PracticeItem } from "../types";
import { readStorage, useLocalStorage, writeStorage } from "./storage";

const DAILY_CORE_ITEM: PracticeItem = {
  id: "card",
  label: "Pull your daily card",
  detail: "One card, even with no question.",
};

const PRACTICE_POOL: PracticeItem[] = [
  {
    id: "breath",
    label: "Three grounding breaths",
    detail: "Before your first screen of the day.",
  },
  {
    id: "journal",
    label: "One honest line",
    detail: "What you noticed, not what you should feel.",
  },
  {
    id: "outside",
    label: "Ten minutes outside",
    detail: "Walk without a podcast.",
  },
  {
    id: "gratitude",
    label: "Name three good things",
    detail: "Small ones count.",
  },
  {
    id: "release",
    label: "Evening release",
    detail: "Say what you are setting down.",
  },
  {
    id: "study",
    label: "Learn one card",
    detail: "Read its upright and reversed meaning.",
  },
  {
    id: "stillness",
    label: "Five quiet minutes",
    detail: "No input, no output.",
  },
];

const MS_PER_DAY = 86400000;

function getDailyPracticeItems(key: string): PracticeItem[] {
  let hash = 11;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) % 100000;
  }
  return [
    DAILY_CORE_ITEM,
    ...[0, 3, 6].map((offset) => PRACTICE_POOL[(hash + offset) % PRACTICE_POOL.length]),
  ];
}

function keyToUtcMs(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function recordActivity(dayKey: string = dateKey(new Date())): void {
  const current = readStorage<string[]>("activity", []);
  if (!current.includes(dayKey)) {
    writeStorage("activity", [...current, dayKey].slice(-400));
  }
}

export interface StreakStats {
  current: number;
  best: number;
  days: Array<{
    key: string;
    label: string;
    active: boolean;
    isToday: boolean;
  }>;
}

function calculateStreak(activity: string[], now: Date = new Date()): { current: number; best: number } {
  const set = new Set(activity);
  let cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!set.has(dateKey(cursor))) {
    cursor = addDays(cursor, -1);
  }
  let current = 0;
  while (set.has(dateKey(cursor))) {
    current += 1;
    cursor = addDays(cursor, -1);
  }

  const sorted = [...set].sort((a, b) => keyToUtcMs(a) - keyToUtcMs(b));
  let best = 0;
  let run = 0;
  let prevMs: number | null = null;
  for (const key of sorted) {
    const ms = keyToUtcMs(key);
    run = prevMs !== null && ms - prevMs === MS_PER_DAY ? run + 1 : 1;
    best = Math.max(best, run);
    prevMs = ms;
  }

  return { current, best: Math.max(best, current) };
}

function buildWeekDays(activity: string[]) {
  const set = new Set(activity);
  const now = new Date();
  return Array.from({ length: 7 }, (_, index) => {
    const date = addDays(now, index - 6);
    const key = dateKey(date);
    return {
      key,
      label: "SMTWTFS"[date.getDay()],
      active: set.has(key),
      isToday: index === 6,
    };
  });
}

export function useStreak(): StreakStats {
  const [activity] = useLocalStorage<string[]>("activity", []);
  const [stats, setStats] = useState<StreakStats>({ current: 0, best: 0, days: [] });

  useEffect(() => {
    setStats({ ...calculateStreak(activity), days: buildWeekDays(activity) });
  }, [activity]);

  return stats;
}

export function useDailyPractice() {
  const [plans, setPlans] = useLocalStorage<Record<string, string[]>>("plans", {});
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    setToday(dateKey(new Date()));
  }, []);

  const items = useMemo(() => (today ? getDailyPracticeItems(today) : []), [today]);
  const done = (today && plans[today]) || [];
  const progress = items.length > 0 ? done.length / items.length : 0;

  function toggle(itemId: string) {
    if (!today) return;
    const wasDone = done.includes(itemId);
    setPlans((prev) => {
      const next = new Set(prev[today] || []);
      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }
      return { ...prev, [today]: [...next] };
    });
    if (!wasDone) {
      recordActivity(today);
    }
  }

  return { items, done, toggle, progress, ready: Boolean(today) };
}
