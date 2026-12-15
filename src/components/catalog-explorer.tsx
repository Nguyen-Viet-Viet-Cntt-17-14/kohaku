"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Blocks,
  Cpu,
  Download,
  FileJson,
  FolderArchive,
  Globe,
  Layers,
  Package,
  Plug,
  Search,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { usePreferences } from "@/context/preferences-context";
import {
  getCollectionLabel,
  getDomainLabel,
  type CatalogIndexData,
  type DomainType,
} from "@/data/catalog";
import { formatMsg, getUiCopy } from "@/lib/i18n";

type CatalogTab = "portable" | "antigravity" | "stacks" | "plugins" | "mcps";
type PortableModeFilter = "all" | "web-ai" | "originals" | "community";
type AgFilter = "all" | "builtin" | "installable";
type DomainFilter = "all" | DomainType;
type PluginScopeFilter = "all" | "portable" | "antigravity-builtin";

const PAGE_SIZE = 24;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function CatalogExplorer({ catalog }: { catalog: CatalogIndexData }) {
  const { preferences } = usePreferences();
  const lang = preferences.language;
  const copy = getUiCopy(lang);
  const sCopy = copy.skills;

  const [activeTab, setActiveTab] = useState<CatalogTab>("portable");

  // Tab 1: Portable skills
  const [skillQuery, setSkillQuery] = useState("");
  const [portableMode, setPortableMode] = useState<PortableModeFilter>("all");
  const [domainFilter, setDomainFilter] = useState<DomainFilter>("all");
  const [visiblePortable, setVisiblePortable] = useState(PAGE_SIZE);

  // Tab 2: Antigravity-only skills
  const [agQuery, setAgQuery] = useState("");
  const [agFilter, setAgFilter] = useState<AgFilter>("all");
  const [visibleAg, setVisibleAg] = useState(PAGE_SIZE);

  // Tab 4: Plugins
  const [pluginQuery, setPluginQuery] = useState("");
  const [pluginScope, setPluginScope] = useState<PluginScopeFilter>("all");

  const portableSkills = useMemo(
    () => catalog.skills.filter((s) => s.availability === "portable"),
    [catalog.skills],
  );

  const antigravitySkills = useMemo(
    () => catalog.skills.filter((s) => s.antigravityOnly),
    [catalog.skills],
  );

  const tabs: {
    id: CatalogTab;
    label: string;
    count: number;
    icon: typeof Package;
  }[] = [
    {
      id: "portable",
      label: sCopy.tabSkills,
      count: catalog.stats.portableCount,
      icon: Package,
    },
    {
      id: "antigravity",
      label: sCopy.tabAntigravity,
      count: catalog.stats.antigravityOnlyCount,
      icon: Cpu,
    },
    {
      id: "stacks",
      label: sCopy.tabStacks,
      count: catalog.stats.totalStacks,
      icon: Layers,
    },
    {
      id: "plugins",
      label: sCopy.tabPlugins,
      count: catalog.stats.totalPlugins,
      icon: Blocks,
    },
    {
      id: "mcps",
      label: sCopy.tabMcps,
      count: catalog.stats.totalMcps,
      icon: Plug,
    },
  ];

  const portableModeFilters: { id: PortableModeFilter; label: string }[] = [
    { id: "all", label: sCopy.filterAll },
    { id: "web-ai", label: sCopy.filterWebAi },
    { id: "originals", label: sCopy.filterOriginals },
    { id: "community", label: sCopy.filterCommunity },
  ];

  const domainFilters: { id: DomainFilter; label: string }[] = [
    { id: "all", label: sCopy.allDomains },
    { id: "ai-agents", label: getDomainLabel("ai-agents", lang) },
    { id: "web-design", label: getDomainLabel("web-design", lang) },
    { id: "gamedev", label: getDomainLabel("gamedev", lang) },
    { id: "docs-media", label: getDomainLabel("docs-media", lang) },
    { id: "engineering", label: getDomainLabel("engineering", lang) },
  ];

  const agFilters: { id: AgFilter; label: string }[] = [
    { id: "all", label: sCopy.agFilterAll },
    { id: "builtin", label: sCopy.agFilterBuiltin },
    { id: "installable", label: sCopy.agFilterInstallable },
  ];

  const pluginScopeFilters: { id: PluginScopeFilter; label: string }[] = [
    { id: "all", label: sCopy.pluginScopeAll },
    { id: "portable", label: sCopy.pluginScopePortable },
    { id: "antigravity-builtin", label: sCopy.pluginScopeAntigravity },
  ];

  const skillBySlug = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of catalog.skills) {
      map.set(s.slug, s.title);
    }
    return map;
  }, [catalog.skills]);

  const filteredPortable = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    return portableSkills.filter((skill) => {
      if (portableMode === "web-ai" && !skill.webAiReady) {
        return false;
      }
      if (portableMode === "originals" && skill.collection !== "originals") {
        return false;
      }
      if (portableMode === "community" && skill.collection === "originals") {
        return false;
      }
      if (domainFilter !== "all" && skill.domain !== domainFilter) {
        return false;
      }
      if (!q) {
        return true;
      }
      const haystack = [
        skill.title,
        skill.slug,
        skill.summaryVi,
        skill.summaryEn,
        skill.plugin ?? "",
        getDomainLabel(skill.domain, lang),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [portableSkills, skillQuery, portableMode, domainFilter, lang]);

  const displayedPortable = useMemo(
    () => filteredPortable.slice(0, visiblePortable),
    [filteredPortable, visiblePortable],
  );

  const filteredAg = useMemo(() => {
    const q = agQuery.trim().toLowerCase();
    return antigravitySkills.filter((skill) => {
      if (
        agFilter === "builtin" &&
        skill.availability !== "antigravity-builtin"
      ) {
        return false;
      }
      if (
        agFilter === "installable" &&
        skill.availability !== "antigravity-installable"
      ) {
        return false;
      }
      if (!q) {
        return true;
      }
      const haystack = [
        skill.title,
        skill.slug,
        skill.summaryVi,
        skill.summaryEn,
        skill.plugin ?? "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [antigravitySkills, agQuery, agFilter]);

  const displayedAg = useMemo(
    () => filteredAg.slice(0, visibleAg),
    [filteredAg, visibleAg],
  );

  const filteredPlugins = useMemo(() => {
    const q = pluginQuery.trim().toLowerCase();
    return catalog.plugins.filter((plugin) => {
      if (pluginScope !== "all" && plugin.scope !== pluginScope) {
        return false;
      }
      if (!q) {
        return true;
      }
      const display =
        lang === "vi" ? plugin.displayNameVi : plugin.displayNameEn;
      const desc = lang === "vi" ? plugin.descriptionVi : plugin.descriptionEn;
      const cat = lang === "vi" ? plugin.categoryVi : plugin.categoryEn;
      const haystack = `${display} ${plugin.name} ${desc} ${cat}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [catalog.plugins, pluginQuery, pluginScope, lang]);

  const hasPortableFilters =
    skillQuery.trim() !== "" ||
    portableMode !== "all" ||
    domainFilter !== "all";

  const hasAgFilters = agQuery.trim() !== "" || agFilter !== "all";

  return (
    <div className="mx-auto max-w-6xl px-4 kh-section-py sm:px-6">
      <div className="mb-8 max-w-[74ch] space-y-3">
        <h1
          className="font-editorial text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: "var(--kh-text)" }}
        >
          {sCopy.pageTitle}
        </h1>
        <p
          className="text-base leading-relaxed"
          style={{ color: "var(--kh-text-muted)" }}
        >
          {formatMsg(sCopy.pageSubtitle, {
            portableCount: catalog.stats.portableCount,
            webAiCount: catalog.stats.webAiCount,
            antigravityOnlyCount: catalog.stats.antigravityOnlyCount,
            totalMcps: catalog.stats.totalMcps,
          })}
        </p>
      </div>

      <div className="space-y-6">
        <div
          role="tablist"
          aria-label={sCopy.tabsAria}
          className="flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                style={
                  selected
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
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                <span
                  className="rounded-md px-1.5 py-0.5 text-xs tabular-nums"
                  style={
                    selected
                      ? {
                          backgroundColor: "rgba(0, 0, 0, 0.16)",
                          color: "var(--kh-accent-ink)",
                        }
                      : {
                          backgroundColor: "var(--kh-surface-subtle)",
                          color: "var(--kh-text-muted)",
                        }
                  }
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Portable & Web AI Skills */}
        {activeTab === "portable" && (
          <div
            role="tabpanel"
            id="panel-portable"
            aria-labelledby="tab-portable"
            className="space-y-6"
          >
            <div className="kh-surface kh-card-pad space-y-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
                    style={{ color: "var(--kh-text-muted)" }}
                    aria-hidden="true"
                  />
                  <label htmlFor="catalog-skills-search" className="sr-only">
                    {sCopy.searchSkillsLabel}
                  </label>
                  <input
                    id="catalog-skills-search"
                    type="search"
                    value={skillQuery}
                    onChange={(e) => {
                      setSkillQuery(e.target.value);
                      setVisiblePortable(PAGE_SIZE);
                    }}
                    placeholder={sCopy.searchSkillsPlaceholder}
                    className="w-full rounded-lg border py-2.5 pr-9 pl-10 text-sm transition-colors"
                    style={{
                      backgroundColor: "var(--kh-bg)",
                      borderColor: "var(--kh-border)",
                      color: "var(--kh-text)",
                    }}
                  />
                  {skillQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSkillQuery("");
                        setVisiblePortable(PAGE_SIZE);
                      }}
                      aria-label={sCopy.clearSearch}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 cursor-pointer"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label={sCopy.filterModeAria}
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {portableModeFilters.map((filter) => {
                    const selected = portableMode === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => {
                          setPortableMode(filter.id);
                          setVisiblePortable(PAGE_SIZE);
                        }}
                        aria-pressed={selected}
                        className="rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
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
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-3 border-t pt-3"
                style={{ borderColor: "var(--kh-border)" }}
              >
                <div
                  role="group"
                  aria-label={sCopy.filterDomainAria}
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {domainFilters.map((filter) => {
                    const selected = domainFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => {
                          setDomainFilter(filter.id);
                          setVisiblePortable(PAGE_SIZE);
                        }}
                        aria-pressed={selected}
                        className="rounded-md border px-2.5 py-1 text-xs transition-colors cursor-pointer"
                        style={{
                          backgroundColor: selected
                            ? "var(--kh-accent-tint)"
                            : "transparent",
                          borderColor: selected
                            ? "var(--kh-accent)"
                            : "var(--kh-border)",
                          color: selected
                            ? "var(--kh-accent-tint-text)"
                            : "var(--kh-text-muted)",
                        }}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  className="flex items-center gap-3 text-xs tabular-nums"
                  style={{ color: "var(--kh-text-muted)" }}
                >
                  <span>
                    {formatMsg(sCopy.showingCount, {
                      shown: displayedPortable.length,
                      matched: filteredPortable.length,
                      total: portableSkills.length,
                    })}
                  </span>
                  {hasPortableFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setSkillQuery("");
                        setPortableMode("all");
                        setDomainFilter("all");
                        setVisiblePortable(PAGE_SIZE);
                      }}
                      className="font-medium underline cursor-pointer"
                      style={{ color: "var(--kh-accent)" }}
                    >
                      {sCopy.clearFilters}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {filteredPortable.length === 0 ? (
              <div className="kh-surface kh-card-pad py-12 text-center">
                <p
                  className="text-base font-medium"
                  style={{ color: "var(--kh-text)" }}
                >
                  {sCopy.emptyTitle}
                </p>
                <p
                  className="mt-1.5 text-sm"
                  style={{ color: "var(--kh-text-muted)" }}
                >
                  {sCopy.emptySubtitle}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSkillQuery("");
                    setPortableMode("all");
                    setDomainFilter("all");
                    setVisiblePortable(PAGE_SIZE);
                  }}
                  className="mt-4 inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium cursor-pointer"
                  style={{
                    backgroundColor: "var(--kh-accent)",
                    color: "var(--kh-accent-ink)",
                  }}
                >
                  {formatMsg(sCopy.resetEmpty, {
                    total: portableSkills.length,
                  })}
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 kh-grid-gap md:grid-cols-2 lg:grid-cols-3">
                  {displayedPortable.map((skill) => (
                    <article
                      key={skill.slug}
                      className="kh-surface kh-card-pad flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="rounded-md px-2 py-0.5 text-xs font-medium"
                            style={{
                              backgroundColor: "var(--kh-accent-tint)",
                              color: "var(--kh-accent-tint-text)",
                            }}
                          >
                            {getDomainLabel(skill.domain, lang)}
                          </span>

                          <div className="flex items-center gap-1.5">
                            {skill.webAiReady && (
                              <span
                                className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium"
                                style={{
                                  borderColor: "var(--kh-border)",
                                  color: "var(--kh-text)",
                                }}
                              >
                                <Globe
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                <span>{copy.common.webAiBadge}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div>
                          <h2 className="text-base font-semibold leading-snug">
                            <Link
                              href={`/skills/${skill.slug}`}
                              className="hover:underline"
                              style={{ color: "var(--kh-text)" }}
                            >
                              {skill.title}
                            </Link>
                          </h2>
                          <p
                            className="mt-0.5 font-mono text-xs"
                            style={{ color: "var(--kh-text-muted)" }}
                          >
                            /{skill.slug} ·{" "}
                            {getCollectionLabel(skill.collection, lang)}
                          </p>
                        </div>

                        <p
                          className="line-clamp-3 text-xs leading-relaxed sm:text-sm"
                          style={{ color: "var(--kh-text-muted)" }}
                        >
                          {lang === "vi" ? skill.summaryVi : skill.summaryEn}
                        </p>
                      </div>

                      <div
                        className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                        style={{ borderColor: "var(--kh-border)" }}
                      >
                        <span
                          className="text-xs tabular-nums"
                          style={{ color: "var(--kh-text-muted)" }}
                        >
                          {skill.fileCount} {copy.common.filesUnit} ·{" "}
                          {skill.packageSizeKb} KB
                        </span>

                        <div className="flex items-center gap-2">
                          {skill.zipUrl && (
                            <a
                              href={skill.zipUrl}
                              download
                              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors"
                              style={{
                                backgroundColor: "var(--kh-accent)",
                                color: "var(--kh-accent-ink)",
                              }}
                            >
                              <Download
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>{copy.common.downloadZip}</span>
                            </a>
                          )}
                          <Link
                            href={`/skills/${skill.slug}`}
                            className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors"
                            style={{
                              backgroundColor: "var(--kh-surface-subtle)",
                              borderColor: "var(--kh-border)",
                              color: "var(--kh-text)",
                            }}
                          >
                            <span>{copy.common.details}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {visiblePortable < filteredPortable.length && (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisiblePortable((prev) => prev + PAGE_SIZE)
                      }
                      className="rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: "var(--kh-surface)",
                        borderColor: "var(--kh-border)",
                        color: "var(--kh-text)",
                      }}
                    >
                      {formatMsg(sCopy.loadMore, {
                        count: Math.min(
                          PAGE_SIZE,
                          filteredPortable.length - visiblePortable,
                        ),
                      })}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Antigravity-Only Skills */}
        {activeTab === "antigravity" && (
          <div
            role="tabpanel"
            id="panel-antigravity"
            aria-labelledby="tab-antigravity"
            className="space-y-6"
          >
            <div className="kh-surface-subtle kh-card-pad space-y-1.5">
              <h2
                className="text-base font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {sCopy.agBannerTitle}
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {sCopy.agBannerDesc}
              </p>
            </div>

            <div className="kh-surface kh-card-pad space-y-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
                    style={{ color: "var(--kh-text-muted)" }}
                    aria-hidden="true"
                  />
                  <label htmlFor="ag-skills-search" className="sr-only">
                    {sCopy.searchSkillsLabel}
                  </label>
                  <input
                    id="ag-skills-search"
                    type="search"
                    value={agQuery}
                    onChange={(e) => {
                      setAgQuery(e.target.value);
                      setVisibleAg(PAGE_SIZE);
                    }}
                    placeholder={sCopy.searchSkillsPlaceholder}
                    className="w-full rounded-lg border py-2.5 pr-9 pl-10 text-sm transition-colors"
                    style={{
                      backgroundColor: "var(--kh-bg)",
                      borderColor: "var(--kh-border)",
                      color: "var(--kh-text)",
                    }}
                  />
                  {agQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setAgQuery("");
                        setVisibleAg(PAGE_SIZE);
                      }}
                      aria-label={sCopy.clearSearch}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 cursor-pointer"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label={sCopy.filterModeAria}
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {agFilters.map((filter) => {
                    const selected = agFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => {
                          setAgFilter(filter.id);
                          setVisibleAg(PAGE_SIZE);
                        }}
                        aria-pressed={selected}
                        className="rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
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
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="flex items-center justify-between gap-3 border-t pt-3 text-xs tabular-nums"
                style={{
                  borderColor: "var(--kh-border)",
                  color: "var(--kh-text-muted)",
                }}
              >
                <span>
                  {formatMsg(sCopy.showingCount, {
                    shown: displayedAg.length,
                    matched: filteredAg.length,
                    total: antigravitySkills.length,
                  })}
                </span>
                {hasAgFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setAgQuery("");
                      setAgFilter("all");
                      setVisibleAg(PAGE_SIZE);
                    }}
                    className="font-medium underline cursor-pointer"
                    style={{ color: "var(--kh-accent)" }}
                  >
                    {sCopy.clearFilters}
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 kh-grid-gap md:grid-cols-2 lg:grid-cols-3">
                {displayedAg.map((skill) => {
                  const isInstallable =
                    skill.availability === "antigravity-installable";
                  return (
                    <article
                      key={skill.slug}
                      className="kh-surface kh-card-pad flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="rounded-md px-2 py-0.5 text-xs font-medium"
                            style={{
                              backgroundColor: "var(--kh-accent-tint)",
                              color: "var(--kh-accent-tint-text)",
                            }}
                          >
                            {isInstallable
                              ? copy.common.antigravityInstallBadge
                              : copy.common.antigravityBuiltinBadge}
                          </span>
                          <span
                            className="text-xs"
                            style={{ color: "var(--kh-text-muted)" }}
                          >
                            {getDomainLabel(skill.domain, lang)}
                          </span>
                        </div>

                        <div>
                          <h2 className="text-base font-semibold leading-snug">
                            <Link
                              href={`/skills/${skill.slug}`}
                              className="hover:underline"
                              style={{ color: "var(--kh-text)" }}
                            >
                              {skill.title}
                            </Link>
                          </h2>
                          <p
                            className="mt-0.5 font-mono text-xs"
                            style={{ color: "var(--kh-text-muted)" }}
                          >
                            /{skill.slug}
                            {skill.plugin ? ` · ${skill.plugin}` : ""}
                          </p>
                        </div>

                        <p
                          className="line-clamp-3 text-xs leading-relaxed sm:text-sm"
                          style={{ color: "var(--kh-text-muted)" }}
                        >
                          {lang === "vi" ? skill.summaryVi : skill.summaryEn}
                        </p>
                      </div>

                      <div
                        className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                        style={{ borderColor: "var(--kh-border)" }}
                      >
                        <span
                          className="text-xs tabular-nums"
                          style={{ color: "var(--kh-text-muted)" }}
                        >
                          {isInstallable
                            ? `${skill.fileCount} ${copy.common.filesUnit} · ${skill.packageSizeKb} KB`
                            : sCopy.agBuiltinCardMeta}
                        </span>

                        <div className="flex items-center gap-2">
                          {isInstallable && skill.zipUrl && (
                            <a
                              href={skill.zipUrl}
                              download
                              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors"
                              style={{
                                backgroundColor: "var(--kh-accent)",
                                color: "var(--kh-accent-ink)",
                              }}
                            >
                              <Download
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>{copy.common.downloadZip}</span>
                            </a>
                          )}
                          <Link
                            href={`/skills/${skill.slug}`}
                            className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors"
                            style={{
                              backgroundColor: "var(--kh-surface-subtle)",
                              borderColor: "var(--kh-border)",
                              color: "var(--kh-text)",
                            }}
                          >
                            <span>
                              {isInstallable
                                ? copy.common.details
                                : sCopy.agViewGuideBtn}
                            </span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {visibleAg < filteredAg.length && (
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleAg((prev) => prev + PAGE_SIZE)}
                    className="rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: "var(--kh-surface)",
                      borderColor: "var(--kh-border)",
                      color: "var(--kh-text)",
                    }}
                  >
                    {formatMsg(sCopy.loadMore, {
                      count: Math.min(
                        PAGE_SIZE,
                        filteredAg.length - visibleAg,
                      ),
                    })}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: Stacks */}
        {activeTab === "stacks" && (
          <div
            role="tabpanel"
            id="panel-stacks"
            aria-labelledby="tab-stacks"
            className="grid grid-cols-1 kh-grid-gap lg:grid-cols-2"
          >
            {catalog.stacks.map((stack) => {
              const title = lang === "vi" ? stack.titleVi : stack.titleEn;
              const when = lang === "vi" ? stack.whenVi : stack.whenEn;
              const order = lang === "vi" ? stack.orderVi : stack.orderEn;
              return (
                <article
                  key={stack.id}
                  className="kh-surface kh-card-pad flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2
                        className="text-lg font-semibold"
                        style={{ color: "var(--kh-text)" }}
                      >
                        {title}
                      </h2>
                      <span
                        className="rounded-md px-2 py-0.5 text-xs font-medium tabular-nums"
                        style={{
                          backgroundColor: "var(--kh-accent-tint)",
                          color: "var(--kh-accent-tint-text)",
                        }}
                      >
                        {formatMsg(sCopy.stackCountLabel, {
                          count: stack.skills.length,
                        })}
                      </span>
                    </div>

                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      <span
                        className="font-medium"
                        style={{ color: "var(--kh-text)" }}
                      >
                        {sCopy.stackWhenLabel}{" "}
                      </span>
                      {when}
                    </p>

                    {order.length > 0 && (
                      <div className="kh-surface-subtle space-y-1.5 p-3.5">
                        <p
                          className="text-xs font-semibold"
                          style={{ color: "var(--kh-text)" }}
                        >
                          {sCopy.stackOrderTitle}
                        </p>
                        <ol
                          className="list-decimal space-y-1 pl-4 text-xs leading-relaxed"
                          style={{ color: "var(--kh-text-muted)" }}
                        >
                          {order.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>

                  <div
                    className="space-y-2 border-t pt-3"
                    style={{ borderColor: "var(--kh-border)" }}
                  >
                    <p
                      className="text-xs font-medium"
                      style={{ color: "var(--kh-text-muted)" }}
                    >
                      {sCopy.stackSkillsHeading}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {stack.skills.map((ref) =>
                        ref.slug ? (
                          <Link
                            key={ref.name}
                            href={`/skills/${ref.slug}`}
                            title={skillBySlug.get(ref.slug) ?? ref.name}
                            className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-xs transition-colors hover:underline"
                            style={{
                              backgroundColor: "var(--kh-bg)",
                              borderColor: "var(--kh-border)",
                              color: "var(--kh-accent)",
                            }}
                          >
                            <span>{ref.name}</span>
                            <ArrowUpRight
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          </Link>
                        ) : (
                          <span
                            key={ref.name}
                            className="rounded-md border px-2.5 py-1 font-mono text-xs"
                            style={{
                              borderColor: "var(--kh-border)",
                              color: "var(--kh-text-muted)",
                            }}
                          >
                            {ref.name}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* TAB 4: Plugins */}
        {activeTab === "plugins" && (
          <div
            role="tabpanel"
            id="panel-plugins"
            aria-labelledby="tab-plugins"
            className="space-y-6"
          >
            <div className="kh-surface kh-card-pad flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
                  style={{ color: "var(--kh-text-muted)" }}
                  aria-hidden="true"
                />
                <label htmlFor="plugins-search" className="sr-only">
                  {sCopy.searchPluginsLabel}
                </label>
                <input
                  id="plugins-search"
                  type="search"
                  value={pluginQuery}
                  onChange={(e) => setPluginQuery(e.target.value)}
                  placeholder={sCopy.searchPluginsPlaceholder}
                  className="w-full rounded-lg border py-2.5 pr-9 pl-10 text-sm"
                  style={{
                    backgroundColor: "var(--kh-bg)",
                    borderColor: "var(--kh-border)",
                    color: "var(--kh-text)",
                  }}
                />
                {pluginQuery && (
                  <button
                    type="button"
                    onClick={() => setPluginQuery("")}
                    aria-label={sCopy.clearSearch}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 cursor-pointer"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div
                role="group"
                aria-label={sCopy.filterPluginScopeAria}
                className="flex flex-wrap items-center gap-1.5"
              >
                {pluginScopeFilters.map((filter) => {
                  const selected = pluginScope === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setPluginScope(filter.id)}
                      aria-pressed={selected}
                      className="rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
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
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 kh-grid-gap md:grid-cols-2">
              {filteredPlugins.map((plugin) => {
                const display =
                  lang === "vi" ? plugin.displayNameVi : plugin.displayNameEn;
                const category =
                  lang === "vi" ? plugin.categoryVi : plugin.categoryEn;
                const desc =
                  lang === "vi" ? plugin.descriptionVi : plugin.descriptionEn;
                const hint =
                  lang === "vi" ? plugin.installHintVi : plugin.installHintEn;
                const isPortable = plugin.scope === "portable";

                return (
                  <article
                    key={plugin.name}
                    className="kh-surface kh-card-pad flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="rounded-md px-2.5 py-0.5 text-xs font-medium"
                            style={{
                              backgroundColor: "var(--kh-accent-tint)",
                              color: "var(--kh-accent-tint-text)",
                            }}
                          >
                            {isPortable
                              ? sCopy.pluginBadgePortable
                              : sCopy.pluginBadgeAntigravity}
                          </span>
                          <span
                            className="rounded-md border px-2 py-0.5 text-xs"
                            style={{
                              borderColor: "var(--kh-border)",
                              color: "var(--kh-text-muted)",
                            }}
                          >
                            {category}
                          </span>
                        </div>
                        <span
                          className="font-mono text-xs tabular-nums"
                          style={{ color: "var(--kh-text-muted)" }}
                        >
                          v{plugin.version}
                        </span>
                      </div>

                      <div>
                        <h2
                          className="text-base font-semibold"
                          style={{ color: "var(--kh-text)" }}
                        >
                          {display}
                        </h2>
                        <p
                          className="font-mono text-xs"
                          style={{ color: "var(--kh-text-muted)" }}
                        >
                          {plugin.name}
                        </p>
                      </div>

                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--kh-text-muted)" }}
                      >
                        {desc}
                      </p>

                      {plugin.skillSlugs.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {plugin.skillSlugs.slice(0, 6).map((slug) => (
                            <Link
                              key={slug}
                              href={`/skills/${slug}`}
                              className="rounded-md border px-2 py-0.5 font-mono text-xs hover:underline"
                              style={{
                                borderColor: "var(--kh-border)",
                                color: "var(--kh-accent)",
                              }}
                            >
                              {slug}
                            </Link>
                          ))}
                          {plugin.skillSlugs.length > 6 && (
                            <span
                              className="px-1.5 py-0.5 text-xs tabular-nums"
                              style={{ color: "var(--kh-text-muted)" }}
                            >
                              {formatMsg(sCopy.pluginMoreSkills, {
                                count: plugin.skillSlugs.length - 6,
                              })}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <div
                      className="space-y-1 border-t pt-3 text-xs"
                      style={{
                        borderColor: "var(--kh-border)",
                        color: "var(--kh-text-muted)",
                      }}
                    >
                      <p className="tabular-nums">
                        {formatMsg(sCopy.pluginSummaryStats, {
                          skills: plugin.skillSlugs.length,
                          mcps: plugin.mcpsCount,
                        })}
                      </p>
                      <p>{hint}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: Custom Self-Built MCP Servers */}
        {activeTab === "mcps" && (
          <div
            role="tabpanel"
            id="panel-mcps"
            aria-labelledby="tab-mcps"
            className="space-y-6"
          >
            <div className="kh-surface-subtle kh-card-pad">
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {sCopy.mcpIntroBanner}
              </p>
            </div>

            <div className="space-y-6">
              {catalog.mcps.map((mcp) => {
                const title = lang === "vi" ? mcp.titleVi : mcp.titleEn;
                const runtime = lang === "vi" ? mcp.runtimeVi : mcp.runtimeEn;
                const desc =
                  lang === "vi" ? mcp.descriptionVi : mcp.descriptionEn;
                const steps =
                  lang === "vi" ? mcp.installStepsVi : mcp.installStepsEn;
                const verifyTip =
                  lang === "vi" ? mcp.verifyTipVi : mcp.verifyTipEn;
                const configSnippet =
                  lang === "vi" ? mcp.configSnippetVi : mcp.configSnippetEn;

                return (
                  <article
                    key={mcp.id}
                    className="kh-surface kh-card-pad space-y-5"
                  >
                    <div className="flex flex-col gap-4 border-b pb-4 lg:flex-row lg:items-start lg:justify-between" style={{ borderColor: "var(--kh-border)" }}>
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className="rounded-md px-2.5 py-0.5 font-medium"
                            style={{
                              backgroundColor: "var(--kh-accent-tint)",
                              color: "var(--kh-accent-tint-text)",
                            }}
                          >
                            {sCopy.mcpStdioBadge}
                          </span>
                          <span
                            className="rounded-md border px-2 py-0.5 font-mono tabular-nums"
                            style={{
                              borderColor: "var(--kh-border)",
                              color: "var(--kh-text-muted)",
                            }}
                          >
                            v{mcp.version}
                          </span>
                          <span
                            className="rounded-md border px-2 py-0.5 tabular-nums"
                            style={{
                              borderColor: "var(--kh-border)",
                              color: "var(--kh-text-muted)",
                            }}
                          >
                            {formatMsg(sCopy.mcpToolsCount, {
                              count: mcp.toolsCount,
                            })}
                          </span>
                        </div>

                        <div>
                          <h2
                            className="text-xl font-semibold"
                            style={{ color: "var(--kh-text)" }}
                          >
                            {title}
                          </h2>
                          <p
                            className="mt-0.5 font-mono text-xs"
                            style={{ color: "var(--kh-accent)" }}
                          >
                            {mcp.name} · {runtime}
                          </p>
                        </div>

                        <p
                          className="max-w-[72ch] text-sm leading-relaxed"
                          style={{ color: "var(--kh-text-muted)" }}
                        >
                          {desc}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <a
                          href={mcp.zipUrl}
                          download
                          className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors"
                          style={{
                            backgroundColor: "var(--kh-accent)",
                            color: "var(--kh-accent-ink)",
                          }}
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {sCopy.mcpDownloadZipBtn} ({mcp.packageSizeKb} KB)
                          </span>
                        </a>
                        <a
                          href={mcp.configUrl}
                          download
                          className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors"
                          style={{
                            backgroundColor: "var(--kh-surface-subtle)",
                            borderColor: "var(--kh-border)",
                            color: "var(--kh-text)",
                          }}
                        >
                          <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{sCopy.mcpDownloadConfigBtn}</span>
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      <div className="space-y-4 lg:col-span-7">
                        <div className="space-y-2.5">
                          <h3
                            className="text-sm font-semibold"
                            style={{ color: "var(--kh-text)" }}
                          >
                            {sCopy.mcpInstallStepsTitle}
                          </h3>
                          <ol
                            className="list-decimal space-y-2 pl-5 text-sm leading-relaxed"
                            style={{ color: "var(--kh-text-muted)" }}
                          >
                            {steps.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ol>
                        </div>

                        <div className="kh-surface-subtle p-3.5 text-xs leading-relaxed">
                          <span
                            className="font-semibold"
                            style={{ color: "var(--kh-text)" }}
                          >
                            {sCopy.mcpVerifyTitle}{" "}
                          </span>
                          <span style={{ color: "var(--kh-text-muted)" }}>
                            {verifyTip}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-4 lg:col-span-5">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="text-xs font-semibold"
                              style={{ color: "var(--kh-text)" }}
                            >
                              {sCopy.mcpConfigTitle}
                            </span>
                            <CopyButton
                              text={configSnippet}
                              label={sCopy.copyJson}
                              copiedLabel={sCopy.copiedJson}
                            />
                          </div>
                          <pre
                            className="kh-surface-subtle overflow-x-auto p-3.5 font-mono text-xs leading-relaxed"
                            style={{ color: "var(--kh-text)" }}
                          >
                            <code>{configSnippet}</code>
                          </pre>
                        </div>

                        {mcp.tools.length > 0 && (
                          <div className="space-y-2">
                            <p
                              className="text-xs font-semibold"
                              style={{ color: "var(--kh-text)" }}
                            >
                              {sCopy.mcpToolsTitle}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {mcp.tools.slice(0, 10).map((tool) => (
                                <span
                                  key={tool.name}
                                  title={
                                    lang === "vi"
                                      ? tool.summaryVi
                                      : tool.summaryEn
                                  }
                                  className="rounded-md border px-2 py-0.5 font-mono text-xs"
                                  style={{
                                    backgroundColor: "var(--kh-bg)",
                                    borderColor: "var(--kh-border)",
                                    color: "var(--kh-text)",
                                  }}
                                >
                                  {tool.name}
                                </span>
                              ))}
                              {mcp.tools.length > 10 && (
                                <span
                                  className="px-1.5 py-0.5 text-xs tabular-nums"
                                  style={{ color: "var(--kh-text-muted)" }}
                                >
                                  +{mcp.tools.length - 10}
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        <details
                          className="rounded-xl border px-3.5 py-2.5 text-xs"
                          style={{
                            backgroundColor: "var(--kh-surface-subtle)",
                            borderColor: "var(--kh-border)",
                          }}
                        >
                          <summary
                            className="flex items-center gap-2 font-semibold cursor-pointer"
                            style={{ color: "var(--kh-text)" }}
                          >
                            <FolderArchive
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span className="tabular-nums">
                              {formatMsg(sCopy.mcpFilesTitle, {
                                count: mcp.fileCount,
                                size: mcp.packageSizeKb,
                              })}
                            </span>
                          </summary>
                          <ul
                            className="mt-2.5 max-h-48 space-y-1 overflow-y-auto border-t pt-2 font-mono"
                            style={{
                              borderColor: "var(--kh-border)",
                              color: "var(--kh-text-muted)",
                            }}
                          >
                            {mcp.files.map((file) => (
                              <li
                                key={file.path}
                                className="flex items-center justify-between gap-2"
                              >
                                <span className="truncate">
                                  {mcp.name}/{file.path}
                                </span>
                                <span className="shrink-0 tabular-nums">
                                  {formatFileSize(file.sizeBytes)}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </details>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
