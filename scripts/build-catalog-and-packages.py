from __future__ import annotations

import json
import math
import pathlib
import re
import shutil
import zipfile
from typing import Any

from catalog_i18n import (
    CUSTOM_MCPS_I18N,
    PLUGINS_I18N,
    SKILL_EN_OVERRIDES,
    SKILL_VI_MAP,
    STACKS_I18N,
    build_plugin_install_hint_by_scope,
    build_skill_insights,
    translate_mcp_tool_vi,
    translate_not_for_vi,
)

SOURCE_CATALOG_PATH = pathlib.Path(
    r"D:\dsh\.agents\skills\agy-capability-catalog\data\catalog.json"
)
SOURCE_STACKS_PATH = pathlib.Path(
    r"D:\dsh\.agents\skills\agy-capability-catalog\data\stacks.json"
)

DSH_WINCU_ROOT = pathlib.Path(
    r"C:\Users\nguye\.dsh\profiles\desktop\node_modules\dsh-computer-use-win"
)
FILMCRAFT_TOOLS_ROOT = pathlib.Path(
    r"D:\dsh\projects\active\filmcraft-studio\tools"
)

EXTRA_SKILL_ROOTS = [
    pathlib.Path(
        r"C:\Users\nguye\.gemini\config\skills_archive\from_config_skills"
    ),
    pathlib.Path(
        r"C:\Users\nguye\.gemini\config\skills_archive\from_user_agents"
    ),
    pathlib.Path(r"D:\dsh\projects\active\dsh-agy-kit\skills"),
]

DEDICATED_WEB_AI_FOLDERS = {
    "phim-ai-director": "phim-ai-director-web",
    "google-ai-music-producer": "google-ai-music-producer-web",
    "capcut-srt-export": "capcut-srt-export-web",
}

STACK_SKILL_ALIASES = {
    "gamedev-router": "router",
}

PROJECT_ROOT = pathlib.Path(__file__).resolve().parent.parent
PACKAGES_SKILLS_DIR = PROJECT_ROOT / "public" / "packages" / "skills"
PACKAGES_MCPS_DIR = PROJECT_ROOT / "public" / "packages" / "mcps"
INDEX_OUTPUT_PATH = PROJECT_ROOT / "src" / "data" / "catalog-index.json"
DETAILS_OUTPUT_PATH = PROJECT_ROOT / "src" / "data" / "catalog-details.json"

ALLOWED_EXT = {
    ".md",
    ".txt",
    ".json",
    ".yaml",
    ".yml",
    ".py",
    ".js",
    ".mjs",
    ".cjs",
    ".ts",
    ".tsx",
    ".sh",
    ".ps1",
    ".css",
    ".html",
    ".toml",
    ".cs",
}
SKIP_DIRS = {
    "__pycache__",
    ".git",
    "node_modules",
    ".venv",
    "venv",
    "dist",
    "build",
    "bin",
}
SKIP_FILES = {"catalog.json", "sync_log.jsonl", ".ds_store"}
MAX_SINGLE_FILE_BYTES = 200_000
MAX_AUX_FILES = 35
MAX_TOTAL_RAW_BYTES = 350_000
MAX_WEB_AI_BODY_CHARS = 16_000

ANTIGRAVITY_BUILTIN_PLUGINS = {
    "gcalendar",
    "gdocs",
    "gdrive",
    "gmail",
    "gsheets",
    "gslides",
    "dropbox",
    "chrome-devtools-plugin",
    "context7",
    "gemini-api",
    "google-antigravity-sdk",
}

LOCAL_ONLY_PORTABLE_SLUGS = {
    "agent-browser",
    "auto-video-edit",
    "brand-extract",
    "code-import",
    "computer-use",
    "context-doctor",
    "dispatching-parallel-agents",
    "filmcraft-director",
    "finishing-a-development-branch",
    "godot-gdscript-headless-testing",
    "itch-publish",
    "media-tools",
    "memos",
    "modlens",
    "modsearch",
    "reverse-engineer-anything",
    "roblox-studio-workflow",
    "steam-publish",
    "subagent-driven-development",
    "using-git-worktrees",
    "vision-review",
    "webapp-testing",
}

PORTABLE_PLUGINS = {
    "dsh-skills-general",
    "impeccable",
    "superpowers",
    "claude-safe-pack",
}

UPPERCASE_ACRONYMS = {
    "ai": "AI",
    "ui": "UI",
    "ux": "UX",
    "mcp": "MCP",
    "api": "API",
    "seo": "SEO",
    "lcp": "LCP",
    "css": "CSS",
    "html": "HTML",
    "json": "JSON",
    "pdf": "PDF",
    "docx": "DOCX",
    "pptx": "PPTX",
    "xlsx": "XLSX",
    "tdd": "TDD",
    "ssr": "SSR",
    "ssg": "SSG",
    "3d": "3D",
    "2d": "2D",
    "gd": "GD",
    "ecs": "ECS",
    "a11y": "A11y",
    "sdk": "SDK",
    "cli": "CLI",
    "ts": "TS",
    "js": "JS",
    "qa": "QA",
    "md": "MD",
    "srt": "SRT",
}

FEATURED_SLUGS = {
    "prompt-architect",
    "frontend-design",
    "impeccable",
    "skill-creator",
    "vercel-react-best-practices",
    "grill-me",
}

