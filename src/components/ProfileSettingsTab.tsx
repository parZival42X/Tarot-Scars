import { useMemo, useRef, useState, type ChangeEvent } from "react";
import { Check, Image as ImageIcon, RotateCcw, Upload, X } from "lucide-react";
import {
  APPEARANCE_KEY,
  applyAppearance,
  BACKGROUND_PRESETS,
  DEFAULT_APPEARANCE,
  getAvatarPresets,
  isSafeAvatarSrc,
  processLocalImageFile,
  THEME_PRESETS,
  type AppearanceSettings,
  type BackgroundId,
  type ThemeId,
} from "../lib/appearance";
import { useLocalStorage } from "../lib/storage";
import type { UserProfile } from "../types";

interface ProfileSettingsTabProps {
  profile: UserProfile;
  displayName: string;
  onUpdateProfile: (updater: UserProfile | ((prev: UserProfile) => UserProfile)) => void;
}

export function ProfileSettingsTab({
  profile,
  displayName,
  onUpdateProfile,
}: ProfileSettingsTabProps) {
  const [appearance, setAppearance] = useLocalStorage<AppearanceSettings>(
    APPEARANCE_KEY,
    DEFAULT_APPEARANCE
  );
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [bgError, setBgError] = useState<string | null>(null);
  const [busyAvatar, setBusyAvatar] = useState(false);
  const [busyBg, setBusyBg] = useState(false);

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const bgInputRef = useRef<HTMLInputElement>(null);

  const avatarPresets = useMemo(() => getAvatarPresets(), []);
  const currentAvatar = isSafeAvatarSrc(profile.avatar) ? profile.avatar : null;
  const initial = displayName.trim().charAt(0).toUpperCase() || "G";

  function updateAppearance(patch: Partial<AppearanceSettings>) {
    setAppearance((prev) => {
      const next = { ...prev, ...patch };
      applyAppearance(next);
      return next;
    });
  }

  async function handleAvatarUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setAvatarError(null);
    setBusyAvatar(true);
    try {
      const dataUrl = await processLocalImageFile(file, {
        maxSide: 256,
        squareCrop: true,
        quality: 0.85,
      });
      onUpdateProfile((prev) => ({ ...prev, avatar: dataUrl }));
    } catch (error) {
      setAvatarError(
        error instanceof Error ? error.message : "Could not process avatar image."
      );
    } finally {
      setBusyAvatar(false);
    }
  }

  async function handleBgUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBgError(null);
    setBusyBg(true);
    try {
      const dataUrl = await processLocalImageFile(file, {
        maxSide: 1280,
        squareCrop: false,
        quality: 0.78,
      });
      updateAppearance({ background: "custom", customBg: dataUrl });
    } catch (error) {
      setBgError(
        error instanceof Error
          ? error.message
          : "Could not process background image."
      );
    } finally {
      setBusyBg(false);
    }
  }

  function handleSelectTheme(theme: ThemeId) {
    updateAppearance({ theme });
  }

  function handleSelectBackground(background: BackgroundId) {
    setBgError(null);
    updateAppearance({ background });
  }

  function handleResetAppearance() {
    setBgError(null);
    setAppearance(DEFAULT_APPEARANCE);
    applyAppearance(DEFAULT_APPEARANCE);
  }

  return (
    <div className="space-y-6">
      <section className="panel space-y-5 p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            {currentAvatar ? (
              <img
                src={currentAvatar}
                alt={displayName}
                className="h-16 w-16 shrink-0 rounded-full border border-primary/40 object-cover"
              />
            ) : (
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-primary/35 bg-primary/10 font-display text-2xl text-primary">
                {initial}
              </span>
            )}
            <div className="space-y-1">
              <p className="eyebrow">Profile image</p>
              <h2 className="font-display text-xl text-foreground">
                Personal emblem
              </h2>
              <p className="text-xs text-muted-foreground">
                Stored strictly on this device. Upload your own photo or pick a tarot portrait.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={(e) => void handleAvatarUpload(e)}
              className="sr-only"
              aria-label="Upload profile image"
            />
            <button
              type="button"
              disabled={busyAvatar}
              onClick={() => avatarInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <Upload className="h-3.5 w-3.5" strokeWidth={2} />
              {busyAvatar ? "Processing..." : "Upload photo"}
            </button>
            {currentAvatar ? (
              <button
                type="button"
                onClick={() => onUpdateProfile((prev) => ({ ...prev, avatar: null }))}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                Remove
              </button>
            ) : null}
          </div>
        </div>

        {avatarError ? (
          <p className="text-xs text-accent">{avatarError}</p>
        ) : null}

        <div className="space-y-2 border-t border-white/[0.08] pt-4">
          <p className="text-xs text-muted-foreground">Or choose a preset emblem:</p>
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
            {avatarPresets.map((preset) => {
              const selected = currentAvatar === preset.src;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setAvatarError(null);
                    onUpdateProfile((prev) => ({ ...prev, avatar: preset.src }));
                  }}
                  className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 text-center transition-colors ${
                    selected
                      ? "border-primary/70 bg-primary/15"
                      : "border-white/10 bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]"
                  }`}
                >
                  <img
                    src={preset.src}
                    alt={preset.label}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <span className="truncate text-[10px] text-muted-foreground">
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="panel space-y-5 p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="eyebrow">Color theme</p>
            <h2 className="font-display text-xl text-foreground">
              Choose your palette
            </h2>
            <p className="text-xs text-muted-foreground">
              Themes update panels, highlights, borders, and accents immediately across the app.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAppearance}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
            Reset defaults
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {THEME_PRESETS.map((preset) => {
            const active = appearance.theme === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectTheme(preset.id)}
                className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${
                  active
                    ? "border-primary/70 bg-primary/12"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-display text-base text-foreground">
                      {preset.name}
                    </span>
                    {active ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2.4} />
                    ) : null}
                  </div>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {preset.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-center -space-x-1.5" aria-hidden="true">
                  <span
                    className="h-6 w-6 rounded-full border border-white/20"
                    style={{ backgroundColor: preset.bgHex }}
                  />
                  <span
                    className="h-6 w-6 rounded-full border border-white/20"
                    style={{ backgroundColor: preset.primaryHex }}
                  />
                  <span
                    className="h-6 w-6 rounded-full border border-white/20"
                    style={{ backgroundColor: preset.accentHex }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="panel space-y-5 p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="eyebrow">Background</p>
            <h2 className="font-display text-xl text-foreground">
              Backdrop style
            </h2>
            <p className="text-xs text-muted-foreground">
              Pick an atmospheric pattern or upload your own wallpaper saved locally on this device.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              ref={bgInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={(e) => void handleBgUpload(e)}
              className="sr-only"
              aria-label="Upload custom background image"
            />
            <button
              type="button"
              disabled={busyBg}
              onClick={() => bgInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-primary/40 px-4 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/10 disabled:opacity-50"
            >
              <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.8} />
              {busyBg ? "Processing..." : "Upload wallpaper"}
            </button>
            {appearance.customBg ? (
              <button
                type="button"
                onClick={() =>
                  updateAppearance({ background: "nebula", customBg: null })
                }
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                Remove wallpaper
              </button>
            ) : null}
          </div>
        </div>

        {bgError ? <p className="text-xs text-accent">{bgError}</p> : null}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BACKGROUND_PRESETS.map((bg) => {
            const active = appearance.background === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectBackground(bg.id)}
                className={`flex flex-col gap-2 rounded-2xl border p-3.5 text-left transition-colors ${
                  active
                    ? "border-primary/70 bg-primary/12"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                }`}
              >
                <div
                  className={`relative h-14 w-full overflow-hidden rounded-xl border border-white/10 bg-background ${
                    bg.id === "starfield"
                      ? "bg-starfield"
                      : bg.id === "gray-fog"
                      ? "bg-gray-fog"
                      : bg.id === "sacred-grid"
                      ? "bg-sacred-grid"
                      : ""
                  }`}
                >
                  {bg.id === "nebula" ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(circle at 30% 25%, var(--glow-1), transparent 68%), radial-gradient(circle at 80% 78%, var(--glow-3), transparent 65%)",
                      }}
                    />
                  ) : null}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-sm text-foreground">{bg.name}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {bg.description}
                    </p>
                  </div>
                  {active ? (
                    <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.2} />
                  ) : null}
                </div>
              </button>
            );
          })}

          {appearance.customBg ? (
            <button
              type="button"
              aria-pressed={appearance.background === "custom"}
              onClick={() => handleSelectBackground("custom")}
              className={`flex flex-col gap-2 rounded-2xl border p-3.5 text-left transition-colors ${
                appearance.background === "custom"
                  ? "border-primary/70 bg-primary/12"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
              }`}
            >
              <div className="relative h-14 w-full overflow-hidden rounded-xl border border-white/10">
                <img
                  src={appearance.customBg}
                  alt="Custom wallpaper preview"
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    backgroundColor: `rgba(8, 6, 16, ${appearance.bgDim / 100})`,
                  }}
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-sm text-foreground">
                    Custom wallpaper
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Saved locally on device
                  </p>
                </div>
                {appearance.background === "custom" ? (
                  <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.2} />
                ) : null}
              </div>
            </button>
          ) : null}
        </div>

        {appearance.background === "custom" && appearance.customBg ? (
          <div className="space-y-2 border-t border-white/[0.08] pt-4">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="bg-dim-slider" className="text-foreground">
                Wallpaper dimming for readability
              </label>
              <span className="tabular-nums text-primary">{appearance.bgDim}%</span>
            </div>
            <input
              id="bg-dim-slider"
              type="range"
              min={30}
              max={88}
              step={2}
              value={appearance.bgDim}
              onChange={(e) =>
                updateAppearance({ bgDim: Number(e.target.value) })
              }
              className="w-full accent-[var(--color-primary)]"
            />
          </div>
        ) : null}
      </section>
    </div>
  );
}
