"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_PREFERENCES,
  readStoredPreferences,
  resolveTheme,
  STORAGE_KEY,
  writeStoredPreferences,
  type KohakuPreferences,
} from "@/lib/preferences";

interface PreferencesContextValue {
  preferences: KohakuPreferences;
  resolvedTheme: "light" | "dark";
  hydrated: boolean;
  updatePreferences: (patch: Partial<KohakuPreferences>) => void;
  resetPreferences: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const listeners = new Set<() => void>();
let cachedPreferences: KohakuPreferences | null = null;

function notifyPreferenceListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribePreferences(listener: () => void): () => void {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedPreferences = readStoredPreferences();
      notifyPreferenceListeners();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getPreferencesSnapshot(): KohakuPreferences {
  if (cachedPreferences === null) {
    cachedPreferences = readStoredPreferences();
  }
  return cachedPreferences;
}

function getServerPreferencesSnapshot(): KohakuPreferences {
  return DEFAULT_PREFERENCES;
}

function subscribeSystemDark(listener: () => void): () => void {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getSystemDarkSnapshot(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getServerSystemDarkSnapshot(): boolean {
  return false;
}

const emptySubscribe = () => () => {};

function applyPreferencesToDocument(
  preferences: KohakuPreferences,
  resolvedTheme: "light" | "dark",
) {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.documentElement;
  root.lang = preferences.language;
  root.setAttribute("data-lang", preferences.language);
  root.setAttribute("data-theme", resolvedTheme);
  root.classList.toggle("dark", resolvedTheme === "dark");
  root.setAttribute("data-density", preferences.density);
  root.setAttribute(
    "data-motion",
    preferences.reducedMotion ? "reduced" : "full",
  );
  root.style.colorScheme = resolvedTheme;
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const preferences = useSyncExternalStore(
    subscribePreferences,
    getPreferencesSnapshot,
    getServerPreferencesSnapshot,
  );
  const systemPrefersDark = useSyncExternalStore(
    subscribeSystemDark,
    getSystemDarkSnapshot,
    getServerSystemDarkSnapshot,
  );
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const resolvedTheme = useMemo(
    () => resolveTheme(preferences.theme, systemPrefersDark),
    [preferences.theme, systemPrefersDark],
  );

  useEffect(() => {
    applyPreferencesToDocument(preferences, resolvedTheme);
  }, [preferences, resolvedTheme]);

  const updatePreferences = useCallback(
    (patch: Partial<KohakuPreferences>) => {
      const current = getPreferencesSnapshot();
      const next: KohakuPreferences = { ...current, ...patch };
      cachedPreferences = next;
      writeStoredPreferences(next);
      notifyPreferenceListeners();
    },
    [],
  );

  const resetPreferences = useCallback(() => {
    cachedPreferences = DEFAULT_PREFERENCES;
    writeStoredPreferences(DEFAULT_PREFERENCES);
    notifyPreferenceListeners();
  }, []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      preferences,
      resolvedTheme,
      hydrated,
      updatePreferences,
      resetPreferences,
    }),
    [preferences, resolvedTheme, hydrated, updatePreferences, resetPreferences],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error("usePreferences must be used within a PreferencesProvider");
  }
  return context;
}