COLLECTION_ORDER = {"originals": 0, "ecosystem": 1, "core": 2}
CJK_PATTERN = re.compile(r"[\u4e00-\u9fff]")


def sanitize_text(value: Any) -> str:
    if not isinstance(value, str):
        return ""
    text = value
    text = re.sub(
        r"[A-Za-z]:[\\/]+Users[\\/]+[^\\/\"'`\s]+[\\/]+\.gemini",
        "~/.gemini",
        text,
    )
    text = re.sub(
        r"[A-Za-z]:[\\/]+Users[\\/]+[^\\/\"'`\s]+[\\/]+\.agents",
        "~/.agents",
        text,
    )
    text = re.sub(
        r"[A-Za-z]:[\\/]+Users[\\/]+[^\\/\"'`\s]+[\\/]+\.dsh",
        "~/.dsh",
        text,
    )
    text = re.sub(r"[dD]:[\\/]+dsh\b", "<workspace>", text)
    text = re.sub(r"[A-Za-z]:[\\/][^\s)\"'`]+", "<local-path>", text)
    text = re.sub(r"/Users/[^\s)\"'`]+", "<local-path>", text)
    return text.strip()


def make_title(name: str) -> str:
    parts = re.split(r"[-_]+", name.strip())
    words: list[str] = []
    for part in parts:
        if not part:
            continue
        low = part.lower()
        if low in UPPERCASE_ACRONYMS:
            words.append(UPPERCASE_ACRONYMS[low])
        else:
            words.append(part.capitalize())
    return " ".join(words) or name


def make_slug(raw_name: str, used_slugs: set[str]) -> str:
    base = re.sub(r"[^a-z0-9-]+", "-", raw_name.lower()).strip("-")
    base = re.sub(r"-+", "-", base) or "skill"
    slug = base
    idx = 2
    while slug in used_slugs:
        slug = f"{base}-{idx}"
        idx += 1
    used_slugs.add(slug)
    return slug


def classify_collection(skill: dict[str, Any]) -> str:
    tier = skill.get("tier")
    plugin = skill.get("plugin")
    if tier == "workspace" or plugin in ("dsh-skills-general", "dsh-gamedev-pack"):
        return "originals"
    if tier == "plugin":
        return "ecosystem"
    return "core"


def classify_domain(skill: dict[str, Any]) -> str:
    source = str(skill.get("source") or "").lower()
    name = str(skill.get("name") or "").lower()
    plugin = str(skill.get("plugin") or "").lower()
    desc = str(skill.get("positive_description") or skill.get("description") or "").lower()
    blob = f"{name} {source} {plugin} {desc}"

    if name in {
        "auto-video-edit",
        "custom-style-video",
        "dark-minimal-explainer",
        "deep-style-video",
        "filmcraft-director",
        "google-ai-music-producer",
        "google-flow-filmmaker",
        "history-map-video",
        "phim-ai-director",
        "srt-translate",
        "viral-song-remix-studio",
    }:
        return "docs-media"
    if name in {"skill-evolve-qa"}:
        return "ai-agents"
    if name in {
        "computer-use",
        "reverse-engineer-anything",
        "supabase",
        "supabase-postgres-best-practices",
        "verified-migration",
    }:
        return "engineering"

    if "disciplines/" in source or "other-engines/" in source:
        return "gamedev"
    if re.search(
        r"godot|unity|unreal|bevy|threejs|phaser|pixijs|defold|pygame|roblox|shader|game-|card-game|level-design|procedural-gen|physics-tuning|camera-systems|audio-design|ai-behavior-trees",
        blob,
    ):
        return "gamedev"
    if re.search(
        r"frontend|ui|ux|design|impeccable|css|tailwind|react|next|web|a11y|lcp|cookie|devtools|animate|brand|canvas|generative_ui",
        blob,
    ):
        return "web-design"
    if re.search(
        r"gdocs|gdrive|gmail|gsheets|gslides|gcalendar|dropbox|docx|pdf|pptx|xlsx|media|video|film|genie|omni|music|srt",
        blob,
    ):
        return "docs-media"
    if re.search(
        r"prompt|skill|agent|mcp|gemini|antigravity|context7|brainstorming|grill|subagent|swarm|workflow|superpowers",
        blob,
    ):
        return "ai-agents"
    return "engineering"


def classify_availability(skill: dict[str, Any], slug: str) -> str:
    tier = str(skill.get("tier") or "")
    plugin = str(skill.get("plugin") or "")
    if tier == "builtin" or plugin in ANTIGRAVITY_BUILTIN_PLUGINS:
        return "antigravity-builtin"
    if slug == "agy-capability-catalog":
        return "antigravity-installable"
    return "portable"


def split_frontmatter(markdown: str) -> tuple[str, str]:
    normalized = markdown.replace("\r\n", "\n")
    if normalized.startswith("---\n"):
        end_idx = normalized.find("\n---\n", 4)
        if end_idx != -1:
            body = normalized[end_idx + 5 :].strip()
            return normalized.strip(), body
    return normalized.strip(), normalized.strip()


def make_summary(text: str, max_len: int = 210) -> str:
    clean = re.sub(r"\s+", " ", text).strip()
    if len(clean) <= max_len:
        return clean
    cut = clean[: max_len - 1].rsplit(" ", 1)[0].rstrip(",.;:")
    return f"{cut}…"


