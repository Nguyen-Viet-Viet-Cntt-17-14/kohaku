"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePreferences } from "@/context/preferences-context";
import { getUiCopy } from "@/lib/i18n";

function KohakuMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M14 2.5L24.5 9.2V18.8L14 25.5L3.5 18.8V9.2L14 2.5Z"
        fill="var(--kh-accent-tint)"
        stroke="var(--kh-accent)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M14 7.5L19.5 11.2V16.8L14 20.5L8.5 16.8V11.2L14 7.5Z"
        fill="var(--kh-accent)"
      />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { preferences, resolvedTheme, hydrated, updatePreferences } =
    usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);

  const lang = preferences.language;
  const copy = getUiCopy(lang).nav;

  useEffect(() => {
    if (pathname === "/") {
      document.title =
        lang === "vi"
          ? "Kohaku — Không gian công cụ số và thư viện kỹ năng AI"
          : "Kohaku — Digital Tools Hub & AI Skill Library";
    } else if (pathname === "/skills") {
      document.title = `${copy.skills} · Kohaku`;
    } else if (pathname === "/tools") {
      document.title = `${copy.tools} · Kohaku`;
    } else if (pathname === "/guide") {
      document.title = `${copy.guide} · Kohaku`;
    } else if (pathname === "/settings") {
      document.title = `${copy.settings} · Kohaku`;
    }
  }, [pathname, lang, copy.skills, copy.tools, copy.guide, copy.settings]);

  const navItems = [
    { href: "/", label: copy.home },
    { href: "/skills", label: copy.skills },
    { href: "/tools", label: copy.tools },
    { href: "/guide", label: copy.guide },
    { href: "/settings", label: copy.settings },
  ] as const;

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleTheme = () => {
    updatePreferences({
      theme: resolvedTheme === "dark" ? "light" : "dark",
    });
  };

  const toggleLanguage = () => {
    updatePreferences({
      language: lang === "vi" ? "en" : "vi",
    });
  };

  return (
    <header
      className="sticky top-0 z-40 border-b transition-colors"
      style={{
        backgroundColor: "var(--kh-bg)",
        borderColor: "var(--kh-border)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md py-1 pr-2 font-semibold tracking-tight transition-opacity hover:opacity-85"
          style={{ color: "var(--kh-text)" }}
          onClick={() => setMobileOpen(false)}
        >
          <KohakuMark />
          <span className="font-editorial text-xl tracking-tight">Kohaku</span>
        </Link>

        <nav
          aria-label={copy.mainAria}
          className="hidden items-center gap-0.5 md:flex lg:gap-1"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors lg:px-3"
                style={{
                  backgroundColor: active
                    ? "var(--kh-accent-tint)"
                    : "transparent",
                  color: active
                    ? "var(--kh-accent-tint-text)"
                    : "var(--kh-text-muted)",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={copy.switchLangAria}
            title={copy.switchLangAria}
            className="inline-flex h-9 items-center justify-center rounded-lg border px-2.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            style={{
              backgroundColor: "var(--kh-surface)",
              borderColor: "var(--kh-border)",
              color: "var(--kh-text)",
            }}
          >
            {lang === "vi" ? "VI" : "EN"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              hydrated && resolvedTheme === "dark"
                ? copy.switchToLight
                : copy.switchToDark
            }
            title={
              hydrated && resolvedTheme === "dark"
                ? copy.switchToLight
                : copy.switchToDark
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer"
            style={{
              backgroundColor: "var(--kh-surface)",
              borderColor: "var(--kh-border)",
              color: "var(--kh-text)",
            }}
          >
            {hydrated && resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? copy.closeMenu : copy.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors md:hidden cursor-pointer"
            style={{
              backgroundColor: "var(--kh-surface)",
              borderColor: "var(--kh-border)",
              color: "var(--kh-text)",
            }}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label={copy.mobileAria}
          className="border-t px-4 py-3 md:hidden"
          style={{
            backgroundColor: "var(--kh-surface)",
            borderColor: "var(--kh-border)",
          }}
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: active
                        ? "var(--kh-accent-tint)"
                        : "transparent",
                      color: active
                        ? "var(--kh-accent-tint-text)"
                        : "var(--kh-text)",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
