import { readStorage } from "./storage";

export const APPEARANCE_KEY = "appearance";

export type ThemeId =
  | "midnight-gilt"
  | "obsidian-crimson"
  | "emerald-fog"
  | "astral-sapphire"
  | "amber-parchment"
  | "rose-velvet";

export type BackgroundId =
  | "nebula"
  | "starfield"
  | "gray-fog"
  | "sacred-grid"
  | "minimal"
  | "custom";

export interface AppearanceSettings {
  theme: ThemeId;
  background: BackgroundId;
  customBg: string | null;
  bgDim: number;
}

export const DEFAULT_APPEARANCE: AppearanceSettings = {
  theme: "midnight-gilt",
  background: "nebula",
  customBg: null,
  bgDim: 62,
};

export interface ThemePreset {
  id: ThemeId;
  name: string;
  description: string;
  bgHex: string;
  primaryHex: string;
  accentHex: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "midnight-gilt",
    name: "Midnight Gilt",
    description: "Deep indigo with antique gold",
    bgHex: "#0f0b17",
    primaryHex: "#d8ae6e",
    accentHex: "#a98fd6",
  },
  {
    id: "obsidian-crimson",
    name: "Obsidian Crimson",
    description: "Charcoal velvet with muted crimson",
    bgHex: "#110a0d",
    primaryHex: "#df6877",
    accentHex: "#d6a77f",
  },
  {
    id: "emerald-fog",
    name: "Emerald Fog",
    description: "Dark forest slate with jade sage",
    bgHex: "#091210",
    primaryHex: "#62c49e",
    accentHex: "#c9b372",
  },
  {
    id: "astral-sapphire",
    name: "Astral Sapphire",
    description: "Midnight ocean with moonlit blue",
    bgHex: "#080f18",
    primaryHex: "#7db8f0",
    accentHex: "#9aa5e6",
  },
  {
    id: "amber-parchment",
    name: "Amber Parchment",
    description: "Warm umber with honey brass",
    bgHex: "#130f0b",
    primaryHex: "#e0a557",
    accentHex: "#c9856e",
  },
  {
    id: "rose-velvet",
    name: "Rose Velvet",
    description: "Dark plum wine with dusty rose",
    bgHex: "#140b12",
    primaryHex: "#e38ea8",
    accentHex: "#d9b990",
  },
];

export interface BackgroundPreset {
  id: Exclude<BackgroundId, "custom">;
  name: string;
  description: string;
}

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  {
    id: "nebula",
    name: "Nebula Glow",
    description: "Soft ambient color blooms",
  },
  {
    id: "starfield",
    name: "Starfield",
    description: "Subtle nocturnal starlight",
  },
  {
    id: "gray-fog",
    name: "Gray Fog",
    description: "Layered astral mist vignette",
  },
  {
    id: "sacred-grid",
    name: "Arcane Grid",
    description: "Fine diagonal filigree lines",
  },
  {
    id: "minimal",
    name: "Quiet Matte",
    description: "Plain solid dark backdrop",
  },
];

export interface AvatarPreset {
  id: string;
  label: string;
  src: string;
}

export function getAvatarPresets(): AvatarPreset[] {
  const base = import.meta.env.BASE_URL || "./";
  return [
    {
      id: "tarot-scars",
      label: "Emblem",
      src: `${base}icons/notification-icon-192.png`,
    },
    {
      id: "fool",
      label: "The Fool",
      src: `${base}lore/rws_fool.jpg`,
    },
    {
      id: "magician",
      label: "Magician",
      src: `${base}lore/rws_magician.jpg`,
    },
    {
      id: "priestess",
      label: "Priestess",
      src: `${base}lore/rws_priestess.jpg`,
    },
    {
      id: "moon",
      label: "The Moon",
      src: `${base}lore/rws_moon.jpg`,
    },
    {
      id: "star",
      label: "The Star",
      src: `${base}lore/rws_star.jpg`,
    },
    {
      id: "sun",
      label: "The Sun",
      src: `${base}lore/rws_sun.jpg`,
    },
    {
      id: "world",
      label: "The World",
      src: `${base}lore/rws_world.jpg`,
    },
  ];
}

export function readAppearance(): AppearanceSettings {
  const stored = readStorage<Partial<AppearanceSettings> | null>(
    APPEARANCE_KEY,
    null
  );
  if (!stored || typeof stored !== "object") return DEFAULT_APPEARANCE;
  const validTheme = THEME_PRESETS.some((t) => t.id === stored.theme)
    ? (stored.theme as ThemeId)
    : DEFAULT_APPEARANCE.theme;
  const validBgIds: BackgroundId[] = [
    "nebula",
    "starfield",
    "gray-fog",
    "sacred-grid",
    "minimal",
    "custom",
  ];
  const validBg = validBgIds.includes(stored.background as BackgroundId)
    ? (stored.background as BackgroundId)
    : DEFAULT_APPEARANCE.background;
  const bgDim =
    typeof stored.bgDim === "number" && Number.isFinite(stored.bgDim)
      ? Math.min(88, Math.max(30, Math.round(stored.bgDim)))
      : DEFAULT_APPEARANCE.bgDim;
  return {
    theme: validTheme,
    background:
      validBg === "custom" && !stored.customBg ? DEFAULT_APPEARANCE.background : validBg,
    customBg:
      typeof stored.customBg === "string" &&
      stored.customBg.startsWith("data:image/")
        ? stored.customBg
        : null,
    bgDim,
  };
}

export function applyAppearance(settings: AppearanceSettings): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.theme = settings.theme;
  root.dataset.bg = settings.background;

  const preset = THEME_PRESETS.find((t) => t.id === settings.theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme && preset) {
    metaTheme.setAttribute("content", preset.bgHex);
  }
}

const ALLOWED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

export async function processLocalImageFile(
  file: File,
  options: { maxSide: number; squareCrop?: boolean; quality?: number }
): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error("Please select a PNG, JPG, WEBP, or GIF image.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Please pick an image smaller than 8 MB.");
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Could not read image file."));
    };
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("That file could not be loaded as an image."));
    el.src = rawDataUrl;
  });

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Image processing is unavailable in this browser.");

  const { maxSide, squareCrop = false, quality = 0.84 } = options;

  if (squareCrop) {
    const side = Math.min(img.width, img.height);
    const sx = (img.width - side) / 2;
    const sy = (img.height - side) / 2;
    const target = Math.min(maxSide, Math.max(96, side));
    canvas.width = target;
    canvas.height = target;
    ctx.drawImage(img, sx, sy, side, side, 0, 0, target, target);
  } else {
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }

  return canvas.toDataURL("image/jpeg", quality);
}

export function isSafeAvatarSrc(src: string | null | undefined): boolean {
  if (!src || typeof src !== "string") return false;
  return (
    src.startsWith("data:image/") ||
    src.startsWith("./") ||
    src.startsWith("/") ||
    src.startsWith("https://")
  );
}
