import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Roboto_Slab } from "next/font/google";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { ChromeGate } from "@/components/shared/ChromeGate";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { GoogleConsentInit } from "@/components/analytics/GoogleAnalytics";
import { MemberAuthProvider } from "@/features/auth/MemberAuthContext";
import { CookieConsentProvider } from "@/features/cookies/CookieConsentContext";
import { CookieBanner } from "@/components/shared/CookieBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { SeasonInit } from "@/features/season/SeasonInit";
import { MidnightFireworks } from "@/features/season/components/MidnightFireworks";
import { BRAND_NAME, BRAND_SLOGAN } from "@/lib/brand";
import { ADSENSE_CLIENT } from "@/lib/ads/adsense";
import { SOCIAL_SAME_AS } from "@/lib/social";
import { ORG_ID, ORG_LOGO_URL, SITE_URL, WEBSITE_ID } from "@/lib/seo";
import "./globals.css";

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND_NAME} — Fitness, Nutrition & Training Guides`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "Evidence-informed fitness knowledge platform: nutrition guides, weight loss, muscle building, exercise library, Indian foods, and free calculators.",
  applicationName: BRAND_NAME,
  authors: [{ name: BRAND_NAME }],
  keywords: [
    "fitness",
    "nutrition",
    "protein",
    "weight loss",
    "muscle building",
    "TDEE calculator",
    "Indian diet",
    "workout exercises",
    "fitlives",
  ],
  alternates: {
    types: { "application/rss+xml": [{ url: "/feed.xml", title: `${BRAND_NAME} guides` }] },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — Fitness, Nutrition & Training Guides`,
    description:
      "Guides, calculators, foods, and exercises built to answer real search questions.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — ${BRAND_SLOGAN}`,
    description:
      "Evidence-informed fitness, nutrition, and training — with tools that teach.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
  ...(ADSENSE_CLIENT
    ? { other: { "google-adsense-account": ADSENSE_CLIENT } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b2533" },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: BRAND_NAME,
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteUrl}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: BRAND_NAME,
  url: siteUrl,
  logo: { "@type": "ImageObject", url: ORG_LOGO_URL },
  sameAs: SOCIAL_SAME_AS,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${robotoSlab.variable} h-full antialiased font-sans`}
      // SeasonInit adds data-season before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <SeasonInit />
        <GoogleConsentInit />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={orgJsonLd} />
        <MemberAuthProvider>
          <CookieConsentProvider>
            <ChromeGate>
              <SiteHeader />
              <MidnightFireworks />
            </ChromeGate>
            <div className="flex min-h-full flex-1 flex-col pt-[var(--site-header-height)]">
              <Suspense fallback={null}>
                <GoogleAnalytics />
              </Suspense>
              {children}
            </div>
            <ChromeGate>
              <SiteFooter />
              <CookieBanner />
            </ChromeGate>
          </CookieConsentProvider>
        </MemberAuthProvider>
      </body>
    </html>
  );
}