def is_sensitive_filename(filename: str) -> bool:
    low = filename.lower()
    if low in SKIP_FILES or low.startswith(".env"):
        return True
    if any(word in low for word in ("secret", "token", "credential")):
        return True
    return False


def build_web_ai_prompt(
    slug: str, title: str, summary_en: str, body_markdown: str
) -> str:
    body = body_markdown.strip()
    if len(body) > MAX_WEB_AI_BODY_CHARS:
        body = (
            body[:MAX_WEB_AI_BODY_CHARS].rsplit("\n", 1)[0].rstrip()
            + "\n\n[Note: Extended reference sections truncated for Web AI context window; full files are included in the downloadable .zip package.]"
        )

    header = f"""# {title} — Web AI System Prompt Edition

> **Use in ChatGPT Web, Claude.ai, or Google Gemini Web**
> Paste this prompt into **Custom Instructions**, **Claude Projects**, **Gemini Gems**, or at the start of a new chat.

## Web AI Runtime Rules
- You are operating in a **web chat environment** without direct terminal, local filesystem, or IDE access.
- Follow the complete methodology and quality constraints of **{title}** (`/{slug}`) below conversationally.
- Whenever the workflow references reading local files, inspecting code, or running checks, ask the user to paste the relevant snippet or describe the current state instead of assuming file access.
- Present deliverables in clean, copy-ready Markdown or fenced code blocks.
- Summary: {summary_en}

---

"""
    return f"{header}{body}\n"


def build_readme_install(
    slug: str,
    title: str,
    summary_vi: str,
    summary_en: str,
    file_count: int,
    antigravity_only: bool,
    web_ai_ready: bool,
) -> str:
    if antigravity_only:
        paths_vi = f"- Antigravity (theo dự án): `<project>/.agents/skills/{slug}/`\n- Antigravity (toàn cục): `~/.gemini/config/skills/{slug}/`"
        paths_en = f"- Antigravity (project): `<project>/.agents/skills/{slug}/`\n- Antigravity (global): `~/.gemini/config/skills/{slug}/`"
    else:
        paths_vi = (
            f"- Antigravity (theo dự án): `<project>/.agents/skills/{slug}/`\n"
            f"- Antigravity (toàn cục): `~/.gemini/config/skills/{slug}/`\n"
            f"- Claude Code (theo dự án): `<project>/.claude/skills/{slug}/`\n"
            f"- Claude Code (toàn cục): `~/.claude/skills/{slug}/`\n"
            f"- Cursor / Windsurf / Codex: `<project>/.agents/skills/{slug}/`"
        )
        paths_en = (
            f"- Antigravity (project): `<project>/.agents/skills/{slug}/`\n"
            f"- Antigravity (global): `~/.gemini/config/skills/{slug}/`\n"
            f"- Claude Code (project): `<project>/.claude/skills/{slug}/`\n"
            f"- Claude Code (global): `~/.claude/skills/{slug}/`\n"
            f"- Cursor / Windsurf / Codex: `<project>/.agents/skills/{slug}/`"
        )

    web_note_vi = (
        f"\n- Bản dùng cho AI Web (ChatGPT / Claude / Gemini Web): mở tệp `{slug}-web-ai.md` đi kèm trong gói này."
        if web_ai_ready
        else ""
    )
    web_note_en = (
        f"\n- Web AI edition (ChatGPT / Claude / Gemini Web): copy `{slug}-web-ai.md` included in this archive."
        if web_ai_ready
        else ""
    )

    return f"""# {title} (`{slug}`)

## Tiếng Việt
{summary_vi}

Gói này gồm **{file_count} tệp** (bao gồm `SKILL.md` và tài liệu đi kèm nếu có).

### Cài đặt nhanh
Giải nén thư mục `{slug}/` vào đường dẫn tương ứng:
{paths_vi}{web_note_vi}

Cách gọi: `/{slug} [yêu cầu của bạn]`

---

## English
{summary_en}

This package includes **{file_count} files** (including `SKILL.md` and bundled references if available).

### Quick Install
Extract `{slug}/` into your tool's skill directory:
{paths_en}{web_note_en}

Invoke in chat: `/{slug} [your request]`
"""


