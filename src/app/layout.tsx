import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PreferencesProvider } from "@/context/preferences-context";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Kohaku — Không gian web đa năng",
    template: "%s · Kohaku",
  },
  description:
    "Cổng trung tâm kết nối các phân khu web độc lập trên Next.js và Vercel: AI Skills & Agents, Tools, cùng các module mở rộng theo nhu cầu.",
};

const PREFERENCES_INIT_SCRIPT = `
(function() {
  try {
    var raw = localStorage.getItem('kohaku:preferences:v1');
    var prefs = raw ? JSON.parse(raw) : {};
    var lang = prefs.language === 'en' ? 'en' : 'vi';
    var themePref = prefs.theme === 'light' || prefs.theme === 'dark' || prefs.theme === 'system' ? prefs.theme : 'system';
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = themePref === 'system' ? (prefersDark ? 'dark' : 'light') : themePref;
    var density = prefs.density === 'compact' ? 'compact' : 'comfortable';
    var motion = prefs.reducedMotion === true ? 'reduced' : 'full';
    var root = document.documentElement;
    root.lang = lang;
    root.setAttribute('data-lang', lang);
    root.setAttribute('data-theme', resolved);
    if (resolved === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    root.setAttribute('data-density', density);
    root.setAttribute('data-motion', motion);
    root.style.colorScheme = resolved;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${newsreader.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: PREFERENCES_INIT_SCRIPT }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <PreferencesProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </PreferencesProvider>
      </body>
    </html>
  );
}
