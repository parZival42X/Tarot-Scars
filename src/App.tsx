import { useCallback, useEffect, useRef, useState } from "react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Layout } from "./components/Layout";
import { LegalConsentModal } from "./components/LegalConsentModal";
import {
  PATHWAYS_GIF_SRC,
  PathwaysTransition,
} from "./components/PathwaysTransition";
import { SplashScreen } from "./components/SplashScreen";
import { AuthProvider } from "./lib/AuthContext";
import { recordAppOpened } from "./lib/collection";
import { CardsPage } from "./pages/CardsPage";
import { CollectionPage } from "./pages/CollectionPage";
import { CommunityPage } from "./pages/CommunityPage";
import { DeckDetailPage } from "./pages/DeckDetailPage";
import { DeckInterviewPage } from "./pages/DeckInterviewPage";
import { HomePage } from "./pages/HomePage";
import { JournalDetailPage } from "./pages/JournalDetailPage";
import { LegalPage } from "./pages/LegalPage";
import { LoreDetailPage } from "./pages/LoreDetailPage";
import { LorePage } from "./pages/LorePage";
import { MentorPage } from "./pages/MentorPage";
import { PathwaysPage } from "./pages/PathwaysPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ReadingPage } from "./pages/ReadingPage";
import { YesNoPage } from "./pages/YesNoPage";
import type { DeckId } from "./types";

interface ParsedRoute {
  path: string;
  query: URLSearchParams;
}

function parseHashRoute(): ParsedRoute {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [rawPath, rawSearch = ""] = raw.split("?");
  const normalized = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  const path = normalized.length > 1 ? normalized.replace(/\/+$/, "") : "/";
  return { path, query: new URLSearchParams(rawSearch) };
}

function isDeckId(value: string): value is DeckId {
  return (
    value === "rws" ||
    value === "marseille" ||
    value === "thoth" ||
    value === "blasphemy"
  );
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() => parseHashRoute());
  const [pathwaysActivation, setPathwaysActivation] = useState<number | null>(
    null
  );
  const [splashDone, setSplashDone] = useState(false);
  const [forceConsentOpen, setForceConsentOpen] = useState(false);
  const activationSeqRef = useRef(0);

  useEffect(() => {
    recordAppOpened();
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const preload = new Image();
      preload.src = PATHWAYS_GIF_SRC;
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const closePathwaysTransition = useCallback(() => {
    setPathwaysActivation(null);
  }, []);

  const handleSplashDone = useCallback(() => {
    setSplashDone(true);
  }, []);

  const handleReopenConsent = useCallback(() => {
    setForceConsentOpen(true);
  }, []);

  const handleCloseForcedConsent = useCallback(() => {
    setForceConsentOpen(false);
  }, []);

  const navigate = useCallback((to: string) => {
    const target = to.startsWith("/") ? to : `/${to}`;
    const [targetPath] = target.split("?");
    if (targetPath === "/pathways" || targetPath === "/pathways/") {
      activationSeqRef.current += 1;
      setPathwaysActivation(activationSeqRef.current);
    }
    if (window.location.hash === `#${target}`) {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0 });
      return;
    }
    window.location.hash = target;
  }, []);

  function renderPage() {
    const { path, query } = route;

    if (path === "/") return <HomePage navigate={navigate} />;
    if (path === "/reading") return <ReadingPage navigate={navigate} />;
    if (path === "/yes-no") return <YesNoPage navigate={navigate} />;
    if (path === "/cards") return <CardsPage navigate={navigate} />;
    if (path === "/pathways") return <PathwaysPage navigate={navigate} />;
    if (path === "/community") return <CommunityPage />;
    if (path === "/mentor") {
      return (
        <MentorPage initialAsk={query.get("ask") || ""} navigate={navigate} />
      );
    }
    if (path === "/profile") {
      return (
        <ProfilePage initialTab={query.get("tab")} navigate={navigate} />
      );
    }
    if (path === "/legal") {
      return (
        <LegalPage
          initialTab={query.get("tab")}
          navigate={navigate}
          onReopenConsent={handleReopenConsent}
        />
      );
    }
    if (path === "/profile/collection") {
      return <CollectionPage navigate={navigate} />;
    }
    if (path === "/profile/lore") {
      return <LorePage navigate={navigate} />;
    }

    const journalMatch = path.match(/^\/journal\/([^/]+)$/);
    if (journalMatch) {
      return (
        <JournalDetailPage
          readingId={decodeURIComponent(journalMatch[1])}
          navigate={navigate}
        />
      );
    }

    const interviewMatch = path.match(/^\/profile\/collection\/([^/]+)\/interview$/);
    if (interviewMatch && isDeckId(interviewMatch[1])) {
      return <DeckInterviewPage deckId={interviewMatch[1]} navigate={navigate} />;
    }

    const deckMatch = path.match(/^\/profile\/collection\/([^/]+)$/);
    if (deckMatch && isDeckId(deckMatch[1])) {
      return <DeckDetailPage deckId={deckMatch[1]} navigate={navigate} />;
    }

    const loreMatch = path.match(/^\/profile\/lore\/([^/]+)$/);
    if (loreMatch) {
      return (
        <LoreDetailPage
          loreId={decodeURIComponent(loreMatch[1])}
          navigate={navigate}
        />
      );
    }

    return (
      <div className="space-y-4">
        <p className="eyebrow">Not found</p>
        <h1 className="font-display text-3xl text-foreground">
          That page isn&apos;t in the deck
        </h1>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground"
        >
          Return home
        </button>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <AuthProvider>
        <SplashScreen onDone={handleSplashDone} />
        <LegalConsentModal
          ready={splashDone}
          suppressed={route.path === "/legal"}
          forceOpen={forceConsentOpen}
          onCloseForced={handleCloseForcedConsent}
          navigate={navigate}
        />
        {pathwaysActivation !== null ? (
          <PathwaysTransition
            key={pathwaysActivation}
            activationId={pathwaysActivation}
            onComplete={closePathwaysTransition}
          />
        ) : null}
        <Layout currentPath={route.path} navigate={navigate}>
          {renderPage()}
        </Layout>
      </AuthProvider>
    </ErrorBoundary>
  );
}
