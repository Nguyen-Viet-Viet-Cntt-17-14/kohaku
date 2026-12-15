"use client";

import { Terminal } from "lucide-react";
import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { usePreferences } from "@/context/preferences-context";
import { getUiCopy } from "@/lib/i18n";

type PlatformId = "antigravity" | "claude-code" | "cursor";

interface PlatformGuide {
  id: PlatformId;
  label: string;
  projectDir: string;
  globalDir: string;
  note: string;
  psDest: string;
  unixDest: string;
}

export function SkillInstallTabs({
  slug,
  antigravityOnly = false,
}: {
  slug: string;
  antigravityOnly?: boolean;
}) {
  const { preferences } = usePreferences();
  const lang = preferences.language;
  const copy = getUiCopy(lang).skillDetail;
  const common = getUiCopy(lang).common;

  const [platformId, setPlatformId] = useState<PlatformId>("antigravity");

  const allPlatforms: PlatformGuide[] = [
    {
      id: "antigravity",
      label: "Antigravity",
      projectDir: `.agents/skills/${slug}/`,
      globalDir: `~/.gemini/config/skills/${slug}/`,
      note: copy.platformNotes.antigravity,
      psDest: `.\\.agents\\skills\\`,
      unixDest: `.agents/skills/`,
    },
    {
      id: "claude-code",
      label: "Claude Code",
      projectDir: `.claude/skills/${slug}/`,
      globalDir: `~/.claude/skills/${slug}/`,
      note: copy.platformNotes.claudeCode,
      psDest: `.\\.claude\\skills\\`,
      unixDest: `.claude/skills/`,
    },
    {
      id: "cursor",
      label: "Cursor / Codex / Windsurf",
      projectDir: `.agents/skills/${slug}/`,
      globalDir: `~/.agents/skills/${slug}/`,
      note: copy.platformNotes.cursor,
      psDest: `.\\.agents\\skills\\`,
      unixDest: `.agents/skills/`,
    },
  ];

  const platforms = antigravityOnly ? [allPlatforms[0]] : allPlatforms;
  const current = platforms.find((p) => p.id === platformId) ?? platforms[0];

  const powershellCmd = `New-Item -ItemType Directory -Force -Path "${current.psDest}" | Out-Null; Expand-Archive -Path "$HOME\\Downloads\\${slug}.zip" -DestinationPath "${current.psDest}" -Force`;
  const unixCmd = `mkdir -p ${current.unixDest} && unzip -o ~/Downloads/${slug}.zip -d ${current.unixDest}`;

  return (
    <div className="kh-surface kh-card-pad space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Terminal
            className="h-4 w-4"
            style={{ color: "var(--kh-accent)" }}
            aria-hidden="true"
          />
          <h2
            id="install-guide-heading"
            className="text-base font-semibold"
            style={{ color: "var(--kh-text)" }}
          >
            {copy.installHeading}
          </h2>
        </div>

        {!antigravityOnly ? (
          <div
            role="tablist"
            aria-label={copy.platformTabsAria}
            className="flex flex-wrap gap-1.5"
          >
            {platforms.map((platform) => {
              const selected = platform.id === current.id;
              return (
                <button
                  key={platform.id}
                  type="button"
                  role="tab"
                  id={`install-tab-${platform.id}`}
                  aria-selected={selected}
                  aria-controls={`install-panel-${platform.id}`}
                  onClick={() => setPlatformId(platform.id)}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                  style={
                    selected
                      ? {
                          backgroundColor: "var(--kh-accent)",
                          color: "var(--kh-accent-ink)",
                        }
                      : {
                          backgroundColor: "var(--kh-surface-subtle)",
                          color: "var(--kh-text-muted)",
                        }
                  }
                >
                  {platform.label}
                </button>
              );
            })}
          </div>
        ) : (
          <span
            className="rounded-md px-2.5 py-1 text-xs font-medium"
            style={{
              backgroundColor: "var(--kh-accent-tint)",
              color: "var(--kh-accent-tint-text)",
            }}
          >
            Antigravity
          </span>
        )}
      </div>

      <div
        role={antigravityOnly ? undefined : "tabpanel"}
        id={`install-panel-${current.id}`}
        aria-labelledby={
          antigravityOnly ? undefined : `install-tab-${current.id}`
        }
        className="space-y-4"
      >
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--kh-text-muted)" }}
        >
          {current.note}
        </p>

        <ol
          className="list-decimal space-y-3 pl-5 text-sm leading-relaxed"
          style={{ color: "var(--kh-text-muted)" }}
        >
          <li>
            {copy.installStep1Prefix}{" "}
            <code className="font-mono text-xs">{slug}.zip</code>{" "}
            {copy.installStep1Suffix}
          </li>
          <li>
            {copy.installStep2Prefix}{" "}
            <code className="font-mono text-xs">SKILL.md</code>{" "}
            {copy.installStep2Middle}{" "}
            <span className="font-medium" style={{ color: "var(--kh-text)" }}>
              {copy.projectScope}
            </span>{" "}
            <code className="font-mono text-xs">{current.projectDir}</code>{" "}
            {copy.orWord}{" "}
            <span className="font-medium" style={{ color: "var(--kh-text)" }}>
              {copy.globalScope}
            </span>{" "}
            <code className="font-mono text-xs">{current.globalDir}</code>.
          </li>
          <li>
            {copy.installStep3Prefix}{" "}
            <code className="font-mono text-xs">/{slug}</code>{" "}
            {copy.installStep3Suffix}
          </li>
        </ol>

        <div className="grid grid-cols-1 gap-3 pt-1 md:grid-cols-2">
          <div className="kh-surface-subtle space-y-2 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-xs font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {copy.psCmdLabel}
              </span>
              <CopyButton
                text={powershellCmd}
                label={copy.copyCmd}
                copiedLabel={common.copied}
              />
            </div>
            <pre
              className="overflow-x-auto font-mono text-xs leading-relaxed"
              style={{ color: "var(--kh-text)" }}
            >
              <code>{powershellCmd}</code>
            </pre>
          </div>

          <div className="kh-surface-subtle space-y-2 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-xs font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {copy.unixCmdLabel}
              </span>
              <CopyButton
                text={unixCmd}
                label={copy.copyCmd}
                copiedLabel={common.copied}
              />
            </div>
            <pre
              className="overflow-x-auto font-mono text-xs leading-relaxed"
              style={{ color: "var(--kh-text)" }}
            >
              <code>{unixCmd}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
