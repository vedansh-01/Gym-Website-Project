import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

// ── Google Fonts ──────────────────────────────────────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

// ── SEO Metadata ──────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: "FitVerse — Premium Gym Franchise Platform",
    template: "%s | FitVerse",
  },
  description:
    "FitVerse is a premium gym franchise management platform. Discover memberships, world-class workouts, track your progress, and achieve your fitness goals.",
  keywords: [
    "gym",
    "fitness",
    "workout",
    "membership",
    "franchise",
    "health",
    "training",
    "nutrition",
  ],
  authors: [{ name: "FitVerse Team" }],
  creator: "FitVerse",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "FitVerse",
    title: "FitVerse — Premium Gym Franchise Platform",
    description:
      "Join FitVerse and unlock world-class gym facilities, personalised workout plans, and real-time progress tracking.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FitVerse Gym Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FitVerse — Premium Gym Franchise Platform",
    description:
      "Join FitVerse and unlock world-class gym facilities, personalised workout plans, and real-time progress tracking.",
    images: ["/og-image.png"],
    creator: "@fitverse",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#7C3AED",
};

// ── Root Layout ───────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Preconnect to Google Fonts for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
