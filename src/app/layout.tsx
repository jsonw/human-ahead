import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@/components/consent/Analytics";
import { CookieConsent } from "@/components/consent/CookieConsent";
import { site } from "@/config/site";
import { ogImage } from "@/lib/og";
import "./globals.css";
import { THEME_COLOR } from "@/engine/tokens";

// Visual Laboratory: Bricolage Grotesque voor koppen, Instrument Sans voor
// tekst en interface, JetBrains Mono voor labels, cijfers en het podium.
const display = Bricolage_Grotesque({ variable: "--font-display-family", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const sans = Instrument_Sans({ variable: "--font-body-family", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono-family", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Human Ahead — AI leren en toepassen voor ondernemers",
    template: "%s · Human Ahead",
  },
  description: site.description,
  applicationName: site.name,
  // Testomgeving (SITE_NOINDEX=1): niet in zoekmachines, zodat de echte site later geen dubbele inhoud heeft.
  ...(process.env.SITE_NOINDEX === "1" ? { robots: { index: false, follow: false } } : {}),
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: site.name,
    title: "Human Ahead — AI leren en toepassen voor ondernemers",
    description: site.description,
    images: [{ url: ogImage({ title: "AI leren en toepassen voor ondernemers", sub: "Learn · Build · Measure · Improve" }), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Human Ahead — AI leren en toepassen voor ondernemers",
    description: site.description,
    images: [ogImage({ title: "AI leren en toepassen voor ondernemers", sub: "Learn · Build · Measure · Improve" })],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR.dark },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before paint: applies the saved theme (or the OS preference) so the
 * page never flashes the wrong colour scheme.
 */
const themeScript = `
(function(){
  try {
    var consent = (document.cookie.split('; ').find(function(c){return c.indexOf('ha-consent=')===0;})||'');
    var prefsOk = consent ? /%22preferences%22%3Atrue|"preferences":true/.test(decodeURIComponent(consent)) : true;
    var saved = prefsOk ? localStorage.getItem('ha-theme') : null;
    var system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    var theme = saved === 'dark' || saved === 'light' ? saved : system;
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${display.variable} ${sans.variable} ${mono.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col bg-bg text-fg">
        {children}
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
