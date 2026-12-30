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
import {
  createLocalAccount,
  deleteLocalAccount,
  listLocalAccounts,
  readLocalCardGains,
  renameLocalAccount,
  saveLocalAccountVault,
  signInLocalAccount,
  type LocalAccountSummary,
  type LocalCardGain,
  type LocalSessionUser,
} from "./localAuth";
import { readStorage } from "./storage";
import type { CollectionState } from "../types";

export type SyncStatus = "idle" | "syncing" | "synced" | "error";

interface AuthContextValue {
  user: User | null;
  localUser: LocalSessionUser | null;
  localAccounts: LocalAccountSummary[];
  localCardGains: LocalCardGain[];
  authReady: boolean;
  syncStatus: SyncStatus;
  authError: string | null;
  cardGains: SavedCardGain[];
  loadingGains: boolean;
  signInWithGoogle: () => Promise<void>;
  registerLocal: (params: {
    username: string;
    password: string;
    importCurrentData: boolean;
  }) => Promise<boolean>;
  signInLocal: (params: { username: string; password: string }) => Promise<boolean>;
  removeLocalAccount: (accountId: string) => void;
  updateLocalDisplayName: (displayName: string) => void;
  clearAuthError: () => void;
  logOut: () => Promise<void>;
  refreshCloudData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [localUser, setLocalUser] = useState<LocalSessionUser | null>(null);
  const [localAccounts, setLocalAccounts] = useState<LocalAccountSummary[]>(() =>
    listLocalAccounts()
  );
  const [localCardGains, setLocalCardGains] = useState<LocalCardGain[]>(() =>
    readLocalCardGains()
  );
  const [authReady, setAuthReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");
  const [authError, setAuthError] = useState<string | null>(null);
  const [cardGains, setCardGains] = useState<SavedCardGain[]>([]);
  const [loadingGains, setLoadingGains] = useState(false);

  const refreshLocalMeta = useCallback(() => {
    setLocalAccounts(listLocalAccounts());
    setLocalCardGains(readLocalCardGains());
  }, []);

  // Keep the unlocked local account's vault snapshot synced when local data changes.
  useEffect(() => {
    const onStoreChange = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: string | null }>).detail;
      const key = detail?.key;
      if (
        key === null ||
        key === "localGains" ||
        key === "localAccounts" ||
        key === "collection" ||
        key === "history" ||
        key === "profile"
      ) {
        if (key === null) {
          setLocalUser(null);
        }
        refreshLocalMeta();
        if (
          localUser &&
          key !== null &&
          (key === "collection" || key === "history" || key === "localGains" || key === "profile")
        ) {
          saveLocalAccountVault(
            localUser.id,
            DEFAULT_COLLECTION,
            localUser.displayName
          );
        }
      }
    };
    window.addEventListener("arcana:store-change", onStoreChange);
    return () => window.removeEventListener("arcana:store-change", onStoreChange);
  }, [localUser, refreshLocalMeta]);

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

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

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

  const registerLocal = useCallback(
    async (params: {
      username: string;
      password: string;
      importCurrentData: boolean;
    }): Promise<boolean> => {
      setAuthError(null);
      try {
        if (localUser) {
          saveLocalAccountVault(
            localUser.id,
            DEFAULT_COLLECTION,
            localUser.displayName
          );
        }
        const created = await createLocalAccount({
          ...params,
          defaultCollection: DEFAULT_COLLECTION,
        });
        setLocalUser(created);
        refreshLocalMeta();
        return true;
      } catch (error) {
        setAuthError(
          error instanceof Error
            ? error.message
            : "Could not create local account."
        );
        return false;
      }
    },
    [localUser, refreshLocalMeta]
  );

  const signInLocal = useCallback(
    async (params: { username: string; password: string }): Promise<boolean> => {
      setAuthError(null);
      try {
        const session = await signInLocalAccount({
          username: params.username,
          password: params.password,
          activeAccountId: localUser?.id ?? null,
          activeDisplayName: localUser?.displayName ?? "",
          defaultCollection: DEFAULT_COLLECTION,
        });
        setLocalUser(session);
        refreshLocalMeta();
        return true;
      } catch (error) {
        setAuthError(
          error instanceof Error
            ? error.message
            : "Unable to sign in locally."
        );
        return false;
      }
    },
    [localUser, refreshLocalMeta]
  );

  const removeLocalAccount = useCallback(
    (accountId: string) => {
      deleteLocalAccount(accountId);
      if (localUser?.id === accountId) {
        setLocalUser(null);
      }
      refreshLocalMeta();
    },
    [localUser, refreshLocalMeta]
  );

  const updateLocalDisplayName = useCallback(
    (displayName: string) => {
      if (!localUser) return;
      const updated = renameLocalAccount(localUser.id, displayName);
      if (updated) {
        setLocalUser(updated);
        saveLocalAccountVault(updated.id, DEFAULT_COLLECTION, updated.displayName);
        refreshLocalMeta();
      }
    },
    [localUser, refreshLocalMeta]
  );

  const logOut = useCallback(async () => {
    setAuthError(null);
    if (localUser) {
      saveLocalAccountVault(
        localUser.id,
        DEFAULT_COLLECTION,
        localUser.displayName
      );
      setLocalUser(null);
    }
    if (auth.currentUser) {
      try {
        await signOut(auth);
      } catch {
        setAuthError("Could not sign out right now. Please try again.");
      }
    }
    setCardGains([]);
    setSyncStatus("idle");
  }, [localUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        localUser,
        localAccounts,
        localCardGains,
        authReady,
        syncStatus,
        authError,
        cardGains,
        loadingGains,
        signInWithGoogle,
        registerLocal,
        signInLocal,
        removeLocalAccount,
        updateLocalDisplayName,
        clearAuthError,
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
