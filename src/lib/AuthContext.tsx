import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { SavedCardGain } from "./cloudSync";
import type { LocalAuthUser } from "./firebase";
import { DEFAULT_COLLECTION } from "./collection";
import type {
  LocalAccountSummary,
  LocalCardGain,
  LocalSessionUser,
} from "./localAuth";
import {
  createLocalAccount,
  deleteLocalAccount,
  listLocalAccounts,
  readLocalCardGains,
  renameLocalAccount,
  saveLocalAccountVault,
  signInLocalAccount,
} from "./localAuth";
import type { CollectionState } from "../types";

export type SyncStatus = "idle" | "syncing" | "synced" | "error";

interface AuthContextValue {
  user: LocalAuthUser | null;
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
  const [user] = useState<LocalAuthUser | null>(null);
  const [localUser, setLocalUser] = useState<LocalSessionUser | null>(null);
  const [localAccounts, setLocalAccounts] = useState<LocalAccountSummary[]>(() =>
    listLocalAccounts()
  );
  const [localCardGains, setLocalCardGains] = useState<LocalCardGain[]>(() =>
    readLocalCardGains()
  );
  const [authReady] = useState(true);
  const [syncStatus] = useState<SyncStatus>("idle");
  const [authError, setAuthError] = useState<string | null>(null);
  const [cardGains, setCardGains] = useState<SavedCardGain[]>([]);
  const [loadingGains] = useState(false);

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

  const refreshCloudData = useCallback(async () => {
    return;
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError("It's only a placeholder, Google login is not possible.");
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
    setCardGains([]);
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
