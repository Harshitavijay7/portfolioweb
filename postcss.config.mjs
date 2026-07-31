import { CursorGlow } from "@/components/CursorGlow";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE } from "@/lib/data";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Full Stack Developer & AI Enthusiast`,
    template: `%s — ${SITE.name}`,
  },
  description:
    "Portfolio of Harshita Lalwani, a Full Stack Developer, Java Developer, AI enthusiast, and Computer Science student building clean, fast, thoughtful software.",
  keywords: [
    "Harshita Lalwani",
    "Full Stack Developer",
    "Java Developer",
    "AI Enthusiast",
    "React Developer",
    "Next.js Portfolio",
    "Computer Science Student",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  applicationName: `${SITE.name} Portfolio`,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    url: SITE.url,
    title: `${SITE.name} — Full Stack Developer & AI Enthusiast`,
    description:
      "Portfolio of Harshita Lalwani — Full Stack Developer, Java Developer, and AI enthusiast building clean, fast, thoughtful software.",
    siteName: `${SITE.name} Portfolio`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE.name} — Portfolio`,
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Full Stack Developer & AI Enthusiast`,
    description:
      "Portfolio of Harshita Lalwani — Full Stack Developer, Java Developer, and AI enthusiast building clean, fast, thoughtful software.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="relative min-h-screen overflow-x-hidden font-body">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <CursorGlow />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
