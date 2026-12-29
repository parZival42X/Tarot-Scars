import { useCallback, useEffect, useRef, useState } from "react";

const PREFIX = "arcana:";
const CHANGE_EVENT = "arcana:store-change";

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { key } }));
  } catch {
    // Storage quota exceeded or disabled
  }
}

export function clearArcanaStorage(): void {
  if (typeof window === "undefined") return;
  Object.keys(window.localStorage)
    .filter((key) => key.startsWith(PREFIX))
    .forEach((key) => window.localStorage.removeItem(key));
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { key: null } }));
}

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (updater: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(initialValue);
  const [ready, setReady] = useState(false);
  const ref = useRef<T>(initialValue);

  useEffect(() => {
    const stored = readStorage<T>(key, initialValue);
    ref.current = stored;
    setValue(stored);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    const handleChange = (event: Event) => {
      const custom = event as CustomEvent<{ key?: string | null }>;
      if (!custom.detail || custom.detail.key === null || custom.detail.key === key) {
        const stored = readStorage<T>(key, initialValue);
        ref.current = stored;
        setValue(stored);
      }
    };
    window.addEventListener(CHANGE_EVENT, handleChange);
    return () => window.removeEventListener(CHANGE_EVENT, handleChange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (updater: T | ((prev: T) => T)) => {
      const next =
        typeof updater === "function"
          ? (updater as (prev: T) => T)(ref.current)
          : updater;
      ref.current = next;
      setValue(next);
      writeStorage(key, next);
    },
    [key]
  );

  return [value, update, ready];
}