def package_skill(
    slug: str,
    title: str,
    summary_vi: str,
    summary_en: str,
    skill_md_path: pathlib.Path,
    sanitized_skill_md: str,
    antigravity_only: bool,
    web_ai_prompt: str | None,
) -> tuple[int, list[dict[str, Any]]]:
    zip_path = PACKAGES_SKILLS_DIR / f"{slug}.zip"
    skill_dir = skill_md_path.parent

    candidates: list[tuple[int, int, str, pathlib.Path]] = []
    if skill_dir.exists():
        for file_path in skill_dir.rglob("*"):
            if not file_path.is_file():
                continue
            if file_path.resolve() == skill_md_path.resolve():
                continue
            if any(part in SKIP_DIRS for part in file_path.parts):
                continue
            if is_sensitive_filename(file_path.name):
                continue
            if file_path.suffix.lower() not in ALLOWED_EXT:
                continue
            try:
                size_bytes = file_path.stat().st_size
            except OSError:
                continue
            if size_bytes > MAX_SINGLE_FILE_BYTES:
                continue
            rel_posix = file_path.relative_to(skill_dir).as_posix()
            depth = len(file_path.relative_to(skill_dir).parts)
            candidates.append((depth, size_bytes, rel_posix, file_path))

    candidates.sort(key=lambda item: (item[0], item[1], item[2]))

    skill_md_bytes = sanitized_skill_md.encode("utf-8")
    raw_total = len(skill_md_bytes)
    bundled_aux: list[tuple[str, bytes]] = []

    for _, _, rel_posix, file_path in candidates:
        if len(bundled_aux) >= MAX_AUX_FILES:
            break
        try:
            raw_text = file_path.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        sanitized_content = sanitize_text(raw_text).encode("utf-8")
        if raw_total + len(sanitized_content) > MAX_TOTAL_RAW_BYTES:
            continue
        raw_total += len(sanitized_content)
        bundled_aux.append((rel_posix, sanitized_content))

    web_ai_bytes = web_ai_prompt.encode("utf-8") if web_ai_prompt else None
    total_files_count = 2 + (1 if web_ai_bytes is not None else 0) + len(bundled_aux)
    readme_bytes = build_readme_install(
        slug=slug,
        title=title,
        summary_vi=summary_vi,
        summary_en=summary_en,
        file_count=total_files_count,
        antigravity_only=antigravity_only,
        web_ai_ready=web_ai_bytes is not None,
    ).encode("utf-8")

    manifest: list[dict[str, Any]] = [
        {"path": "SKILL.md", "sizeBytes": len(skill_md_bytes)},
        {"path": "README_INSTALL.md", "sizeBytes": len(readme_bytes)},
    ]

    with zipfile.ZipFile(
        zip_path, mode="w", compression=zipfile.ZIP_DEFLATED, compresslevel=9
    ) as zf:
        zf.writestr(f"{slug}/SKILL.md", skill_md_bytes)
        zf.writestr(f"{slug}/README_INSTALL.md", readme_bytes)
        if web_ai_bytes is not None:
            web_filename = f"{slug}-web-ai.md"
            zf.writestr(f"{slug}/{web_filename}", web_ai_bytes)
            manifest.append({"path": web_filename, "sizeBytes": len(web_ai_bytes)})
        for rel_posix, content_bytes in bundled_aux:
            zf.writestr(f"{slug}/{rel_posix}", content_bytes)
            manifest.append({"path": rel_posix, "sizeBytes": len(content_bytes)})

    zip_kb = max(1, math.ceil(zip_path.stat().st_size / 1024))
    return zip_kb, manifest


def build_mcp_config_object(name: str, lang: str) -> dict[str, Any]:
    if name == "dsh-wincu":
        return {
            "mcpServers": {
                "dsh-wincu": {
                    "command": "node",
                    "args": ["<PATH_TO_DSH_WINCU>/mcp/server.mjs"],
                }
            }
        }
    if name == "filmcraft":
        return {
            "mcpServers": {
                "filmcraft": {
                    "command": "python",
                    "args": [
                        "<PATH_TO_FILMCRAFT>/tools/fcs.py",
                        "mcp",
                        "--mode",
                        "bridge",
                    ],
                }
            }
        }
    return {
        "mcpServers": {
            name: {
                "command": "npx",
                "args": ["-y", f"@kohaku/{name}-mcp"],
            }
        }
    }


def package_custom_mcp(
    name: str,
    mcp_i18n: dict[str, Any],
    config_json_str: str,
) -> tuple[int, list[dict[str, Any]]]:
    zip_path = PACKAGES_MCPS_DIR / f"{name}.zip"
    config_out_path = PACKAGES_MCPS_DIR / f"{name}-mcp_config.json"
    config_out_path.write_text(f"{config_json_str}\n", encoding="utf-8")

    bundled_files: list[tuple[str, bytes]] = []

    if name == "dsh-wincu" and DSH_WINCU_ROOT.exists():
        top_files = ["package.json", "LICENSE", "README.md", "README.en.md"]
        for fname in top_files:
            fpath = DSH_WINCU_ROOT / fname
            if fpath.is_file():
                text = sanitize_text(fpath.read_text(encoding="utf-8", errors="replace"))
                bundled_files.append((fname, text.encode("utf-8")))

        for sub_dir in ["mcp", "client", "scripts", "docs/wiki"]:
            sub_path = DSH_WINCU_ROOT / sub_dir
            if not sub_path.exists():
                continue
            for fpath in sorted(sub_path.rglob("*")):
                if not fpath.is_file():
                    continue
                if any(part in SKIP_DIRS for part in fpath.parts):
                    continue
                if is_sensitive_filename(fpath.name):
                    continue
                if fpath.suffix.lower() not in ALLOWED_EXT:
                    continue
                if fpath.stat().st_size > MAX_SINGLE_FILE_BYTES:
                    continue
                rel = fpath.relative_to(DSH_WINCU_ROOT).as_posix()
                text = sanitize_text(fpath.read_text(encoding="utf-8", errors="replace"))
                bundled_files.append((rel, text.encode("utf-8")))

    elif name == "filmcraft" and FILMCRAFT_TOOLS_ROOT.exists():
        for fname in [
            "fcs.py",
            "fc_client.py",
            "mcp_client.py",
            "mcp_smoke.py",
            "storyboard.py",
        ]:
            fpath = FILMCRAFT_TOOLS_ROOT / fname
            if fpath.is_file():
                text = sanitize_text(fpath.read_text(encoding="utf-8", errors="replace"))
                bundled_files.append((f"tools/{fname}", text.encode("utf-8")))

    readme_vi_steps = "\n".join(
        f"{i + 1}. {step}" for i, step in enumerate(mcp_i18n["installStepsVi"])
    )
    readme_en_steps = "\n".join(
        f"{i + 1}. {step}" for i, step in enumerate(mcp_i18n["installStepsEn"])
    )
    readme_content = f"""# {mcp_i18n["titleEn"]} (`{name}`)

## Tiếng Việt
{mcp_i18n["descriptionVi"]}

- **Môi trường yêu cầu:** {mcp_i18n["runtimeVi"]}

### Các bước cài đặt
{readme_vi_steps}

### Kiểm tra sau khi cài
{mcp_i18n["verifyTipVi"]}

---

## English
{mcp_i18n["descriptionEn"]}

- **Runtime requirement:** {mcp_i18n["runtimeEn"]}

### Installation Steps
{readme_en_steps}

### Verify Connection
{mcp_i18n["verifyTipEn"]}
"""

    bundled_files.insert(0, ("mcp_config.json", f"{config_json_str}\n".encode("utf-8")))
    bundled_files.insert(1, ("README_INSTALL.md", readme_content.encode("utf-8")))

    manifest: list[dict[str, Any]] = []
    with zipfile.ZipFile(
        zip_path, mode="w", compression=zipfile.ZIP_DEFLATED, compresslevel=9
    ) as zf:
        for rel_posix, data in bundled_files:
            zf.writestr(f"{name}/{rel_posix}", data)
            manifest.append({"path": rel_posix, "sizeBytes": len(data)})

    zip_kb = max(1, math.ceil(zip_path.stat().st_size / 1024))
    return zip_kb, manifest


