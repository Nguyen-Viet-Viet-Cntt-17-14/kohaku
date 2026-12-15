export type LanguagePreference = "vi" | "en";
export type ThemePreference = "system" | "light" | "dark";
export type DensityPreference = "comfortable" | "compact";

export interface KohakuPreferences {
  language: LanguagePreference;
  theme: ThemePreference;
  density: DensityPreference;
  reducedMotion: boolean;
}

export const STORAGE_KEY = "kohaku:preferences:v1";

export const DEFAULT_PREFERENCES: KohakuPreferences = {
  language: "vi",
  theme: "system",
  density: "comfortable",
  reducedMotion: false,
};

function isValidLanguage(value: unknown): value is LanguagePreference {
  return value === "vi" || value === "en";
}

function isValidTheme(value: unknown): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

function isValidDensity(value: unknown): value is DensityPreference {
  return value === "comfortable" || value === "compact";
}

export function sanitizePreferences(raw: unknown): KohakuPreferences {
  if (!raw || typeof raw !== "object") {
    return DEFAULT_PREFERENCES;
  }

  const record = raw as Record<string, unknown>;
  return {
    language: isValidLanguage(record.language)
      ? record.language
      : DEFAULT_PREFERENCES.language,
    theme: isValidTheme(record.theme)
      ? record.theme
      : DEFAULT_PREFERENCES.theme,
    density: isValidDensity(record.density)
      ? record.density
      : DEFAULT_PREFERENCES.density,
    reducedMotion:
      typeof record.reducedMotion === "boolean"
        ? record.reducedMotion
        : DEFAULT_PREFERENCES.reducedMotion,
  };
}

export function readStoredPreferences(): KohakuPreferences {
  if (typeof window === "undefined") {
    return DEFAULT_PREFERENCES;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PREFERENCES;
    }
    return sanitizePreferences(JSON.parse(raw));
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function writeStoredPreferences(preferences: KohakuPreferences): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
}

export function resolveTheme(
  preference: ThemePreference,
  prefersDark: boolean,
): "light" | "dark" {
  if (preference === "light" || preference === "dark") {
    return preference;
  }
  return prefersDark ? "dark" : "light";
}
