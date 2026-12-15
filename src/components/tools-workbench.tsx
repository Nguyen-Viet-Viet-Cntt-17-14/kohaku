"use client";

import {
  Calculator,
  Download,
  FileCode2,
  Globe,
  Plug,
  RotateCcw,
} from "lucide-react";
import { useMemo, useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { usePreferences } from "@/context/preferences-context";
import {
  createZipBlob,
  downloadBlob,
  downloadTextFile,
} from "@/lib/client-zip";
import { formatMsg, getUiCopy } from "@/lib/i18n";

function slugifySkillName(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9-\s]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") || "custom-skill"
  );
}

export function ToolsWorkbench() {
  const { preferences } = usePreferences();
  const lang = preferences.language;
  const copy = getUiCopy(lang);
  const tCopy = copy.tools;

  // Tool 1: Skill .zip Packager (null = follow active language default)
  const [skillName, setSkillName] = useState<string | null>(null);
  const [skillDesc, setSkillDesc] = useState<string | null>(null);
  const [skillRole, setSkillRole] = useState<string | null>(null);
  const [skillRules, setSkillRules] = useState<string | null>(null);
  const [referenceNotes, setReferenceNotes] = useState("");

  // Tool 2: Prompt Estimator (null = follow active language default)
  const [promptInput, setPromptInput] = useState<string | null>(null);

  // Tool 3: MCP Config Generator
  const [mcpName, setMcpName] = useState("context7");
  const [mcpTransport, setMcpTransport] = useState<"http" | "stdio">("http");
  const [mcpUrl, setMcpUrl] = useState("https://mcp.context7.com/mcp");
  const [mcpCommand, setMcpCommand] = useState("npx");
  const [mcpArgs, setMcpArgs] = useState("-y @modelcontextprotocol/server-memory");

  const activeName = skillName ?? tCopy.defaultSkill.name;
  const activeDesc = skillDesc ?? tCopy.defaultSkill.description;
  const activeRole = skillRole ?? tCopy.defaultSkill.role;
  const activeRules = skillRules ?? tCopy.defaultSkill.rules;
  const activePrompt = promptInput ?? tCopy.defaultPrompt;

  const cleanSlug = useMemo(() => slugifySkillName(activeName), [activeName]);

  const generatedSkillMd = useMemo(() => {
    const rulesList = activeRules
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => `- ${line.replace(/^-\s*/, "")}`)
      .join("\n");

    const roleHeading = lang === "vi" ? "Vai trò" : "Role";
    const rulesHeading =
      lang === "vi" ? "Quy tắc thực thi" : "Execution Rules";
    const refSection = referenceNotes.trim()
      ? lang === "vi"
        ? `\n## Tài liệu tham chiếu\nĐọc thêm tệp \`references/notes.md\` trước khi triển khai.\n`
        : `\n## References\nRead \`references/notes.md\` before implementation.\n`
      : "";

    return `---
name: ${cleanSlug}
description: ${activeDesc.trim() || tCopy.defaultSkill.description}
---

# ${cleanSlug}

## ${roleHeading}
${activeRole.trim() || tCopy.defaultSkill.role}

## ${rulesHeading}
${rulesList || `- ${tCopy.defaultSkill.rules.split("\n")[0]}`}
${refSection}`;
  }, [cleanSlug, activeDesc, activeRole, activeRules, referenceNotes, lang, tCopy]);

  const generatedWebAiMd = useMemo(() => {
    const rulesList = activeRules
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => `- ${line.replace(/^-\s*/, "")}`)
      .join("\n");

    const notesBlock = referenceNotes.trim()
      ? lang === "vi"
        ? `\n## Tài liệu tham khảo\n${referenceNotes.trim()}\n`
        : `\n## References\n${referenceNotes.trim()}\n`
      : "";

    if (lang === "vi") {
      return `# ${cleanSlug} — Phiên bản cho AI Web

> Dán vào Custom Instructions, Claude Projects, Gemini Gems hoặc tin nhắn mở đầu cuộc trò chuyện trên ChatGPT / Claude / Gemini Web.

## Mô tả nhiệm vụ
${activeDesc.trim() || tCopy.defaultSkill.description}

## Vai trò
${activeRole.trim() || tCopy.defaultSkill.role}

## Quy tắc thực thi
${rulesList || `- ${tCopy.defaultSkill.rules.split("\n")[0]}`}

## Lưu ý môi trường Web
- Làm việc hoàn toàn qua hội thoại, không giả định quyền đọc tệp cục bộ hay chạy lệnh máy chủ.
- Khi cần kiểm tra mã nguồn hoặc dữ liệu, hãy đề nghị người dùng dán trực tiếp vào khung chat.
${notesBlock}`;
    }

    return `# ${cleanSlug} — Web AI System Prompt Edition

> Paste into ChatGPT Custom Instructions / Custom GPT, Claude Projects, Gemini Gems, or the opening message of a web chat.

## Summary
${activeDesc.trim() || tCopy.defaultSkill.description}

## Role
${activeRole.trim() || tCopy.defaultSkill.role}

## Execution Rules
${rulesList || `- ${tCopy.defaultSkill.rules.split("\n")[0]}`}

## Web Chat Rules
- Operate conversationally without assuming local terminal or filesystem access.
- Ask the user to paste relevant code or context directly whenever needed.
${notesBlock}`;
  }, [cleanSlug, activeDesc, activeRole, activeRules, referenceNotes, lang, tCopy]);

  const handleDownloadSkillZip = () => {
    const readmeContent =
      lang === "vi"
        ? `# ${cleanSlug}

${activeDesc.trim() || tCopy.defaultSkill.description}

## Cài đặt nhanh
Giải nén thư mục \`${cleanSlug}/\` vào:
- Antigravity: \`.agents/skills/${cleanSlug}/\` hoặc \`~/.gemini/config/skills/${cleanSlug}/\`
- Claude Code: \`.claude/skills/${cleanSlug}/\` hoặc \`~/.claude/skills/${cleanSlug}/\`
- Cursor / Codex: \`.agents/skills/${cleanSlug}/\`
- AI Web (ChatGPT / Claude / Gemini Web): dùng tệp \`${cleanSlug}-web-ai.md\` đi kèm.

Gọi trong khung chat: \`/${cleanSlug} [yêu cầu của bạn]\`
`
        : `# ${cleanSlug}

${activeDesc.trim() || tCopy.defaultSkill.description}

## Quick Install
Extract \`${cleanSlug}/\` into:
- Antigravity: \`.agents/skills/${cleanSlug}/\` or \`~/.gemini/config/skills/${cleanSlug}/\`
- Claude Code: \`.claude/skills/${cleanSlug}/\` or \`~/.claude/skills/${cleanSlug}/\`
- Cursor / Codex: \`.agents/skills/${cleanSlug}/\`
- Web AI (ChatGPT / Claude / Gemini Web): copy \`${cleanSlug}-web-ai.md\` included in this archive.

Invoke in chat: \`/${cleanSlug} [your request]\`
`;

    const entries = [
      { path: `${cleanSlug}/SKILL.md`, content: generatedSkillMd },
      { path: `${cleanSlug}/${cleanSlug}-web-ai.md`, content: generatedWebAiMd },
      { path: `${cleanSlug}/README_INSTALL.md`, content: readmeContent },
    ];

    if (referenceNotes.trim()) {
      entries.push({
        path: `${cleanSlug}/references/notes.md`,
        content: referenceNotes.trim() + "\n",
      });
    }

    const blob = createZipBlob(entries);
    downloadBlob(blob, `${cleanSlug}.zip`);
  };

  const metrics = useMemo(() => {
    const trimmed = activePrompt.trim();
    const chars = activePrompt.length;
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const lines = activePrompt ? activePrompt.split(/\r?\n/).length : 0;
    const estimatedTokens = trimmed ? Math.ceil(chars / 3.4) : 0;
    const readingSeconds = words
      ? Math.max(1, Math.round((words / 200) * 60))
      : 0;
    return { chars, words, lines, estimatedTokens, readingSeconds };
  }, [activePrompt]);

  const generatedMcpJson = useMemo(() => {
    const safeName = slugifySkillName(mcpName) || "my-mcp-server";
    if (mcpTransport === "http") {
      return JSON.stringify(
        {
          mcpServers: {
            [safeName]: {
              serverUrl: mcpUrl.trim() || "https://example.com/mcp",
            },
          },
        },
        null,
        2,
      );
    }

    const parsedArgs = mcpArgs
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return JSON.stringify(
      {
        mcpServers: {
          [safeName]: {
            command: mcpCommand.trim() || "npx",
            args: parsedArgs,
          },
        },
      },
      null,
      2,
    );
  }, [mcpName, mcpTransport, mcpUrl, mcpCommand, mcpArgs]);

  return (
    <div className="mx-auto max-w-6xl px-4 kh-section-py sm:px-6">
      <div className="mb-8 max-w-[72ch] space-y-3">
        <h1
          className="font-editorial text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--kh-text)" }}
        >
          {tCopy.pageTitle}
        </h1>
        <p
          className="text-base leading-relaxed"
          style={{ color: "var(--kh-text-muted)" }}
        >
          {tCopy.pageSubtitle}
        </p>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-1 kh-grid-gap lg:grid-cols-12">
          {/* Tool 1: Skill .zip Packager */}
          <section
            aria-labelledby="tool-skill-packager"
            className="kh-surface kh-card-pad space-y-5 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: "var(--kh-accent-tint)",
                    color: "var(--kh-accent-tint-text)",
                  }}
                >
                  <FileCode2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="tool-skill-packager"
                    className="text-lg font-semibold"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {tCopy.packagerTitle}
                  </h2>
                  <p
                    className="text-sm"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    {tCopy.packagerSubtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSkillName(null);
                  setSkillDesc(null);
                  setSkillRole(null);
                  setSkillRules(null);
                  setReferenceNotes("");
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer"
                style={{
                  borderColor: "var(--kh-border)",
                  color: "var(--kh-text-muted)",
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tCopy.resetSample}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="gen-skill-name"
                  className="block text-xs font-medium"
                  style={{ color: "var(--kh-text)" }}
                >
                  {tCopy.slugLabel}
                </label>
                <input
                  id="gen-skill-name"
                  type="text"
                  value={activeName}
                  onChange={(e) => setSkillName(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 font-mono text-sm"
                  style={{
                    backgroundColor: "var(--kh-bg)",
                    borderColor: "var(--kh-border)",
                    color: "var(--kh-text)",
                  }}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="gen-skill-role"
                  className="block text-xs font-medium"
                  style={{ color: "var(--kh-text)" }}
                >
                  {tCopy.roleLabel}
                </label>
                <input
                  id="gen-skill-role"
                  type="text"
                  value={activeRole}
                  onChange={(e) => setSkillRole(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                  style={{
                    backgroundColor: "var(--kh-bg)",
                    borderColor: "var(--kh-border)",
                    color: "var(--kh-text)",
                  }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="gen-skill-desc"
                className="block text-xs font-medium"
                style={{ color: "var(--kh-text)" }}
              >
                {tCopy.descLabel}
              </label>
              <input
                id="gen-skill-desc"
                type="text"
                value={activeDesc}
                onChange={(e) => setSkillDesc(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm"
                style={{
                  backgroundColor: "var(--kh-bg)",
                  borderColor: "var(--kh-border)",
                  color: "var(--kh-text)",
                }}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="gen-skill-rules"
                className="block text-xs font-medium"
                style={{ color: "var(--kh-text)" }}
              >
                {tCopy.rulesLabel}
              </label>
              <textarea
                id="gen-skill-rules"
                rows={3}
                value={activeRules}
                onChange={(e) => setSkillRules(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 text-sm leading-relaxed"
                style={{
                  backgroundColor: "var(--kh-bg)",
                  borderColor: "var(--kh-border)",
                  color: "var(--kh-text)",
                }}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="gen-skill-notes"
                className="block text-xs font-medium"
                style={{ color: "var(--kh-text)" }}
              >
                {tCopy.notesLabel}
              </label>
              <textarea
                id="gen-skill-notes"
                rows={2}
                value={referenceNotes}
                onChange={(e) => setReferenceNotes(e.target.value)}
                placeholder={tCopy.notesPlaceholder}
                className="w-full rounded-lg border px-3 py-2 text-sm leading-relaxed"
                style={{
                  backgroundColor: "var(--kh-bg)",
                  borderColor: "var(--kh-border)",
                  color: "var(--kh-text)",
                }}
              />
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-xs font-medium"
                  style={{ color: "var(--kh-text-muted)" }}
                >
                  {formatMsg(tCopy.previewLabel, { slug: cleanSlug })}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <CopyButton
                    text={generatedSkillMd}
                    label={copy.skillDetail.copySkillMd}
                    copiedLabel={copy.common.copied}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        generatedWebAiMd,
                        `${cleanSlug}-web-ai.md`,
                        "text/markdown;charset=utf-8",
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: "var(--kh-surface)",
                      borderColor: "var(--kh-border)",
                      color: "var(--kh-text)",
                    }}
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tCopy.downloadWebAiBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSkillZip}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: "var(--kh-accent)",
                      color: "var(--kh-accent-ink)",
                    }}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {formatMsg(tCopy.downloadZipBtn, { slug: cleanSlug })}
                    </span>
                  </button>
                </div>
              </div>
              <pre
                className="kh-surface-subtle overflow-x-auto p-4 font-mono text-xs leading-relaxed"
                style={{ color: "var(--kh-text)" }}
              >
                <code>{generatedSkillMd}</code>
              </pre>
            </div>
          </section>

          {/* Tool 2: Prompt Estimator */}
          <section
            aria-labelledby="tool-prompt-estimator"
            className="kh-surface kh-card-pad flex flex-col justify-between gap-5 lg:col-span-5"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: "var(--kh-accent-tint)",
                    color: "var(--kh-accent-tint-text)",
                  }}
                >
                  <Calculator className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="tool-prompt-estimator"
                    className="text-lg font-semibold"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {tCopy.estimatorTitle}
                  </h2>
                  <p
                    className="text-sm"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    {tCopy.estimatorSubtitle}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="prompt-estimator-input"
                    className="text-xs font-medium"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {tCopy.estimatorInputLabel}
                  </label>
                  {activePrompt && (
                    <button
                      type="button"
                      onClick={() => setPromptInput("")}
                      className="text-xs font-medium underline cursor-pointer"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {tCopy.clearText}
                    </button>
                  )}
                </div>
                <textarea
                  id="prompt-estimator-input"
                  rows={10}
                  value={activePrompt}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder={tCopy.estimatorPlaceholder}
                  className="w-full rounded-lg border px-3 py-2.5 font-mono text-xs leading-relaxed sm:text-sm"
                  style={{
                    backgroundColor: "var(--kh-bg)",
                    borderColor: "var(--kh-border)",
                    color: "var(--kh-text)",
                  }}
                />
              </div>
            </div>

            <div className="space-y-3">
              <dl
                className="grid grid-cols-2 gap-3 rounded-xl border p-4 tabular-nums"
                style={{
                  backgroundColor: "var(--kh-surface-subtle)",
                  borderColor: "var(--kh-border)",
                }}
              >
                <div>
                  <dt
                    className="text-xs"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    {tCopy.estTokens}
                  </dt>
                  <dd
                    className="mt-0.5 text-xl font-semibold"
                    style={{ color: "var(--kh-accent)" }}
                  >
                    ~{metrics.estimatedTokens}
                  </dd>
                </div>
                <div>
                  <dt
                    className="text-xs"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    {tCopy.estWords}
                  </dt>
                  <dd
                    className="mt-0.5 text-xl font-semibold"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {metrics.words}
                  </dd>
                </div>
                <div>
                  <dt
                    className="text-xs"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    {tCopy.estChars}
                  </dt>
                  <dd
                    className="mt-0.5 text-base font-medium"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {metrics.chars}
                  </dd>
                </div>
                <div>
                  <dt
                    className="text-xs"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    {tCopy.estLinesRead}
                  </dt>
                  <dd
                    className="mt-0.5 text-base font-medium"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {metrics.lines} {tCopy.estUnitLines} · ~
                    {metrics.readingSeconds}s
                  </dd>
                </div>
              </dl>
              <p className="text-xs" style={{ color: "var(--kh-text-muted)" }}>
                {tCopy.estNote}
              </p>
            </div>
          </section>
        </div>

        {/* Tool 3: MCP Config Generator */}
        <section
          aria-labelledby="tool-mcp-generator"
          className="kh-surface kh-card-pad space-y-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: "var(--kh-accent-tint)",
                  color: "var(--kh-accent-tint-text)",
                }}
              >
                <Plug className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="tool-mcp-generator"
                  className="text-lg font-semibold"
                  style={{ color: "var(--kh-text)" }}
                >
                  {tCopy.mcpGenTitle}
                </h2>
                <p className="text-sm" style={{ color: "var(--kh-text-muted)" }}>
                  {tCopy.mcpGenSubtitle}
                </p>
              </div>
            </div>

            <div
              role="group"
              aria-label={tCopy.mcpTransportAria}
              className="flex items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => setMcpTransport("http")}
                aria-pressed={mcpTransport === "http"}
                className="rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
                style={
                  mcpTransport === "http"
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
                {tCopy.mcpHttp}
              </button>
              <button
                type="button"
                onClick={() => setMcpTransport("stdio")}
                aria-pressed={mcpTransport === "stdio"}
                className="rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
                style={
                  mcpTransport === "stdio"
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
                {tCopy.mcpStdio}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="space-y-1.5">
                <label
                  htmlFor="mcp-gen-name"
                  className="block text-xs font-medium"
                  style={{ color: "var(--kh-text)" }}
                >
                  {tCopy.mcpNameLabel}
                </label>
                <input
                  id="mcp-gen-name"
                  type="text"
                  value={mcpName}
                  onChange={(e) => setMcpName(e.target.value)}
                  className="w-full rounded-lg border px-3 py-2 font-mono text-sm"
                  style={{
                    backgroundColor: "var(--kh-bg)",
                    borderColor: "var(--kh-border)",
                    color: "var(--kh-text)",
                  }}
                />
              </div>

              {mcpTransport === "http" ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor="mcp-gen-url"
                    className="block text-xs font-medium"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {tCopy.mcpUrlLabel}
                  </label>
                  <input
                    id="mcp-gen-url"
                    type="url"
                    value={mcpUrl}
                    onChange={(e) => setMcpUrl(e.target.value)}
                    className="w-full rounded-lg border px-3 py-2 font-mono text-sm"
                    style={{
                      backgroundColor: "var(--kh-bg)",
                      borderColor: "var(--kh-border)",
                      color: "var(--kh-text)",
                    }}
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="mcp-gen-cmd"
                      className="block text-xs font-medium"
                      style={{ color: "var(--kh-text)" }}
                    >
                      {tCopy.mcpCmdLabel}
                    </label>
                    <input
                      id="mcp-gen-cmd"
                      type="text"
                      value={mcpCommand}
                      onChange={(e) => setMcpCommand(e.target.value)}
                      className="w-full rounded-lg border px-3 py-2 font-mono text-sm"
                      style={{
                        backgroundColor: "var(--kh-bg)",
                        borderColor: "var(--kh-border)",
                        color: "var(--kh-text)",
                      }}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="mcp-gen-args"
                      className="block text-xs font-medium"
                      style={{ color: "var(--kh-text)" }}
                    >
                      {tCopy.mcpArgsLabel}
                    </label>
                    <input
                      id="mcp-gen-args"
                      type="text"
                      value={mcpArgs}
                      onChange={(e) => setMcpArgs(e.target.value)}
                      className="w-full rounded-lg border px-3 py-2 font-mono text-sm"
                      style={{
                        backgroundColor: "var(--kh-bg)",
                        borderColor: "var(--kh-border)",
                        color: "var(--kh-text)",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-2.5 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-xs font-medium"
                  style={{ color: "var(--kh-text-muted)" }}
                >
                  {tCopy.mcpPreviewLabel}
                </span>
                <div className="flex items-center gap-2">
                  <CopyButton
                    text={generatedMcpJson}
                    label={copy.skills.copyJson}
                    copiedLabel={copy.skills.copiedJson}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        `${generatedMcpJson}\n`,
                        "mcp_config.json",
                        "application/json;charset=utf-8",
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer"
                    style={{
                      backgroundColor: "var(--kh-accent)",
                      color: "var(--kh-accent-ink)",
                    }}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tCopy.downloadJsonBtn}</span>
                  </button>
                </div>
              </div>
              <pre
                className="kh-surface-subtle overflow-x-auto p-4 font-mono text-xs leading-relaxed"
                style={{ color: "var(--kh-text)" }}
              >
                <code>{generatedMcpJson}</code>
              </pre>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
