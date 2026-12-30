import { useEffect, type ReactNode } from "react";
import { BookOpen, Compass, Home, Sparkles, User, Users } from "lucide-react";
import {
  APPEARANCE_KEY,
  applyAppearance,
  DEFAULT_APPEARANCE,
  isSafeAvatarSrc,
  type AppearanceSettings,
} from "../lib/appearance";
import { useAuth } from "../lib/AuthContext";
import { useLocalStorage } from "../lib/storage";
import type { UserProfile } from "../types";

interface LayoutProps {
  currentPath: string;
  navigate: (to: string) => void;
  children: ReactNode;
}

const DESKTOP_NAV = [
  { to: "/", label: "Home" },
  { to: "/reading", label: "Reading" },
  { to: "/cards", label: "Cards" },
  { to: "/pathways", label: "Pathways" },
  { to: "/community", label: "Community" },
  { to: "/profile", label: "Profile" },
];

const MOBILE_NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/reading", label: "Reading", icon: Sparkles },
  { to: "/cards", label: "Cards", icon: BookOpen },
  { to: "/pathways", label: "Pathways", icon: Compass },
  { to: "/community", label: "Community", icon: Users },
  { to: "/profile", label: "Profile", icon: User },
];

export function Layout({ currentPath, navigate, children }: LayoutProps) {
  const { user, localUser } = useAuth();
  const [profile] = useLocalStorage<UserProfile>("profile", {
    name: "Guest Reader",
  });
  const [appearance] = useLocalStorage<AppearanceSettings>(
    APPEARANCE_KEY,
    DEFAULT_APPEARANCE
  );

  useEffect(() => {
    applyAppearance(appearance);
  }, [appearance]);

  const activeAvatar =
    user?.photoURL ||
    (isSafeAvatarSrc(profile?.avatar) ? profile.avatar : null);
  const bgKind =
    appearance.background === "custom" && !appearance.customBg
      ? "nebula"
      : appearance.background;

  const isActive = (to: string) =>
    to === "/" ? currentPath === "/" : currentPath.startsWith(to);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {bgKind === "custom" && appearance.customBg ? (
          <>
            <img
              src={appearance.customBg}
              alt=""
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: `rgba(8, 6, 16, ${Math.min(0.88, Math.max(0.3, appearance.bgDim / 100))})`,
              }}
            />
          </>
        ) : bgKind === "starfield" ? (
          <>
            <div className="bg-starfield absolute inset-0" />
            <div
              className="absolute -top-44 left-1/2 h-[30rem] w-[52rem] -translate-x-1/2 rounded-full blur-[150px]"
              style={{ background: "var(--glow-1)" }}
            />
          </>
        ) : bgKind === "gray-fog" ? (
          <>
            <div className="bg-gray-fog absolute inset-0" />
            <div
              className="absolute bottom-[-8rem] right-[-6rem] h-[22rem] w-[22rem] rounded-full blur-[130px]"
              style={{ background: "var(--glow-3)" }}
            />
          </>
        ) : bgKind === "sacred-grid" ? (
          <>
            <div className="bg-sacred-grid absolute inset-0" />
            <div
              className="absolute -top-40 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full blur-[150px]"
              style={{ background: "var(--glow-1)" }}
            />
          </>
        ) : bgKind === "nebula" ? (
          <>
            <div
              className="absolute -top-44 left-1/2 h-[32rem] w-[52rem] -translate-x-1/2 rounded-full blur-[140px]"
              style={{ background: "var(--glow-1)" }}
            />
            <div
              className="absolute top-[38%] left-[-10rem] h-[24rem] w-[24rem] rounded-full blur-[130px]"
              style={{ background: "var(--glow-2)" }}
            />
            <div
              className="absolute bottom-[-8rem] right-[-6rem] h-[24rem] w-[24rem] rounded-full blur-[120px]"
              style={{ background: "var(--glow-3)" }}
            />
          </>
        ) : null}
      </div>

      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
            className="whitespace-nowrap shrink-0 font-display text-xl tracking-wide text-foreground transition-colors hover:text-primary"
          >
            Tarot Scars
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {DESKTOP_NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <a
                  key={item.to}
                  href={`#${item.to}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.to);
                  }}
                  className={`whitespace-nowrap shrink-0 border-b pb-0.5 text-sm transition-colors ${
                    active
                      ? "border-primary text-foreground"
                      : "border-transparent text-muted-foreground hover:border-white/25 hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="hidden whitespace-nowrap items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-white/[0.05] sm:inline-flex"
            >
              {activeAvatar ? (
                <img
                  src={activeAvatar}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="h-5 w-5 rounded-full object-cover"
                />
              ) : null}
              <span>
                {user
                  ? user.displayName?.split(" ")[0] || "Account"
                  : localUser
                  ? localUser.displayName.split(" ")[0] || "Local"
                  : "Sign in"}
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate("/reading")}
              className="whitespace-nowrap shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Draw Card
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 pb-28 pt-8 sm:px-8 md:pb-16 md:pt-11">
        {children}
      </main>

      <footer className="mx-auto max-w-6xl space-y-4 border-t border-white/[0.07] px-5 pb-24 pt-7 text-xs text-muted-foreground sm:px-8 md:pb-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p>Tarot Scars — Local-first tarot journal and deck archive.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#/yes-no"
              onClick={(e) => {
                e.preventDefault();
                navigate("/yes-no");
              }}
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              Yes / No
            </a>
            <a
              href="#/mentor"
              onClick={(e) => {
                e.preventDefault();
                navigate("/mentor");
              }}
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              Gypsy AI
            </a>
            <a
              href="#/profile/lore"
              onClick={(e) => {
                e.preventDefault();
                navigate("/profile/lore");
              }}
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              Lore archive
            </a>
            <a
              href="#/profile/collection"
              onClick={(e) => {
                e.preventDefault();
                navigate("/profile/collection");
              }}
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              Collection
            </a>
            <a
              href="#/profile?tab=settings"
              onClick={(e) => {
                e.preventDefault();
                navigate("/profile?tab=settings");
              }}
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              Settings
            </a>
            <a
              href="#/profile?tab=contact"
              onClick={(e) => {
                e.preventDefault();
                navigate("/profile?tab=contact");
              }}
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              Contact us
            </a>
          </div>
        </div>
        <div className="max-w-4xl space-y-1.5 border-t border-white/[0.05] pt-3 text-[11px] leading-relaxed text-muted-foreground/80">
          <p>
            Legal notice: This app is not affiliated with the creators of THE LORD OF THE MYSTERIES franchise and is in no way making profit on this app. It is a fun build concept and is not remaking anyone&apos;s current or past projects. Made strictly with AI and edited from similar services (2025). Independent build — not affiliated with, endorsed by, or subject to Google Play or Apple App Store curation or product rights.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Copyright (c) 2026 Steven Thorpe. All rights reserved.</span>
            <a
              href="#/legal"
              onClick={(e) => {
                e.preventDefault();
                navigate("/legal");
              }}
              className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-foreground"
            >
              Permissions &amp; local laws
            </a>
            <a
              href="#/legal?tab=store"
              onClick={(e) => {
                e.preventDefault();
                navigate("/legal?tab=store");
              }}
              className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-foreground"
            >
              Store privacy forms
            </a>
            <a
              href="#/legal?tab=eula"
              onClick={(e) => {
                e.preventDefault();
                navigate("/legal?tab=eula");
              }}
              className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-foreground"
            >
              Terms / EULA
            </a>
            <a
              href="#/legal?tab=mit"
              onClick={(e) => {
                e.preventDefault();
                navigate("/legal?tab=mit");
              }}
              className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-foreground"
            >
              MIT notices
            </a>
            <a
              href={`${import.meta.env.BASE_URL}privacy.html`}
              className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-foreground"
            >
              Privacy Policy
            </a>
            <a
              href={`${import.meta.env.BASE_URL}terms.html`}
              className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-foreground"
            >
              Terms (HTML)
            </a>
          </p>
        </div>
      </footer>

      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-white/10 bg-card/95 px-1 backdrop-blur-xl md:hidden"
      >
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.to);
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => navigate(item.to)}
              className={`flex min-h-[44px] flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium transition-colors ${
                active ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.7} />
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
