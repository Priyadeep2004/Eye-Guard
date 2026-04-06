import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EyeGuard | Intelligent Eye Health Monitoring",
  description:
    "Protect your vision with AI-powered eye health monitoring. Real-time blink detection, fatigue analysis, and personalized insights. Trusted by 10,000+ users worldwide.",
  keywords: [
    "eye health",
    "blink detection",
    "eye strain prevention",
    "digital wellness",
    "computer vision syndrome",
    "eye tracking",
    "fatigue detection",
    "vision care",
  ],
  authors: [{ name: "EyeGuard" }],
  creator: "EyeGuard",
  publisher: "EyeGuard",
  openGraph: {
    title: "EyeGuard | Intelligent Eye Health Monitoring",
    description:
      "Protect your vision with AI-powered eye health monitoring. Real-time blink detection and fatigue analysis.",
    type: "website",
    locale: "en_US",
    siteName: "EyeGuard",
  },
  twitter: {
    card: "summary_large_image",
    title: "EyeGuard | Intelligent Eye Health Monitoring",
    description:
      "Protect your vision with AI-powered eye health monitoring.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1e3a5f" },
    { media: "(prefers-color-scheme: dark)", color: "#3b82f6" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
