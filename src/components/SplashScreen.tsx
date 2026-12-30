import { useEffect, useState } from "react";

const SESSION_KEY = "arcana:splash-seen";
const DISPLAY_MS = 2400;
const FADE_MS = 350;

export function SplashScreen({ onDone }: { onDone?: () => void } = {}) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return !window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      return true;
    }
  });
  const [fading, setFading] = useState(false);

  const dismiss = () => {
    setFading(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, FADE_MS);
  };

  useEffect(() => {
    if (!visible) {
      onDone?.();
      return;
    }
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(dismiss, prefersReduced ? 600 : DISPLAY_MS);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  const splashSrc = `${import.meta.env.BASE_URL}assets/aistudio/terot-scars-splash_63dac714.gif`;

  return (
    <div
      role="dialog"
      aria-label="Tarot Scars welcome screen"
      onClick={dismiss}
      className={`fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[#15112b] transition-opacity duration-300 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <img
        src={splashSrc}
        alt="Tarot Scars — Draw a card. Find your question."
        className="h-full max-h-[100dvh] w-auto max-w-full object-contain"
      />
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          dismiss();
        }}
        className="absolute bottom-6 right-6 rounded-full border border-[#e3c88b]/30 bg-[#15112b]/80 px-4 py-2 text-xs font-medium text-[#e3c88b] transition-colors hover:bg-[#e3c88b]/10"
      >
        Skip
      </button>
    </div>
  );
}