def build_custom_mcp_entry(mcp: dict[str, Any]) -> dict[str, Any]:
    mcp_id = str(mcp.get("id") or mcp.get("name") or "")
    name = str(mcp.get("name") or mcp_id)
    i18n = CUSTOM_MCPS_I18N[name]

    config_obj = build_mcp_config_object(name, "vi")
    config_json_str = json.dumps(config_obj, indent=2, ensure_ascii=False)
    zip_kb, manifest = package_custom_mcp(name, i18n, config_json_str)

    tools_list = []
    for tool in mcp.get("tools") or []:
        if not isinstance(tool, dict):
            continue
        t_name = str(tool.get("name") or "")
        en_summary = make_summary(
            sanitize_text(tool.get("description") or ""), 130
        )
        vi_summary = make_summary(translate_mcp_tool_vi(t_name, en_summary), 130)
        tools_list.append(
            {
                "name": t_name,
                "summaryVi": vi_summary,
                "summaryEn": en_summary,
            }
        )

    return {
        "id": mcp_id,
        "name": name,
        "titleVi": i18n["titleVi"],
        "titleEn": i18n["titleEn"],
        "version": i18n["version"],
        "transport": "stdio",
        "runtimeVi": i18n["runtimeVi"],
        "runtimeEn": i18n["runtimeEn"],
        "descriptionVi": i18n["descriptionVi"],
        "descriptionEn": i18n["descriptionEn"],
        "toolsCount": len(mcp.get("tools") or []),
        "tools": tools_list,
        "fileCount": len(manifest),
        "packageSizeKb": zip_kb,
        "zipUrl": f"/packages/mcps/{name}.zip",
        "configUrl": f"/packages/mcps/{name}-mcp_config.json",
        "files": manifest,
        "configSnippetVi": config_json_str,
        "configSnippetEn": config_json_str,
        "installStepsVi": i18n["installStepsVi"],
        "installStepsEn": i18n["installStepsEn"],
        "verifyTipVi": i18n["verifyTipVi"],
        "verifyTipEn": i18n["verifyTipEn"],
    }


