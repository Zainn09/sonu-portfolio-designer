import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/syne";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import "./editorial-overrides.css";
import { SITE_URL } from "@/lib/site";

const siteTitle =
  "SONU (Abdullah) | UI/UX Designer, Product Designer & Visual Storyteller";
const siteDescription =
  "Explore Abdullah, known as SONU: a multidisciplinary digital creative across UI/UX and product design, SaaS websites, web development, product photography, AI-assisted content, motion graphics, and cinematic editing.";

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
              alt: "Cinematic studio still created as a temporary SONU showreel poster",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    ...(SITE_URL ? { images: ["/images/sonu-hero-poster.webp"] } : {}),
  },
  icons: {
    icon: "/images/favicon.svg",
    shortcut: "/images/favicon.svg",
  },
  robots: { index: true, follow: true },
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
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
