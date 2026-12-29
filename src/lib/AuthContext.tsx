import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  fetchCardGainsHistory,
  syncCollectionOnSignIn,
  type SavedCardGain,
} from "./cloudSync";
import { auth, googleProvider } from "./firebase";
import { DEFAULT_COLLECTION } from "./collection";
import { readStorage } from "./storage";
import type { CollectionState } from "../types";

export type SyncStatus = "idle" | "syncing" | "synced" | "error";

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  syncStatus: SyncStatus;
  authError: string | null;
  cardGains: SavedCardGain[];
  loadingGains: boolean;
  signInWithGoogle: () => Promise<void>;
  logOut: () => Promise<void>;
  refreshCloudData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [authError, setAuthError] = useState<string | null>(null);
  const [cardGains, setCardGains] = useState<SavedCardGain[]>([]);
  const [loadingGains, setLoadingGains] = useState(false);

  const loadGains = useCallback(async () => {
    if (!auth.currentUser) {
      setCardGains([]);
      return;
    }
    setLoadingGains(true);
    try {
      const items = await fetchCardGainsHistory(50);
      setCardGains(items);
    } catch {
      // Errors are logged via handleFirestoreError
    } finally {
      setLoadingGains(false);
    }
  }, []);

  const refreshCloudData = useCallback(async () => {
    if (!auth.currentUser) return;
    setSyncStatus("syncing");
    setAuthError(null);
    try {
      const localState = {
        ...DEFAULT_COLLECTION,
        ...readStorage<CollectionState>("collection", DEFAULT_COLLECTION),
      };
      await syncCollectionOnSignIn(localState);
      await loadGains();
      setSyncStatus("synced");
    } catch {
      setSyncStatus("error");
      setAuthError("Could not sync with cloud right now. Your cards are still saved locally.");
    }
  }, [loadGains]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void (async () => {
          setSyncStatus("syncing");
          setAuthError(null);
          try {
            const localState = {
              ...DEFAULT_COLLECTION,
              ...readStorage<CollectionState>("collection", DEFAULT_COLLECTION),
            };
            await syncCollectionOnSignIn(localState);
            await loadGains();
            setSyncStatus("synced");
          } catch {
            setSyncStatus("error");
          }
        })();
      } else {
        setCardGains([]);
        setSyncStatus("idle");
      }
    });
    return unsubscribe;
  }, [loadGains]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const message =
        error instanceof Error && error.message.includes("popup-closed")
          ? "Sign-in was canceled."
          : "Unable to sign in with Google right now. Please try again.";
      setAuthError(message);
    }
  }, []);

  const logOut = useCallback(async () => {
    setAuthError(null);
    try {
      await signOut(auth);
      setCardGains([]);
      setSyncStatus("idle");
    } catch {
      setAuthError("Could not sign out right now. Please try again.");
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        syncStatus,
        authError,
        cardGains,
        loadingGains,
        signInWithGoogle,
        logOut,
        refreshCloudData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
