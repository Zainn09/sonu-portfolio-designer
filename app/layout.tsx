import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/syne";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import "./editorial-overrides.css";
import { GTM_ID, SITE_URL } from "@/lib/site";

const siteTitle = "Abdullah / SONU | UI/UX, Product & Web Designer";
const siteDescription =
  "Explore UI/UX and product design, SaaS websites, web development, product photography, and motion by Abdullah, known as SONU.";

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: {
    default: siteTitle,
    template: "%s | SONU",
  },
  description: siteDescription,
  applicationName: "SONU Portfolio",
  authors: [{ name: "Abdullah", url: SITE_URL || undefined }],
  creator: "Abdullah / SONU",
  publisher: "Abdullah / SONU",
  alternates: SITE_URL ? { canonical: "/" } : undefined,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "SONU",
    type: "website",
    ...(SITE_URL
      ? {
          url: SITE_URL,
          images: [
            {
              url: "/images/sonu-hero-poster.webp",
              width: 1600,
              height: 900,
              alt: "A cinematic contact sheet and camera lens with a lime accent, representing SONU's design and visual storytelling practice",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    ...(SITE_URL
      ? {
          images: [
            {
              url: "/images/sonu-hero-poster.webp",
              alt: "A cinematic contact sheet and camera lens with a lime accent, representing SONU's design and visual storytelling practice",
            },
          ],
        }
      : {}),
  },
  icons: {
    icon: "/images/favicon.svg",
    shortcut: "/images/favicon.svg",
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
    google: "sFCobwdgJ47jkotq4vkO_mTo13ORcuoajMbTo7Y_O_A",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        {children}
        {GTM_ID ? (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(GTM_ID)});`}
          </Script>
        ) : null}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
