import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteChrome from "@/components/layout/site-chrome";
import ThemeScript from "@/components/theme-script";

// Fonts are stored in src/fonts so builds never depend on Google Fonts.
// Both files are variable fonts holding the Latin characters.
const plusJakartaSans = localFont({
  src: "../fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: "400 700",
  style: "normal",
  preload: true,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

/** Display / headlines — soft geometry reads well on dark heroes and parent-facing copy */
const sora = localFont({
  src: "../fonts/sora-latin.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "500 700",
  style: "normal",
  preload: true,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const SITE_DESCRIPTION =
  "Stop losing evenings to your phone. Pauseward holds your boundaries for study, work, and sleep — on Android, iOS, Windows, macOS, and TV.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://lucidfocus-landing.web.app'),
  title: "Pauseward — Take back your evenings",
  description: SITE_DESCRIPTION,
  keywords: ["pauseward", "app blocker", "screen time", "focus app", "focus timer", "digital detox", "app block", "distraction blocker", "deep work", "stay focused"],
  authors: [{ name: "Pauseward Team" }],
  creator: "Pauseward",
  publisher: "Pauseward",
  icons: {
    icon: [
      { url: '/pauseward.png', sizes: 'any' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://pauseward.com',
    title: 'Pauseward — Take back your evenings',
    description: SITE_DESCRIPTION,
    siteName: 'Pauseward',
    images: [
      {
        url: '/marketing/launch-hero.jpg',
        width: 1920,
        height: 1080,
        alt: 'Pauseward — take back your evenings',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pauseward — Take back your evenings',
    description: SITE_DESCRIPTION,
    images: [
      process.env.NEXT_PUBLIC_SITE_URL
        ? `${process.env.NEXT_PUBLIC_SITE_URL}/marketing/launch-hero.jpg`
        : '/marketing/launch-hero.jpg',
    ],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${plusJakartaSans.variable} ${sora.variable} font-sans antialiased`} suppressHydrationWarning={true}>
        <ThemeScript />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