def main() -> None:
    if not SOURCE_CATALOG_PATH.exists():
        raise FileNotFoundError(f"Missing catalog: {SOURCE_CATALOG_PATH}")

    raw_catalog = json.loads(SOURCE_CATALOG_PATH.read_text(encoding="utf-8"))
    raw_stacks = (
        json.loads(SOURCE_STACKS_PATH.read_text(encoding="utf-8"))
        if SOURCE_STACKS_PATH.exists()
        else {"stacks": []}
    )

    for folder in (PACKAGES_SKILLS_DIR, PACKAGES_MCPS_DIR):
        if folder.exists():
            shutil.rmtree(folder)
        folder.mkdir(parents=True, exist_ok=True)

    active_raw_skills = [
        s for s in (raw_catalog.get("skills") or []) if s.get("active") is not False
    ]

    indexed_names = {
        str(s.get("norm_name") or s.get("name") or "").lower()
        for s in active_raw_skills
    }
    dedicated_web_dirs: dict[str, pathlib.Path] = {}
    extra_candidates: dict[str, tuple[int, pathlib.Path]] = {}
    web_edition_folders = set(DEDICATED_WEB_AI_FOLDERS.values())

    for extra_root in EXTRA_SKILL_ROOTS:
        if not extra_root.exists():
            continue
        for d in sorted(extra_root.iterdir()):
            skill_md = d / "SKILL.md"
            if not d.is_dir() or not skill_md.exists():
                continue
            low_name = d.name.lower()
            if low_name in web_edition_folders:
                prev_web = dedicated_web_dirs.get(low_name)
                if prev_web is None or skill_md.stat().st_size > (prev_web / "SKILL.md").stat().st_size:
                    dedicated_web_dirs[low_name] = d
                continue
            if low_name in indexed_names:
                continue
            sz = skill_md.stat().st_size
            prev = extra_candidates.get(low_name)
            if prev is None or sz > prev[0]:
                extra_candidates[low_name] = (sz, d)

    for low_name in sorted(extra_candidates):
        _, skill_dir = extra_candidates[low_name]
        skill_md = skill_dir / "SKILL.md"
        raw_text = skill_md.read_text(encoding="utf-8", errors="replace")
        m = re.search(r"description:\s*(.+?)(?:\n[a-z_-]+:|\n---)", raw_text, re.S)
        desc = (
            re.sub(r"\s+", " ", m.group(1)).strip().lstrip(">-").strip().strip('"').strip("'")
            if m
            else ""
        )
        active_raw_skills.append(
            {
                "name": skill_dir.name,
                "norm_name": low_name,
                "tier": "workspace",
                "source": "workspace-archive",
                "plugin": None,
                "path": str(skill_md),
                "description": desc,
                "positive_description": desc,
                "negative_clauses": [],
                "active": True,
            }
        )

    used_slugs: set[str] = set()
    name_to_slug: dict[str, str] = {}
    skill_summaries: list[dict[str, Any]] = []
    skill_details: dict[str, dict[str, Any]] = {}

    for raw_skill in active_raw_skills:
        raw_name = str(raw_skill.get("name") or "")
        norm_name = str(raw_skill.get("norm_name") or raw_name)
        slug = make_slug(norm_name, used_slugs)
        name_to_slug.setdefault(raw_name.lower(), slug)
        name_to_slug.setdefault(slug, slug)

        title = make_title(raw_name)
        collection = classify_collection(raw_skill)
        domain = classify_domain(raw_skill)
        availability = classify_availability(raw_skill, slug)
        downloadable = availability != "antigravity-builtin"
        antigravity_only = availability != "portable"
        web_ai_ready = (
            availability == "portable" and slug not in LOCAL_ONLY_PORTABLE_SLUGS
        )

        plugin_name = raw_skill.get("plugin")

        raw_en = sanitize_text(
            raw_skill.get("positive_description") or raw_skill.get("description") or ""
        )
        when_to_use_en = SKILL_EN_OVERRIDES.get(slug, raw_en)
        when_to_use_vi = SKILL_VI_MAP.get(
            slug,
            f"Gói kỹ năng {title} hỗ trợ quy trình chuyên môn và tự động hóa tác vụ theo hướng dẫn chuẩn.",
        )

        summary_en = make_summary(when_to_use_en)
        summary_vi = make_summary(when_to_use_vi)

        not_for_en = [
            sanitize_text(item)
            for item in (raw_skill.get("negative_clauses") or [])
            if sanitize_text(item)
        ]
        not_for_vi = [translate_not_for_vi(item) for item in not_for_en]

        insights = build_skill_insights(
            slug=slug,
            title=title,
            domain=domain,
            availability=availability,
            summary_vi=summary_vi,
            summary_en=summary_en,
        )

        skill_md_path = pathlib.Path(str(raw_skill.get("path") or ""))
        if skill_md_path.exists():
            raw_md = skill_md_path.read_text(encoding="utf-8", errors="replace")
        else:
            raw_md = (
                f"---\nname: {slug}\ndescription: {when_to_use_en}\n---\n\n"
                f"# {title}\n\n{when_to_use_en}\n"
            )

        sanitized_full_md, body_md = split_frontmatter(sanitize_text(raw_md))
        web_folder_name = DEDICATED_WEB_AI_FOLDERS.get(slug)
        if web_ai_ready and web_folder_name and web_folder_name in dedicated_web_dirs:
            web_md_path = dedicated_web_dirs[web_folder_name] / "SKILL.md"
            raw_web_md = web_md_path.read_text(encoding="utf-8", errors="replace")
            _, web_body = split_frontmatter(sanitize_text(raw_web_md))
            web_ai_prompt = web_body.strip() + "\n"
        elif web_ai_ready:
            web_ai_prompt = build_web_ai_prompt(slug, title, summary_en, body_md)
        else:
            web_ai_prompt = None

        if downloadable:
            zip_kb, manifest = package_skill(
                slug=slug,
                title=title,
                summary_vi=summary_vi,
                summary_en=summary_en,
                skill_md_path=skill_md_path,
                sanitized_skill_md=sanitized_full_md,
                antigravity_only=antigravity_only,
                web_ai_prompt=web_ai_prompt,
            )
            zip_url: str | None = f"/packages/skills/{slug}.zip"
            file_count = len(manifest)
        else:
            zip_kb = 0
            manifest = []
            zip_url = None
            file_count = 0

        featured = slug in FEATURED_SLUGS
        skill_summaries.append(
            {
                "slug": slug,
                "name": raw_name,
                "title": title,
                "collection": collection,
                "domain": domain,
                "availability": availability,
                "downloadable": downloadable,
                "antigravityOnly": antigravity_only,
                "webAiReady": web_ai_ready,
                "plugin": plugin_name if isinstance(plugin_name, str) else None,
                "summaryVi": summary_vi,
                "summaryEn": summary_en,
                "fileCount": file_count,
                "packageSizeKb": zip_kb,
                "zipUrl": zip_url,
                "featured": featured,
            }
        )

        skill_details[slug] = {
            "slug": slug,
            "whenToUseVi": when_to_use_vi,
            "whenToUseEn": when_to_use_en,
            "notForVi": not_for_vi,
            "notForEn": not_for_en,
            "benefitsVi": insights["benefitsVi"],
            "benefitsEn": insights["benefitsEn"],
            "mechanismVi": insights["mechanismVi"],
            "mechanismEn": insights["mechanismEn"],
            "webAiPrompt": web_ai_prompt,
            "fullSkillMd": sanitized_full_md if downloadable else "",
            "bodyMarkdown": body_md if downloadable else "",
            "files": manifest,
            "relatedSlugs": [],
        }

    # Verify bilingual & packaging invariants
    missing_vi = [s["slug"] for s in skill_summaries if not s["summaryVi"]]
    missing_en = [s["slug"] for s in skill_summaries if not s["summaryEn"]]
    identical = [
        s["slug"] for s in skill_summaries if s["summaryVi"] == s["summaryEn"]
    ]
    cjk_leaks = [
        s["slug"]
        for s in skill_summaries
        if CJK_PATTERN.search(s["summaryVi"])
        or CJK_PATTERN.search(s["summaryEn"])
        or CJK_PATTERN.search(skill_details[s["slug"]]["whenToUseVi"])
        or CJK_PATTERN.search(skill_details[s["slug"]]["whenToUseEn"])
    ]
    builtin_with_zip = [
        s["slug"]
        for s in skill_summaries
        if s["availability"] == "antigravity-builtin"
        and (s["zipUrl"] is not None or (PACKAGES_SKILLS_DIR / f"{s['slug']}.zip").exists())
    ]
    assert not missing_vi, f"Missing summaryVi: {missing_vi}"
    assert not missing_en, f"Missing summaryEn: {missing_en}"
    assert not identical, f"Identical VI/EN summaries: {identical}"
    assert not cjk_leaks, f"CJK characters leaked into summaries: {cjk_leaks}"
    assert not builtin_with_zip, f"Built-in skills unexpectedly packaged: {builtin_with_zip}"

    # Related skills within same domain
    by_domain: dict[str, list[str]] = {}
    for item in skill_summaries:
        by_domain.setdefault(item["domain"], []).append(item["slug"])

    for item in skill_summaries:
        slug = item["slug"]
        peers = [s for s in by_domain.get(item["domain"], []) if s != slug]
        skill_details[slug]["relatedSlugs"] = peers[:3]

    skill_summaries.sort(
        key=lambda item: (
            0 if item["featured"] else 1,
            COLLECTION_ORDER.get(item["collection"], 9),
            item["title"].lower(),
        )
    )

    # Bilingual Stacks
    stacks_list = []
    for raw_stack in raw_stacks.get("stacks") or []:
        stack_id = str(raw_stack.get("id") or "")
        i18n_entry = STACKS_I18N.get(stack_id)
        stack_skills = []
        for s_name in raw_stack.get("skills") or []:
            low_key = str(s_name).lower()
            lookup_key = STACK_SKILL_ALIASES.get(low_key, low_key)
            resolved_slug = name_to_slug.get(lookup_key)
            if not resolved_slug:
                continue
            stack_skills.append(
                {
                    "name": resolved_slug if low_key in STACK_SKILL_ALIASES else str(s_name),
                    "slug": resolved_slug,
                }
            )
        assert all(item["slug"] for item in stack_skills), f"Null slug in stack {stack_id}"
        vi_data = (i18n_entry or {}).get("vi", {}) if i18n_entry else {}
        en_data = (i18n_entry or {}).get("en", {}) if i18n_entry else {}

        title_en = str(en_data.get("title") or raw_stack.get("title") or "")
        title_vi = str(vi_data.get("title") or title_en)
        when_en = sanitize_text(en_data.get("when") or raw_stack.get("when") or "")
        when_vi = sanitize_text(vi_data.get("when") or when_en)
        order_en = [
            sanitize_text(step)
            for step in (en_data.get("order") or raw_stack.get("order") or [])
        ]
        order_vi = [
            sanitize_text(step)
            for step in (vi_data.get("order") or order_en)
        ]

        stacks_list.append(
            {
                "id": stack_id,
                "titleVi": title_vi,
                "titleEn": title_en,
                "whenVi": when_vi,
                "whenEn": when_en,
                "skills": stack_skills,
                "plugins": [str(p) for p in (raw_stack.get("plugins") or [])],
                "mcps": [str(m) for m in (raw_stack.get("mcps") or [])],
                "orderVi": order_vi,
                "orderEn": order_en,
            }
        )

    # Plugins (separate portable vs antigravity-builtin, omit dsh-mcp-tools)
    plugins_list = []
    for raw_plugin in raw_catalog.get("plugins") or []:
        p_name = str(raw_plugin.get("name") or "")
        if p_name == "dsh-mcp-tools":
            continue
        p_i18n = PLUGINS_I18N.get(p_name, {})
        scope = "portable" if p_name in PORTABLE_PLUGINS else "antigravity-builtin"
        skill_slugs = [
            name_to_slug[str(s).lower()]
            for s in (raw_plugin.get("skills") or [])
            if str(s).lower() in name_to_slug
        ]
        mcps_count = len(raw_plugin.get("mcps") or [])

        display_en = p_i18n.get(
            "displayNameEn",
            str(raw_plugin.get("display_name") or make_title(p_name)),
        )
        display_vi = p_i18n.get("displayNameVi", display_en)
        desc_en = p_i18n.get(
            "descriptionEn", sanitize_text(raw_plugin.get("description") or "")
        )
        desc_vi = p_i18n.get("descriptionVi", desc_en)

        plugins_list.append(
            {
                "name": p_name,
                "scope": scope,
                "displayNameVi": display_vi,
                "displayNameEn": display_en,
                "version": str(raw_plugin.get("version") or "1.0.0"),
                "categoryVi": p_i18n.get("categoryVi", "Tiện ích mở rộng"),
                "categoryEn": p_i18n.get("categoryEn", "Extensions"),
                "descriptionVi": desc_vi,
                "descriptionEn": desc_en,
                "skillSlugs": skill_slugs,
                "mcpsCount": mcps_count,
                "installHintVi": build_plugin_install_hint_by_scope(
                    p_name, scope, "vi"
                ),
                "installHintEn": build_plugin_install_hint_by_scope(
                    p_name, scope, "en"
                ),
            }
        )
    plugins_list.sort(key=lambda item: (0 if item["scope"] == "portable" else 1, item["displayNameEn"].lower()))

    # Custom Self-Built MCPs ONLY (drop context7, gemini-api-docs, dropbox)
    mcps_list = [
        build_custom_mcp_entry(m)
        for m in (raw_catalog.get("mcps") or [])
        if str(m.get("name") or "") in CUSTOM_MCPS_I18N
    ]
    mcps_list.sort(key=lambda item: item["name"].lower())

    for mcp_item in mcps_list:
        zip_f = PROJECT_ROOT / "public" / mcp_item["zipUrl"].lstrip("/")
        cfg_f = PROJECT_ROOT / "public" / mcp_item["configUrl"].lstrip("/")
        assert zip_f.exists() and zip_f.stat().st_size > 0, f"Missing MCP zip: {zip_f}"
        assert cfg_f.exists() and cfg_f.stat().st_size > 0, f"Missing MCP config: {cfg_f}"

    stats = {
        "totalSkills": len(skill_summaries),
        "portableCount": sum(
            1 for s in skill_summaries if s["availability"] == "portable"
        ),
        "webAiCount": sum(1 for s in skill_summaries if s["webAiReady"]),
        "antigravityOnlyCount": sum(
            1 for s in skill_summaries if s["antigravityOnly"]
        ),
        "antigravityBuiltinCount": sum(
            1
            for s in skill_summaries
            if s["availability"] == "antigravity-builtin"
        ),
        "antigravityInstallableCount": sum(
            1
            for s in skill_summaries
            if s["availability"] == "antigravity-installable"
        ),
        "originalsCount": sum(
            1 for s in skill_summaries if s["collection"] == "originals"
        ),
        "ecosystemCount": sum(
            1 for s in skill_summaries if s["collection"] == "ecosystem"
        ),
        "coreCount": sum(1 for s in skill_summaries if s["collection"] == "core"),
        "totalPlugins": len(plugins_list),
        "portablePluginsCount": sum(
            1 for p in plugins_list if p["scope"] == "portable"
        ),
        "antigravityPluginsCount": sum(
            1 for p in plugins_list if p["scope"] == "antigravity-builtin"
        ),
        "totalMcps": len(mcps_list),
        "totalStacks": len(stacks_list),
    }

    index_payload = {
        "stats": stats,
        "skills": skill_summaries,
        "stacks": stacks_list,
        "plugins": plugins_list,
        "mcps": mcps_list,
    }

    INDEX_OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    INDEX_OUTPUT_PATH.write_text(
        json.dumps(index_payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    DETAILS_OUTPUT_PATH.write_text(
        json.dumps(skill_details, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    skill_zip_bytes = sum(p.stat().st_size for p in PACKAGES_SKILLS_DIR.glob("*.zip"))
    mcp_zip_bytes = sum(p.stat().st_size for p in PACKAGES_MCPS_DIR.glob("*.zip"))
    print(
        f"Verified {len(skill_summaries)}/{len(skill_summaries)} bilingual VI+EN skill summaries "
        f"(0 missing, 0 CJK leaks). Portable: {stats['portableCount']} (Web AI: {stats['webAiCount']}), "
        f"Antigravity-only: {stats['antigravityOnlyCount']} ({stats['antigravityBuiltinCount']} built-in + {stats['antigravityInstallableCount']} installable). "
        f"Skill zips: {len(list(PACKAGES_SKILLS_DIR.glob('*.zip')))} ({skill_zip_bytes / (1024 * 1024):.2f} MB), "
        f"Custom MCPs: {stats['totalMcps']} ({mcp_zip_bytes / 1024:.1f} KB)."
    )


if __name__ == "__main__":
    main()
