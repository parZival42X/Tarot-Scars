import type { ReactNode } from "react";
import { BookOpen, Compass, Home, Sparkles, User, Users } from "lucide-react";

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
  const isActive = (to: string) =>
    to === "/" ? currentPath === "/" : currentPath.startsWith(to);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-[hsl(268_55%_38%/0.24)] blur-[120px]" />
        <div className="absolute bottom-[-8rem] right-[-6rem] h-[22rem] w-[22rem] rounded-full bg-[hsl(39_65%_50%/0.1)] blur-[110px]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[hsl(258_30%_6%/0.86)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-8 px-5 sm:px-8">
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

          <button
            type="button"
            onClick={() => navigate("/reading")}
            className="whitespace-nowrap shrink-0 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Draw Card
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 pb-28 pt-8 sm:px-8 md:pb-16 md:pt-10">
        {children}
      </main>

      <footer className="mx-auto hidden max-w-5xl items-center justify-between border-t border-white/[0.07] px-8 py-8 text-xs text-muted-foreground md:flex">
        <p>Tarot Scars — Local-first tarot journal and deck archive.</p>
        <div className="flex items-center gap-6">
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
            Tarot mentor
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
        </div>
      </footer>

      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t border-white/10 bg-[hsl(258_28%_8%/0.94)] px-1 backdrop-blur-xl md:hidden"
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
