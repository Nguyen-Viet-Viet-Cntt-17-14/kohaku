"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Cpu,
  Download,
  Globe,
  Wrench,
} from "lucide-react";
import { usePreferences } from "@/context/preferences-context";
import {
  getDomainLabel,
  type CatalogStats,
  type SkillSummary,
} from "@/data/catalog";
import { formatMsg, getUiCopy } from "@/lib/i18n";

export function HomeContent({
  stats,
  starterSkills,
}: {
  stats: CatalogStats;
  starterSkills: SkillSummary[];
}) {
  const { preferences } = usePreferences();
  const lang = preferences.language;
  const copy = getUiCopy(lang);
  const home = copy.home;

  const portals = [
    {
      href: "/skills",
      title: home.portalSkillsTitle,
      summary: formatMsg(home.portalSkillsSummary, {
        portableCount: stats.portableCount,
        webAiCount: stats.webAiCount,
        antigravityOnlyCount: stats.antigravityOnlyCount,
        totalStacks: stats.totalStacks,
        totalMcps: stats.totalMcps,
      }),
      action: home.portalSkillsAction,
      icon: Cpu,
    },
    {
      href: "/tools",
      title: home.portalToolsTitle,
      summary: home.portalToolsSummary,
      action: home.portalToolsAction,
      icon: Wrench,
    },
    {
      href: "/guide",
      title: home.portalGuideTitle,
      summary: home.portalGuideSummary,
      action: home.portalGuideAction,
      icon: BookOpen,
    },
  ] as const;

  const upcomingSections = [
    { name: home.upcoming1Title, summary: home.upcoming1Summary },
    { name: home.upcoming2Title, summary: home.upcoming2Summary },
  ] as const;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section
        className="border-b py-12 sm:py-16"
        style={{ borderColor: "var(--kh-border)" }}
      >
        <div className="max-w-[72ch] space-y-5">
          <h1
            className="font-editorial text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl"
            style={{ color: "var(--kh-text)" }}
          >
            {home.heroTitle}
          </h1>
          <p
            className="text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--kh-text-muted)" }}
          >
            {home.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors"
              style={{
                backgroundColor: "var(--kh-accent)",
                color: "var(--kh-accent-ink)",
              }}
            >
              <span>{home.ctaSkills}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors"
              style={{
                backgroundColor: "var(--kh-surface)",
                borderColor: "var(--kh-border)",
                color: "var(--kh-text)",
              }}
            >
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>{home.ctaTools}</span>
            </Link>
            <Link
              href="/guide"
              className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium hover:underline"
              style={{ color: "var(--kh-accent)" }}
            >
              <span>{home.ctaGuide}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="hub-sections-heading"
        className="kh-section-py space-y-6"
      >
        <div className="space-y-1.5">
          <h2
            id="hub-sections-heading"
            className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: "var(--kh-text)" }}
          >
            {home.sectionsTitle}
          </h2>
          <p className="text-sm" style={{ color: "var(--kh-text-muted)" }}>
            {home.sectionsSubtitle}
          </p>
        </div>

        <div
          className="divide-y overflow-hidden rounded-2xl border"
          style={{
            backgroundColor: "var(--kh-surface)",
            borderColor: "var(--kh-border)",
          }}
        >
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <Link
                key={portal.href}
                href={portal.href}
                className="group grid grid-cols-1 gap-4 px-5 py-5 transition-colors sm:px-6 md:grid-cols-12 md:items-center"
                style={{ borderColor: "var(--kh-border)" }}
              >
                <div className="flex items-center gap-3.5 md:col-span-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: "var(--kh-accent-tint)",
                      color: "var(--kh-accent-tint-text)",
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3
                    className="text-base font-semibold group-hover:underline"
                    style={{ color: "var(--kh-text)" }}
                  >
                    {portal.title}
                  </h3>
                </div>

                <p
                  className="text-sm leading-relaxed md:col-span-6"
                  style={{ color: "var(--kh-text-muted)" }}
                >
                  {portal.summary}
                </p>

                <div className="flex items-center md:col-span-2 md:justify-end">
                  <span
                    className="inline-flex items-center gap-1 text-sm font-medium"
                    style={{ color: "var(--kh-accent)" }}
                  >
                    <span>{portal.action}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="starter-skills-heading"
        className="kh-section-py space-y-6 border-t"
        style={{ borderColor: "var(--kh-border)" }}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2
              id="starter-skills-heading"
              className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl"
              style={{ color: "var(--kh-text)" }}
            >
              {home.starterTitle}
            </h2>
            <p className="text-sm" style={{ color: "var(--kh-text-muted)" }}>
              {home.starterSubtitle}
            </p>
          </div>

          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
            style={{ color: "var(--kh-accent)" }}
          >
            <span>
              {formatMsg(home.starterViewAll, { count: stats.totalSkills })}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 kh-grid-gap md:grid-cols-2">
          {starterSkills.map((skill) => (
            <article
              key={skill.slug}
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
                      {getDomainLabel(skill.domain, lang)}
                    </span>
                    {skill.webAiReady && (
                      <span
                        className="inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium"
                        style={{
                          borderColor: "var(--kh-border)",
                          color: "var(--kh-text)",
                        }}
                      >
                        <Globe className="h-3 w-3" aria-hidden="true" />
                        <span>{copy.common.webAiBadge}</span>
                      </span>
                    )}
                  </div>
                  <span
                    className="text-xs tabular-nums"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    {skill.fileCount} {copy.common.filesUnit} ·{" "}
                    {skill.packageSizeKb} KB
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-semibold">
                    <Link
                      href={`/skills/${skill.slug}`}
                      className="hover:underline"
                      style={{ color: "var(--kh-text)" }}
                    >
                      {skill.title}
                    </Link>
                  </h3>
                  <p
                    className="mt-0.5 font-mono text-xs"
                    style={{ color: "var(--kh-text-muted)" }}
                  >
                    /{skill.slug}
                  </p>
                </div>

                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--kh-text-muted)" }}
                >
                  {lang === "vi" ? skill.summaryVi : skill.summaryEn}
                </p>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                style={{ borderColor: "var(--kh-border)" }}
              >
                {skill.zipUrl && (
                  <a
                    href={skill.zipUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: "var(--kh-accent)",
                      color: "var(--kh-accent-ink)",
                    }}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copy.common.downloadZip}</span>
                  </a>
                )}
                <Link
                  href={`/skills/${skill.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                  style={{ color: "var(--kh-text)" }}
                >
                  <span>{home.starterActionDetail}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="developing-sections-heading"
        className="kh-section-py space-y-5 border-t"
        style={{ borderColor: "var(--kh-border)" }}
      >
        <div className="max-w-[65ch] space-y-1.5">
          <h2
            id="developing-sections-heading"
            className="font-editorial text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: "var(--kh-text)" }}
          >
            {home.developingTitle}
          </h2>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--kh-text-muted)" }}
          >
            {home.developingSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 kh-grid-gap md:grid-cols-2">
          {upcomingSections.map((section) => (
            <div
              key={section.name}
              className="kh-surface-subtle kh-card-pad space-y-1.5"
            >
              <h3
                className="text-base font-semibold"
                style={{ color: "var(--kh-text)" }}
              >
                {section.name}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--kh-text-muted)" }}
              >
                {section.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
