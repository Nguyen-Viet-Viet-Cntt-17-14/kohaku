"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Download,
  FileText,
  FolderArchive,
  Globe,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { DownloadTextButton } from "@/components/download-text-button";
import { SkillInstallTabs } from "@/components/skill-install-tabs";
import { usePreferences } from "@/context/preferences-context";
import { getCollectionLabel, getDomainLabel } from "@/data/catalog";
import type { FullSkillItem } from "@/data/catalog-server";
import { formatMsg, getUiCopy } from "@/lib/i18n";

type DetailMode = "agent" | "web-ai";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function SkillDetailContent({ skill }: { skill: FullSkillItem }) {
  const { preferences } = usePreferences();
  const lang = preferences.language;
  const copy = getUiCopy(lang);
  const dCopy = copy.skillDetail;

  const [mode, setMode] = useState<DetailMode>("agent");

  const whenToUse = lang === "vi" ? skill.whenToUseVi : skill.whenToUseEn;
  const summary = lang === "vi" ? skill.summaryVi : skill.summaryEn;
  const notFor = lang === "vi" ? skill.notForVi : skill.notForEn;
  const benefits = lang === "vi" ? skill.benefitsVi : skill.benefitsEn;
  const mechanism = lang === "vi" ? skill.mechanismVi : skill.mechanismEn;
  const slashCommand = formatMsg(dCopy.invokeTemplate, { slug: skill.slug });

  const isBuiltin = skill.availability === "antigravity-builtin";
  const isInstallableAg = skill.availability === "antigravity-installable";

  return (
    <div className="mx-auto max-w-4xl px-4 kh-section-py sm:px-6">
      <div className="mb-6">
        <Link
          href="/skills"
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:underline"
          style={{ color: "var(--kh-text-muted)" }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{dCopy.backToLibrary}</span>
        </Link>
      </div>

      <article className="space-y-8">
        {/* Header */}
        <header
          className="space-y-5 border-b pb-7"
          style={{ borderColor: "var(--kh-border)" }}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium"
              style={{
                backgroundColor: "var(--kh-accent-tint)",
                color: "var(--kh-accent-tint-text)",
              }}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{getDomainLabel(skill.domain, lang)}</span>
            </span>

            {isBuiltin && (
              <span
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium"
                style={{
                  borderColor: "var(--kh-border)",
                  color: "var(--kh-text)",
                }}
              >
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.common.antigravityBuiltinBadge}</span>
              </span>
            )}

            {isInstallableAg && (
              <span
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium"
                style={{
                  borderColor: "var(--kh-border)",
                  color: "var(--kh-text)",
                }}
              >
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.common.antigravityInstallBadge}</span>
              </span>
            )}

            {skill.webAiReady && (
              <span
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-medium"
                style={{
                  borderColor: "var(--kh-border)",
                  color: "var(--kh-text)",
                }}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.common.webAiBadge}</span>
              </span>
            )}

            <span
              className="rounded-md border px-2.5 py-1 font-medium"
              style={{
                borderColor: "var(--kh-border)",
                color: "var(--kh-text-muted)",
              }}
            >
              {getCollectionLabel(skill.collection, lang)}
            </span>

            {skill.plugin && (
              <span
                className="font-mono"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {dCopy.pluginPrefix} {skill.plugin}
              </span>
            )}
          </div>

          <div className="space-y-2">
            <h1
              className="font-editorial text-3xl font-semibold tracking-tight sm:text-4xl"
              style={{ color: "var(--kh-text)" }}
            >
              {skill.title}
            </h1>
            <p
              className="font-mono text-sm"
              style={{ color: "var(--kh-accent)" }}
            >
              /{skill.slug}
            </p>
          </div>

          <p
            className="max-w-[70ch] text-base leading-relaxed"
            style={{ color: "var(--kh-text-muted)" }}
          >
            {whenToUse || summary}
          </p>

          {isBuiltin ? (
            <div className="kh-surface-subtle kh-card-pad space-y-1.5">
              <p
                className="text-sm font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {dCopy.builtinNoticeTitle}
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {dCopy.builtinNoticeDesc}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {isInstallableAg && (
                <p
                  className="text-xs font-medium"
                  style={{ color: "var(--kh-text-muted)" }}
                >
                  {dCopy.antigravityInstallNotice}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {skill.zipUrl && (
                  <a
                    href={skill.zipUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors"
                    style={{
                      backgroundColor: "var(--kh-accent)",
                      color: "var(--kh-accent-ink)",
                    }}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {formatMsg(dCopy.downloadPackageBtn, {
                        size: skill.packageSizeKb,
                      })}
                    </span>
                  </a>
                )}

                <CopyButton
                  text={skill.fullSkillMd}
                  label={dCopy.copySkillMd}
                  copiedLabel={dCopy.copiedSkillMd}
                />

                <DownloadTextButton
                  content={skill.fullSkillMd}
                  filename={`${skill.slug}-SKILL.md`}
                  label={dCopy.downloadRawMd}
                />
              </div>
            </div>
          )}
        </header>

        {/* Benefits & Mechanism (Always shown for every skill) */}
        <section
          aria-labelledby="insights-heading"
          className="grid grid-cols-1 kh-grid-gap md:grid-cols-2"
        >
          <div className="kh-surface kh-card-pad space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4"
                style={{ color: "var(--kh-accent)" }}
                aria-hidden="true"
              />
              <h2
                id="insights-heading"
                className="text-base font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {dCopy.benefitsHeading}
              </h2>
            </div>
            <ul
              className="list-disc space-y-2 pl-5 text-sm leading-relaxed"
              style={{ color: "var(--kh-text-muted)" }}
            >
              {benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="kh-surface kh-card-pad space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles
                className="h-4 w-4"
                style={{ color: "var(--kh-accent)" }}
                aria-hidden="true"
              />
              <h2
                className="text-base font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {dCopy.mechanismHeading}
              </h2>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--kh-text-muted)" }}
            >
              {mechanism}
            </p>
          </div>
        </section>

        {/* Mode Switcher if Web AI Edition exists */}
        {!isBuiltin && skill.webAiReady && skill.webAiPrompt && (
          <div
            role="tablist"
            aria-label={dCopy.modeTabAria}
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              id="mode-tab-agent"
              aria-selected={mode === "agent"}
              aria-controls="mode-panel-agent"
              onClick={() => setMode("agent")}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
              style={
                mode === "agent"
                  ? {
                      backgroundColor: "var(--kh-accent)",
                      borderColor: "var(--kh-accent)",
                      color: "var(--kh-accent-ink)",
                    }
                  : {
                      backgroundColor: "var(--kh-surface)",
                      borderColor: "var(--kh-border)",
                      color: "var(--kh-text)",
                    }
              }
            >
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>{dCopy.modeAgentTab}</span>
            </button>

            <button
              type="button"
              role="tab"
              id="mode-tab-web-ai"
              aria-selected={mode === "web-ai"}
              aria-controls="mode-panel-web-ai"
              onClick={() => setMode("web-ai")}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer"
              style={
                mode === "web-ai"
                  ? {
                      backgroundColor: "var(--kh-accent)",
                      borderColor: "var(--kh-accent)",
                      color: "var(--kh-accent-ink)",
                    }
                  : {
                      backgroundColor: "var(--kh-surface)",
                      borderColor: "var(--kh-border)",
                      color: "var(--kh-text)",
                    }
              }
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{dCopy.modeWebAiTab}</span>
            </button>
          </div>
        )}

        {/* Usage & Triggers (shown in Built-in mode OR Agent mode) */}
        {(isBuiltin || mode === "agent") && (
          <div
            role={
              !isBuiltin && skill.webAiReady ? "tabpanel" : undefined
            }
            id="mode-panel-agent"
            aria-labelledby={
              !isBuiltin && skill.webAiReady ? "mode-tab-agent" : undefined
            }
            className="space-y-8"
          >
            <section
              aria-labelledby="usage-heading"
              className="kh-surface-subtle kh-card-pad space-y-4"
            >
              <h2
                id="usage-heading"
                className="text-base font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {dCopy.usageHeading}
              </h2>

              <div className="space-y-2 text-sm leading-relaxed">
                <p style={{ color: "var(--kh-text-muted)" }}>
                  <span
                    className="font-medium"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {dCopy.whenToUseLabel}{" "}
                  </span>
                  {whenToUse || summary}
                </p>

                {notFor.length > 0 && (
                  <div className="space-y-1 pt-1">
                    <p
                      className="font-medium"
                      style={{ color: "var(--kh-text)" }}
                    >
                      {dCopy.scopeNotesLabel}
                    </p>
                    <ul
                      className="list-disc space-y-1 pl-5"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {notFor.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="kh-surface space-y-2 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {dCopy.chatInvokeHeading}
                  </span>
                  <CopyButton
                    text={slashCommand}
                    label={dCopy.copyInvokeCmd}
                    copiedLabel={copy.common.copied}
                  />
                </div>
                <pre
                  className="overflow-x-auto font-mono text-xs leading-relaxed"
                  style={{ color: "var(--kh-text)" }}
                >
                  <code>{slashCommand}</code>
                </pre>
              </div>
            </section>

            {/* Downloadable-only Install Tabs, Manifest, and Raw SKILL.md */}
            {!isBuiltin && (
              <>
                <section aria-labelledby="install-guide-heading">
                  <SkillInstallTabs
                    slug={skill.slug}
                    antigravityOnly={isInstallableAg}
                  />
                </section>

                <section aria-labelledby="manifest-heading" className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FolderArchive
                        className="h-4 w-4"
                        style={{ color: "var(--kh-accent)" }}
                        aria-hidden="true"
                      />
                      <h2
                        id="manifest-heading"
                        className="text-base font-semibold"
                        style={{ color: "var(--kh-text)" }}
                      >
                        {formatMsg(dCopy.manifestHeading, {
                          count: skill.files.length,
                        })}
                      </h2>
                    </div>
                    <span
                      className="text-xs tabular-nums"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {formatMsg(dCopy.totalCompressed, {
                        size: skill.packageSizeKb,
                      })}
                    </span>
                  </div>

                  <div
                    className="divide-y overflow-hidden rounded-xl border"
                    style={{
                      backgroundColor: "var(--kh-surface)",
                      borderColor: "var(--kh-border)",
                    }}
                  >
                    {skill.files.map((file) => (
                      <div
                        key={file.path}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                        style={{ borderColor: "var(--kh-border)" }}
                      >
                        <span
                          className="flex items-center gap-2 font-mono break-all"
                          style={{ color: "var(--kh-text)" }}
                        >
                          <FileText
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: "var(--kh-text-muted)" }}
                            aria-hidden="true"
                          />
                          <span>
                            {skill.slug}/{file.path}
                          </span>
                        </span>
                        <span
                          className="shrink-0 tabular-nums"
                          style={{ color: "var(--kh-text-muted)" }}
                        >
                          {formatFileSize(file.sizeBytes)}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                <section aria-labelledby="skill-md-heading" className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2
                      id="skill-md-heading"
                      className="text-base font-semibold"
                      style={{ color: "var(--kh-text)" }}
                    >
                      {dCopy.fullMdHeading}
                    </h2>
                    <CopyButton
                      text={skill.fullSkillMd}
                      label={dCopy.copyAllMd}
                      copiedLabel={copy.common.copied}
                      variant="primary"
                    />
                  </div>

                  <pre
                    className="kh-surface max-h-[34rem] overflow-auto p-5 font-mono text-xs leading-relaxed sm:text-sm"
                    style={{ color: "var(--kh-text)" }}
                  >
                    <code>{skill.fullSkillMd}</code>
                  </pre>
                </section>
              </>
            )}
          </div>
        )}

        {/* Web AI Chat Edition Panel */}
        {!isBuiltin && skill.webAiReady && skill.webAiPrompt && mode === "web-ai" && (
          <div
            role="tabpanel"
            id="mode-panel-web-ai"
            aria-labelledby="mode-tab-web-ai"
            className="space-y-6"
          >
            <section className="kh-surface-subtle kh-card-pad space-y-4">
              <div className="flex items-center gap-2">
                <Globe
                  className="h-4 w-4"
                  style={{ color: "var(--kh-accent)" }}
                  aria-hidden="true"
                />
                <h2
                  className="text-base font-semibold"
                  style={{ color: "var(--kh-text)" }}
                >
                  {dCopy.webAiGuideHeading}
                </h2>
              </div>

              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {dCopy.webAiIntro}
              </p>

              <ol
                className="list-decimal space-y-2 pl-5 text-sm leading-relaxed"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {dCopy.webAiSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <CopyButton
                  text={skill.webAiPrompt}
                  label={dCopy.copyWebAiBtn}
                  copiedLabel={dCopy.copiedWebAiBtn}
                  variant="primary"
                />
                <DownloadTextButton
                  content={skill.webAiPrompt}
                  filename={`${skill.slug}-web-ai.md`}
                  label={dCopy.downloadWebAiBtn}
                />
              </div>
            </section>

            <section className="space-y-3">
              <h3
                className="text-base font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {dCopy.webAiPromptHeading}
              </h3>
              <pre
                className="kh-surface max-h-[34rem] overflow-auto p-5 font-mono text-xs leading-relaxed sm:text-sm"
                style={{ color: "var(--kh-text)" }}
              >
                <code>{skill.webAiPrompt}</code>
              </pre>
            </section>
          </div>
        )}

        {/* Related Skills */}
        {skill.relatedSkills.length > 0 && (
          <section
            aria-labelledby="related-skills-heading"
            className="space-y-4 border-t pt-7"
            style={{ borderColor: "var(--kh-border)" }}
          >
            <h2
              id="related-skills-heading"
              className="font-editorial text-2xl font-semibold"
              style={{ color: "var(--kh-text)" }}
            >
              {dCopy.relatedHeading}
            </h2>

            <div className="grid grid-cols-1 kh-grid-gap md:grid-cols-3">
              {skill.relatedSkills.map((peer) => (
                <article
                  key={peer.slug}
                  className="kh-surface kh-card-pad flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-semibold">
                      <Link
                        href={`/skills/${peer.slug}`}
                        className="hover:underline"
                        style={{ color: "var(--kh-text)" }}
                      >
                        {peer.title}
                      </Link>
                    </h3>
                    <p
                      className="line-clamp-3 text-xs leading-relaxed"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {lang === "vi" ? peer.summaryVi : peer.summaryEn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    {peer.zipUrl ? (
                      <a
                        href={peer.zipUrl}
                        download
                        className="text-xs font-semibold hover:underline"
                        style={{ color: "var(--kh-accent)" }}
                      >
                        {copy.common.downloadZip}
                      </a>
                    ) : (
                      <span
                        className="text-xs"
                        style={{ color: "var(--kh-text-muted)" }}
                      >
                        {copy.common.antigravityBuiltinBadge}
                      </span>
                    )}
                    <Link
                      href={`/skills/${peer.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      <span>{dCopy.viewAction}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
