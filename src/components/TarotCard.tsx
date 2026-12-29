import { useEffect, useState } from "react";
import {
  CircleDot,
  Crown,
  Eye,
  Flame,
  Heart,
  Key,
  Moon,
  Mountain,
  Scale,
  Sparkles,
  Star,
  Sun,
  type LucideIcon,
} from "lucide-react";
import type { CardGlyph, CardVariant, DrawnCard } from "../types";

export const CARD_GLYPHS: Record<CardGlyph, LucideIcon> = {
  sun: Sun,
  moon: Moon,
  star: Star,
  sparkles: Sparkles,
  crown: Crown,
  eye: Eye,
  key: Key,
  flame: Flame,
  mountain: Mountain,
  scale: Scale,
  heart: Heart,
  wheel: CircleDot,
};

interface TarotCardProps {
  card?: Partial<CardVariant & DrawnCard>;
  faceDown?: boolean;
  gilded?: boolean;
  size?: "sm" | "md" | "lg" | "full";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<TarotCardProps["size"]>, string> = {
  sm: "w-20",
  md: "w-28",
  lg: "w-full max-w-[15rem]",
  full: "w-full",
};

export function TarotCard({
  card,
  faceDown = false,
  gilded = false,
  size = "md",
  className = "",
}: TarotCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [card?.image]);

  const Icon = (card?.glyph && CARD_GLYPHS[card.glyph]) || Star;
  const isBlasphemy = card?.tradition === "blasphemy";
  const isThoth = card?.tradition === "thoth";
  const isEngravedBlasphemy =
    isBlasphemy && Boolean(card?.image?.startsWith("/lore/"));
  const imageSrc =
    !faceDown && card?.image && !imageFailed
      ? `${import.meta.env.BASE_URL}${card.image.replace(/^\//, "")}`
      : null;

  return (
    <div
      className={`relative aspect-[2/3] shrink-0 overflow-hidden rounded-[22px] border bg-gradient-to-b shadow-[0_24px_60px_-28px_rgba(0,0,0,0.92)] ${
        gilded
          ? "border-primary/80 from-[hsl(39_46%_28%)] via-[hsl(30_30%_15%)] to-[hsl(258_32%_7%)]"
          : isBlasphemy
          ? "border-[#b88b4a]/70 from-[hsl(348_36%_16%)] via-[hsl(260_30%_11%)] to-[hsl(255_32%_6%)]"
          : "border-primary/25 from-[hsl(264_32%_18%)] via-[hsl(259_28%_12%)] to-[hsl(258_32%_7%)]"
      } ${SIZE_CLASSES[size]} ${className}`}
    >
      {imageSrc ? (
        <>
          <img
            src={imageSrc}
            alt={`${card?.name || "Tarot"} card illustration`}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-200 ${
              card?.reversed ? "rotate-180" : ""
            } ${
              isEngravedBlasphemy
                ? "sepia-[0.42] contrast-110 brightness-[0.82] saturate-[0.9]"
                : isThoth
                ? "saturate-[0.82] contrast-110 brightness-[0.88] hue-rotate-[205deg]"
                : ""
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              isEngravedBlasphemy
                ? "bg-gradient-to-t from-[#190910]/95 via-[#3f1422]/25 to-[#160b14]/60"
                : isThoth
                ? "bg-gradient-to-t from-[#0d0a1f]/95 via-[#2a194a]/20 to-[#110a24]/55"
                : "bg-gradient-to-t from-black/90 via-black/20 to-black/45"
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[6px] rounded-[16px] border border-[#e3c88b]/45"
          />
          <div className="relative flex h-full flex-col items-center justify-between px-2.5 py-3 text-center">
            <span className="text-[10px] tabular-nums tracking-[0.2em] text-[#f3dfb0]">
              {card?.numeral}
            </span>
            <div className="space-y-0.5">
              <p className="font-display text-[13px] leading-tight text-[#fbf4e4]">
                {card?.name}
              </p>
              {card?.reversed ? (
                <p className="text-[10px] text-[#e8a6b5]">Reversed</p>
              ) : null}
            </div>
          </div>
        </>
      ) : (
        <>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${
              isBlasphemy
                ? "bg-[radial-gradient(circle_at_50%_26%,hsl(348_65%_50%/0.22),transparent_60%)]"
                : "bg-[radial-gradient(circle_at_50%_26%,hsl(39_58%_64%/0.2),transparent_58%)]"
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-[7px] rounded-[16px] border ${
              isBlasphemy ? "border-[#d4af6a]/30" : "border-primary/15"
            }`}
          />

          {faceDown ? (
            <div className="relative flex h-full flex-col items-center justify-center gap-3 text-primary/75">
              <Moon className="h-8 w-8 animate-shimmer" strokeWidth={1.1} />
              <span className="text-[10px] tracking-[0.18em]">Tarot Scars</span>
            </div>
          ) : (
            <div className="relative flex h-full flex-col items-center justify-between px-3 py-4 text-center">
              <span className="text-[11px] tabular-nums tracking-[0.18em] text-primary/80">
                {card?.numeral}
              </span>
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full border transition-transform duration-200 ${
                  isBlasphemy
                    ? "border-[#d4af6a]/50 bg-[#7a2335]/20 text-[#f0d399]"
                    : "border-primary/25 bg-primary/5 text-primary"
                } ${card?.reversed ? "rotate-180" : ""}`}
              >
                <Icon className="h-6 w-6" strokeWidth={1.25} />
              </div>
              <div className="space-y-1">
                <p className="font-display text-[13px] leading-tight text-foreground">
                  {card?.name}
                </p>
                {isBlasphemy && card?.pathway ? (
                  <p className="text-[10px] text-primary/80">{card.pathway}</p>
                ) : null}
                {card?.reversed ? (
                  <p className="text-[11px] text-accent">Reversed</p>
                ) : null}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
