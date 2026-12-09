import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import type { ReactNode } from "react";

import { AmbientBackground } from "@/components/background/AmbientBackground";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";
import { getSiteUrl } from "@/lib/metadata";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Aashish Pathak — Software Developer | WordPress, PHP & Frontend Engineering",
  description:
    "Portfolio of Aashish Pathak, a software developer working across WordPress engineering, custom plugin development, PHP, React and Next.js.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title:
      "Aashish Pathak — Software Developer | WordPress, PHP & Frontend Engineering",
    description:
      "Portfolio of Aashish Pathak, a software developer working across WordPress engineering, custom plugin development, PHP, React and Next.js.",
    siteName: profile.codename,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Aashish Pathak — Software Developer | WordPress, PHP & Frontend Engineering",
    description:
      "Portfolio of Aashish Pathak, a software developer working across WordPress engineering, custom plugin development, PHP, React and Next.js.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.positioning,
  url: siteUrl,
  sameAs: socials
    .filter((item) => item.external)
    .map((item) => item.href),
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-text-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <MotionProvider>
            <AmbientBackground />
            <ScrollProgress />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
            >
              Skip to main content
            </a>
            {children}
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
