import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { PointerGlow } from "@/components/ui/pointer-glow";
import { siteUrl } from "@/content/site";
import "./globals.css";

const googleAdsId = "AW-866781427";

// Self-hosted (src/fonts, Latin subset, both OFL): no build-time or runtime call to Google.
const sans = localFont({
  src: "../fonts/Inter-latin-var.woff2", // Inter variable, weights 100–900
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
});

const display = localFont({
  src: "../fonts/SpaceGrotesk-latin-var.woff2", // Space Grotesk variable, weights 300–700
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kram RCM | Provider Credentialing & Medical Billing Services",
    template: "%s | Kram RCM",
  },
  description:
    "Provider enrollment, credentialing, medical billing and multi-state licensing for US practices. Faster payer approvals and cleaner claims, with weekly status reports.",
  openGraph: {
    title: "Kram RCM | Credentialing & Medical Billing",
    description: "Get Credentialed Faster. Submit Cleaner Claims. Accelerate Payments.",
    url: siteUrl,
    siteName: "Kram RCM",
    locale: "en_US",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Google tag for Google Ads conversion measurement (client request, Dec 16 2026). One tag per page: keep it here only. */}
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${googleAdsId}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());",
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        {/* clip, not hidden: keeps the sticky header working */}
        <div className="[overflow:clip]">
          <Header />
          <main id="main">{children}</main>
        </div>
        <Footer />
        <PointerGlow />
      </body>
    </html>
  );
}
