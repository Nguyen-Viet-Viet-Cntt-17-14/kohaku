"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FolderTree,
  Globe,
  Plug,
  Terminal,
} from "lucide-react";
import { usePreferences } from "@/context/preferences-context";
import { getUiCopy } from "@/lib/i18n";

export function GuideContent() {
  const { preferences } = usePreferences();
  const lang = preferences.language;
  const gCopy = getUiCopy(lang).guide;

  const platformPaths = [
    {
      platform: "Antigravity",
      projectPath: ".agents/skills/<slug>/",
      globalPath: "~/.gemini/config/skills/<slug>/",
      mcpPath: "~/.gemini/config/mcp_config.json",
    },
    {
      platform: "Claude Code",
      projectPath: ".claude/skills/<slug>/",
      globalPath: "~/.claude/skills/<slug>/",
      mcpPath: gCopy.claudeMcpNote,
    },
    {
      platform: "Cursor / Windsurf / Codex",
      projectPath: ".agents/skills/<slug>/",
      globalPath: "~/.agents/skills/<slug>/",
      mcpPath: gCopy.cursorMcpNote,
    },
  ] as const;

  return (
    <div className="mx-auto max-w-4xl px-4 kh-section-py sm:px-6">
      <div className="mb-10 max-w-[70ch] space-y-3">
        <h1
          className="font-editorial text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--kh-text)" }}
        >
          {gCopy.pageTitle}
        </h1>
        <p
          className="text-base leading-relaxed"
          style={{ color: "var(--kh-text-muted)" }}
        >
          {gCopy.pageSubtitle}
        </p>
      </div>

      <div className="space-y-10">
        <section aria-labelledby="guide-anatomy" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <FolderTree
              className="h-5 w-5"
              style={{ color: "var(--kh-accent)" }}
              aria-hidden="true"
            />
            <h2
              id="guide-anatomy"
              className="font-editorial text-2xl font-semibold"
              style={{ color: "var(--kh-text)" }}
            >
              {gCopy.anatomyTitle}
            </h2>
          </div>

          <div className="kh-surface kh-card-pad space-y-4">
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--kh-text-muted)" }}
            >
              {gCopy.anatomyIntroPrefix}{" "}
              <code className="font-mono text-xs">&lt;slug&gt;.zip</code>
              {gCopy.anatomyIntroSuffix}
            </p>
            <pre
              className="kh-surface-subtle overflow-x-auto p-4 font-mono text-xs leading-relaxed"
              style={{ color: "var(--kh-text)" }}
            >
              <code>{gCopy.anatomyTree}</code>
            </pre>
          </div>
        </section>

        <section aria-labelledby="guide-paths" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Terminal
              className="h-5 w-5"
              style={{ color: "var(--kh-accent)" }}
              aria-hidden="true"
            />
            <h2
              id="guide-paths"
              className="font-editorial text-2xl font-semibold"
              style={{ color: "var(--kh-text)" }}
            >
              {gCopy.pathsTitle}
            </h2>
          </div>

          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--kh-text-muted)" }}
          >
            {gCopy.pathsIntro}
          </p>

          <div
            className="overflow-x-auto rounded-2xl border"
            style={{
              backgroundColor: "var(--kh-surface)",
              borderColor: "var(--kh-border)",
            }}
          >
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr
                  className="border-b"
                  style={{
                    backgroundColor: "var(--kh-surface-subtle)",
                    borderColor: "var(--kh-border)",
                  }}
                >
                  <th
                    className="px-3 py-2.5 font-semibold"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {gCopy.colPlatform}
                  </th>
                  <th
                    className="px-3 py-2.5 font-semibold"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {gCopy.colProject}
                  </th>
                  <th
                    className="px-3 py-2.5 font-semibold"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {gCopy.colGlobal}
                  </th>
                  <th
                    className="px-3 py-2.5 font-semibold"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {gCopy.colMcp}
                  </th>
                </tr>
              </thead>
              <tbody
                className="divide-y"
                style={{ borderColor: "var(--kh-border)" }}
              >
                {platformPaths.map((row) => (
                  <tr
                    key={row.platform}
                    style={{ borderColor: "var(--kh-border)" }}
                  >
                    <td
                      className="px-3 py-2.5 font-medium"
                      style={{ color: "var(--kh-text)" }}
                    >
                      {row.platform}
                    </td>
                    <td
                      className="px-3 py-2.5 font-mono break-all"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {row.projectPath}
                    </td>
                    <td
                      className="px-3 py-2.5 font-mono break-all"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {row.globalPath}
                    </td>
                    <td
                      className="px-3 py-2.5 font-mono break-all"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {row.mcpPath}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="guide-usage" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <BookOpen
              className="h-5 w-5"
              style={{ color: "var(--kh-accent)" }}
              aria-hidden="true"
            />
            <h2
              id="guide-usage"
              className="font-editorial text-2xl font-semibold"
              style={{ color: "var(--kh-text)" }}
            >
              {gCopy.usageTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 kh-grid-gap md:grid-cols-2">
            <div className="kh-surface kh-card-pad space-y-2.5">
              <div className="flex items-center gap-2">
                <Globe
                  className="h-4 w-4"
                  style={{ color: "var(--kh-accent)" }}
                  aria-hidden="true"
                />
                <h3
                  className="text-base font-semibold"
                  style={{ color: "var(--kh-text)" }}
                >
                  {gCopy.usageCard1Title}
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {gCopy.usageCard1TextBefore}{" "}
                <Link
                  href="/tools"
                  className="font-medium underline"
                  style={{ color: "var(--kh-accent)" }}
                >
                  {gCopy.usageCard1Link}
                </Link>{" "}
                {gCopy.usageCard1TextAfter}
              </p>
            </div>

            <div className="kh-surface kh-card-pad space-y-2.5">
              <div className="flex items-center gap-2">
                <Plug
                  className="h-4 w-4"
                  style={{ color: "var(--kh-accent)" }}
                  aria-hidden="true"
                />
                <h3
                  className="text-base font-semibold"
                  style={{ color: "var(--kh-text)" }}
                >
                  {gCopy.usageCard2Title}
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {gCopy.usageCard2TextBefore}{" "}
                <Link
                  href="/skills"
                  className="font-medium underline"
                  style={{ color: "var(--kh-accent)" }}
                >
                  {gCopy.usageCard2Highlight}
                </Link>{" "}
                {gCopy.usageCard2TextBetween}{" "}
                <Link
                  href="/tools"
                  className="font-medium underline"
                  style={{ color: "var(--kh-accent)" }}
                >
                  {gCopy.usageCard2Link}
                </Link>
                {gCopy.usageCard2TextAfter}
              </p>
            </div>
          </div>
        </section>

        <section className="kh-surface-subtle kh-card-pad flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2
              className="text-base font-semibold"
              style={{ color: "var(--kh-text)" }}
            >
              {gCopy.readyTitle}
            </h2>
            <p className="text-sm" style={{ color: "var(--kh-text-muted)" }}>
              {gCopy.readySubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/skills"
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: "var(--kh-accent)",
                color: "var(--kh-accent-ink)",
              }}
            >
              <span>{gCopy.readyPrimary}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium"
              style={{
                backgroundColor: "var(--kh-surface)",
                borderColor: "var(--kh-border)",
                color: "var(--kh-text)",
              }}
            >
              <span>{gCopy.readySecondary}</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
