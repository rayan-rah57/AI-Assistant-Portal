import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SkipLink from "@/components/layout/SkipLink";
import ClientProviders from "@/components/layout/ClientProviders";

// ── Metadata ──────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — The AI Universe`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "AI assistants",
    "ChatGPT",
    "Claude",
    "Gemini",
    "AI tools",
    "AI comparison",
    "best AI 2024",
    "free AI tools",
    "AI portal",
    "AI hub",
  ],
  authors: [{ name: "AI Nexus" }],
  creator: "AI Nexus",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — The AI Universe`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — The AI Universe`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

// ── Root Layout ───────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Fonts — loaded as <link> to avoid PostCSS @import ordering issues */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        {/*
          Client-only components: NeuralCanvas, AuroraGradient, GridOverlay,
          MouseGlow, CustomCursor — all inside a "use client" boundary.
        */}
        <ClientProviders />

        <SmoothScroll>
          {/* Accessibility: skip to main content */}
          <SkipLink />

          <Navbar />

          <main id="main-content" role="main">
            {children}
          </main>

          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
