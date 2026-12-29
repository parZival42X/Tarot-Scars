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
  const Icon = (card?.glyph && CARD_GLYPHS[card.glyph]) || Star;

  return (
    <div
      className={`relative aspect-[2/3] shrink-0 overflow-hidden rounded-[22px] border bg-gradient-to-b shadow-[0_24px_60px_-28px_rgba(0,0,0,0.92)] ${
        gilded
          ? "border-primary/80 from-[hsl(39_46%_28%)] via-[hsl(30_30%_15%)] to-[hsl(258_32%_7%)]"
          : "border-primary/25 from-[hsl(264_32%_18%)] via-[hsl(259_28%_12%)] to-[hsl(258_32%_7%)]"
      } ${SIZE_CLASSES[size]} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,hsl(39_58%_64%/0.2),transparent_58%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[7px] rounded-[16px] border border-primary/15"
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
            className={`flex h-14 w-14 items-center justify-center rounded-full border border-primary/25 bg-primary/5 text-primary transition-transform duration-200 ${
              card?.reversed ? "rotate-180" : ""
            }`}
          >
            <Icon className="h-6 w-6" strokeWidth={1.25} />
          </div>
          <div className="space-y-1">
            <p className="font-display text-[13px] leading-tight text-foreground">
              {card?.name}
            </p>
            {card?.reversed ? (
              <p className="text-[11px] text-accent">Reversed</p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
