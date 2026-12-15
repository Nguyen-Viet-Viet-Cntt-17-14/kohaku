"use client";

import {
  Check,
  Languages,
  Monitor,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
} from "lucide-react";
import { useState } from "react";
import { usePreferences } from "@/context/preferences-context";
import { getUiCopy } from "@/lib/i18n";
import type {
  DensityPreference,
  LanguagePreference,
  ThemePreference,
} from "@/lib/preferences";

export function SettingsPanel() {
  const {
    preferences,
    resolvedTheme,
    hydrated,
    updatePreferences,
    resetPreferences,
  } = usePreferences();
  const [resetNotice, setResetNotice] = useState(false);

  const copy = getUiCopy(preferences.language).settings;

  const languageOptions: {
    id: LanguagePreference;
    label: string;
    description: string;
  }[] = [
    {
      id: "vi",
      label: copy.langViTitle,
      description: copy.langViDesc,
    },
    {
      id: "en",
      label: copy.langEnTitle,
      description: copy.langEnDesc,
    },
  ];

  const themeOptions: {
    id: ThemePreference;
    label: string;
    description: string;
    icon: typeof Sun;
  }[] = [
    {
      id: "light",
      label: copy.themeLight,
      description: copy.themeLightDesc,
      icon: Sun,
    },
    {
      id: "dark",
      label: copy.themeDark,
      description: copy.themeDarkDesc,
      icon: Moon,
    },
    {
      id: "system",
      label: copy.themeSystem,
      description: copy.themeSystemDesc,
      icon: Monitor,
    },
  ];

  const densityOptions: {
    id: DensityPreference;
    label: string;
    description: string;
  }[] = [
    {
      id: "comfortable",
      label: copy.densityComfortable,
      description: copy.densityComfortableDesc,
    },
    {
      id: "compact",
      label: copy.densityCompact,
      description: copy.densityCompactDesc,
    },
  ];

  const themeLabelMap: Record<ThemePreference, string> = {
    light: copy.themeLight,
    dark: copy.themeDark,
    system: copy.themeSystem,
  };

  const densityLabelMap: Record<DensityPreference, string> = {
    comfortable: copy.densityComfortable,
    compact: copy.densityCompact,
  };

  const handleReset = () => {
    resetPreferences();
    setResetNotice(true);
    window.setTimeout(() => setResetNotice(false), 2200);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 kh-section-py sm:px-6">
      <div className="mb-8 max-w-[70ch] space-y-3">
        <h1
          className="font-editorial text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--kh-text)" }}
        >
          {copy.pageTitle}
        </h1>
        <p
          className="text-base leading-relaxed"
          style={{ color: "var(--kh-text-muted)" }}
        >
          {copy.pageSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 kh-grid-gap lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {/* Language Selector */}
          <section
            aria-labelledby="setting-lang-heading"
            className="kh-surface kh-card-pad space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <Languages
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: "var(--kh-accent)" }}
                  aria-hidden="true"
                />
                <div>
                  <h2
                    id="setting-lang-heading"
                    className="text-base font-semibold"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {copy.langHeading}
                  </h2>
                  <p
                    className="mt-0.5 text-sm"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    {copy.langSubtitle}
                  </p>
                </div>
              </div>
              <span
                className="rounded-md px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: "var(--kh-accent-tint)",
                  color: "var(--kh-accent-tint-text)",
                }}
              >
                {copy.langActivePrefix}{" "}
                {preferences.language === "vi"
                  ? copy.langViTitle
                  : copy.langEnTitle}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-labelledby="setting-lang-heading"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {languageOptions.map((option) => {
                const active = preferences.language === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => updatePreferences({ language: option.id })}
                    className="flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? "var(--kh-accent-tint)"
                        : "var(--kh-bg)",
                      borderColor: active
                        ? "var(--kh-accent)"
                        : "var(--kh-border)",
                    }}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className="text-sm font-semibold"
                        style={{ color: "var(--kh-text)" }}
                      >
                        {option.label}
                      </span>
                      {active && (
                        <Check
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--kh-accent-tint-text)" }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {option.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Theme Selector */}
          <section
            aria-labelledby="setting-theme-heading"
            className="kh-surface kh-card-pad space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  id="setting-theme-heading"
                  className="text-base font-semibold"
                  style={{ color: "var(--kh-text)" }}
                >
                  {copy.themeHeading}
                </h2>
                <p
                  className="mt-0.5 text-sm"
                  style={{ color: "var(--kh-text-muted)" }}
                >
                  {copy.themeSubtitle}
                </p>
              </div>
              <span
                className="rounded-md px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: "var(--kh-accent-tint)",
                  color: "var(--kh-accent-tint-text)",
                }}
              >
                {copy.themeActivePrefix}{" "}
                {hydrated && resolvedTheme === "dark"
                  ? copy.themeDark
                  : copy.themeLight}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-labelledby="setting-theme-heading"
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {themeOptions.map((option) => {
                const Icon = option.icon;
                const active = preferences.theme === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => updatePreferences({ theme: option.id })}
                    className="flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? "var(--kh-accent-tint)"
                        : "var(--kh-bg)",
                      borderColor: active
                        ? "var(--kh-accent)"
                        : "var(--kh-border)",
                    }}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Icon
                        className="h-4 w-4"
                        style={{
                          color: active
                            ? "var(--kh-accent-tint-text)"
                            : "var(--kh-text-muted)",
                        }}
                        aria-hidden="true"
                      />
                      {active && (
                        <Check
                          className="h-4 w-4"
                          style={{ color: "var(--kh-accent-tint-text)" }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div>
                      <p
                        className="text-sm font-semibold"
                        style={{ color: "var(--kh-text)" }}
                      >
                        {option.label}
                      </p>
                      <p
                        className="mt-1 text-xs leading-relaxed"
                        style={{ color: "var(--kh-text-muted)" }}
                      >
                        {option.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Density Selector */}
          <section
            aria-labelledby="setting-density-heading"
            className="kh-surface kh-card-pad space-y-4"
          >
            <div>
              <h2
                id="setting-density-heading"
                className="text-base font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {copy.densityHeading}
              </h2>
              <p
                className="mt-0.5 text-sm"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {copy.densitySubtitle}
              </p>
            </div>

            <div
              role="radiogroup"
              aria-labelledby="setting-density-heading"
              className="grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {densityOptions.map((option) => {
                const active = preferences.density === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => updatePreferences({ density: option.id })}
                    className="flex flex-col items-start gap-1.5 rounded-xl border p-4 text-left transition-colors cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? "var(--kh-accent-tint)"
                        : "var(--kh-bg)",
                      borderColor: active
                        ? "var(--kh-accent)"
                        : "var(--kh-border)",
                    }}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className="text-sm font-semibold"
                        style={{ color: "var(--kh-text)" }}
                      >
                        {option.label}
                      </span>
                      {active && (
                        <Check
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--kh-accent-tint-text)" }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {option.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Reduced Motion */}
          <section
            aria-labelledby="setting-motion-heading"
            className="kh-surface kh-card-pad flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles
                  className="h-4 w-4"
                  style={{ color: "var(--kh-accent)" }}
                  aria-hidden="true"
                />
                <h2
                  id="setting-motion-heading"
                  className="text-base font-semibold"
                  style={{ color: "var(--kh-text)" }}
                >
                  {copy.motionHeading}
                </h2>
              </div>
              <p className="text-sm" style={{ color: "var(--kh-text-muted)" }}>
                {copy.motionSubtitle}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={preferences.reducedMotion}
              aria-labelledby="setting-motion-heading"
              onClick={() =>
                updatePreferences({
                  reducedMotion: !preferences.reducedMotion,
                })
              }
              className="inline-flex h-10 shrink-0 items-center gap-2.5 rounded-xl border px-4 text-sm font-medium transition-colors cursor-pointer"
              style={
                preferences.reducedMotion
                  ? {
                      backgroundColor: "var(--kh-accent)",
                      borderColor: "var(--kh-accent)",
                      color: "var(--kh-accent-ink)",
                    }
                  : {
                      backgroundColor: "var(--kh-bg)",
                      borderColor: "var(--kh-border)",
                      color: "var(--kh-text)",
                    }
              }
            >
              <span>
                {preferences.reducedMotion ? copy.motionOn : copy.motionOff}
              </span>
            </button>
          </section>

          {/* Reset */}
          <section
            aria-labelledby="setting-reset-heading"
            className="kh-surface-subtle kh-card-pad flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h2
                id="setting-reset-heading"
                className="text-sm font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {copy.resetHeading}
              </h2>
              <p className="text-xs" style={{ color: "var(--kh-text-muted)" }}>
                {copy.resetSubtitle}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {resetNotice && (
                <span
                  role="status"
                  className="text-xs font-medium"
                  style={{ color: "var(--kh-accent)" }}
                >
                  {copy.resetDone}
                </span>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer"
                style={{
                  backgroundColor: "var(--kh-surface)",
                  borderColor: "var(--kh-border)",
                  color: "var(--kh-text)",
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.resetBtn}</span>
              </button>
            </div>
          </section>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="kh-surface kh-card-pad space-y-4">
            <h2
              className="text-sm font-semibold"
              style={{ color: "var(--kh-text)" }}
            >
              {copy.previewTitle}
            </h2>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--kh-text-muted)" }}
            >
              {copy.previewDesc}
            </p>

            <div className="kh-surface-subtle kh-card-pad space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded px-2 py-0.5 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--kh-accent-tint)",
                    color: "var(--kh-accent-tint-text)",
                  }}
                >
                  {copy.previewBadge}
                </span>
                <span
                  className="text-xs tabular-nums"
                  style={{ color: "var(--kh-text-muted)" }}
                >
                  {densityLabelMap[preferences.density]}
                </span>
              </div>
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {copy.previewCardTitle}
              </p>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {copy.previewCardBody}
              </p>
            </div>

            <dl
              className="space-y-2 border-t pt-3 text-xs"
              style={{ borderColor: "var(--kh-border)" }}
            >
              <div className="flex justify-between">
                <dt style={{ color: "var(--kh-text-muted)" }}>
                  {copy.summaryLang}
                </dt>
                <dd className="font-medium" style={{ color: "var(--kh-text)" }}>
                  {preferences.language === "vi"
                    ? copy.langViTitle
                    : copy.langEnTitle}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt style={{ color: "var(--kh-text-muted)" }}>
                  {copy.summaryTheme}
                </dt>
                <dd className="font-medium" style={{ color: "var(--kh-text)" }}>
                  {themeLabelMap[preferences.theme]}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt style={{ color: "var(--kh-text-muted)" }}>
                  {copy.summaryDensity}
                </dt>
                <dd className="font-medium" style={{ color: "var(--kh-text)" }}>
                  {densityLabelMap[preferences.density]}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt style={{ color: "var(--kh-text-muted)" }}>
                  {copy.summaryMotion}
                </dt>
                <dd className="font-medium" style={{ color: "var(--kh-text)" }}>
                  {preferences.reducedMotion
                    ? copy.motionStatusOn
                    : copy.motionStatusOff}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
