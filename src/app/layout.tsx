import type { Metadata, Viewport } from "next";
import "@fontsource/fraunces/latin-500.css";
import "@fontsource/fraunces/latin-600.css";
import "@fontsource/fraunces/latin-700.css";
import "@fontsource/fraunces/latin-600-italic.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "./globals.css";
import "../styles/atmosphere.scss";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import { ExperienceProvider } from "@/components/motion/ExperienceContext";
import CinematicPreloader from "@/components/motion/CinematicPreloader";
import SiteNav from "@/components/layout/SiteNav";
import JsonLd from "@/components/ui/JsonLd";
import { PROFILE, SITE_URL } from "@/data/profile";
import {
  getPersonJsonLd,
  getProfilePageJsonLd,
  getWebsiteJsonLd,
} from "@/lib/seo";

export const viewport: Viewport = {
  themeColor: "#F5EFE4",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ${PROFILE.conceptName} | 3D Creative Campus`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Personal engineering portfolio of Sai Srikari Somavarapu — Software Engineering, Product Development, and Applied Technology presented as an interactive 3D Creative Campus.",
  keywords: [
    "Sai Srikari Somavarapu",
    "Software Engineer Portfolio",
    "3D Creative Campus",
    "Product Development",
    "VELTRIX",
    "Rent and Share",
    "Smart Laptop Finder",
    "Focus Cannon",
    "ICSCNA 2026",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${PROFILE.name} — ${PROFILE.conceptName}`,
    title: `${PROFILE.name} — ${PROFILE.conceptName}`,
    description: PROFILE.heroStatement,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.conceptName}`,
    description: PROFILE.heroStatement,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F5EFE4] text-[#1F2421] antialiased">
        <JsonLd data={getPersonJsonLd()} />
        <JsonLd data={getProfilePageJsonLd()} />
        <JsonLd data={getWebsiteJsonLd()} />
        <ExperienceProvider>
          <CinematicPreloader />
          <SmoothScrollProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#2E4F3E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF6EE]"
            >
              Skip to content
            </a>
            <SiteNav />
            <main id="main-content">{children}</main>
          </SmoothScrollProvider>
        </ExperienceProvider>
      </body>
    </html>
  );
}
