import { useCallback, useEffect, useRef, useState } from "react";

interface PathwaysTransitionProps {
  activationId: number;
  onComplete: () => void;
}

const DISPLAY_MS = 1650;
const FADE_MS = 350;

export const PATHWAYS_GIF_SRC = `${import.meta.env.BASE_URL}assets/aistudio/pathways-fog-hall.gif`;
export const PATHWAYS_STATIC_SRC = `${import.meta.env.BASE_URL}assets/aistudio/ep-3-new-fog-world-stuff-was-shown-and-i-am-very-interested-v0-2h192edqc3bf1_20c453af.webp`;

export function PathwaysTransition({
  activationId,
  onComplete,
}: PathwaysTransitionProps) {
  const [fading, setFading] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const dismissedRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  const dismissNow = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    setFading(true);
    doneTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, FADE_MS);
  }, [onComplete]);

  useEffect(() => {
    dismissedRef.current = false;
    setFading(false);
    setImageFailed(false);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);

    fadeTimerRef.current = window.setTimeout(
      dismissNow,
      prefersReduced ? 450 : DISPLAY_MS
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismissNow();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
      if (doneTimerRef.current !== null) {
        window.clearTimeout(doneTimerRef.current);
      }
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activationId, dismissNow]);

  return (
    <div
      role="dialog"
      aria-label="Entering the Pathways"
      onClick={dismissNow}
      className={`fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[#090714] transition-opacity duration-300 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
        {!imageFailed ? (
          <img
            src={reducedMotion ? PATHWAYS_STATIC_SRC : PATHWAYS_GIF_SRC}
            alt="Animated cosmic hall above the gray fog leading to the 22 Pathways"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-[1800ms] ease-out ${
              fading ? "scale-105" : "scale-100"
            }`}
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_center,hsl(220_60%_28%/0.65),hsl(258_38%_8%))]" />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090714]/90 via-transparent to-[#090714]/55"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-14 flex flex-col items-center gap-2 px-6 text-center">
          <p className="eyebrow text-[#e3c88b]/90">Above the gray fog</p>
          <p className="font-display text-3xl tracking-wide text-[#f6f1e6] sm:text-4xl">
            The 22 Pathways
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          dismissNow();
        }}
        className="absolute bottom-6 right-6 whitespace-nowrap rounded-full border border-[#e3c88b]/35 bg-[#0d0a1a]/80 px-4 py-2 text-xs font-medium text-[#e3c88b] transition-colors hover:bg-[#e3c88b]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3c88b]"
      >
        Skip
      </button>
    </div>
  );
}
