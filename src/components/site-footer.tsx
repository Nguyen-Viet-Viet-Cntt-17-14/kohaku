"use client";

import Link from "next/link";
import { usePreferences } from "@/context/preferences-context";
import { getUiCopy } from "@/lib/i18n";

export function SiteFooter() {
  const { preferences } = usePreferences();
  const copy = getUiCopy(preferences.language);

  return (
    <footer
      className="mt-auto border-t"
      style={{
        backgroundColor: "var(--kh-surface-subtle)",
        borderColor: "var(--kh-border)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p
            className="font-editorial text-lg font-medium"
            style={{ color: "var(--kh-text)" }}
          >
            Kohaku
          </p>
          <p className="text-sm" style={{ color: "var(--kh-text-muted)" }}>
            {copy.footer.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link
            href="/skills"
            className="transition-colors hover:underline"
            style={{ color: "var(--kh-text-muted)" }}
          >
            {copy.nav.skills}
          </Link>
          <Link
            href="/tools"
            className="transition-colors hover:underline"
            style={{ color: "var(--kh-text-muted)" }}
          >
            {copy.nav.tools}
          </Link>
          <Link
            href="/guide"
            className="transition-colors hover:underline"
            style={{ color: "var(--kh-text-muted)" }}
          >
            {copy.nav.guide}
          </Link>
          <Link
            href="/settings"
            className="transition-colors hover:underline"
            style={{ color: "var(--kh-text-muted)" }}
          >
            {copy.nav.settings}
          </Link>
        </div>
      </div>
    </footer>
  );
}
