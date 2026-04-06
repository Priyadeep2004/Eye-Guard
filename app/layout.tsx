import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "EyeGuard - Medical Eye Health Monitoring",
  description:
    "AI-powered eye strain detection and health monitoring system. Track blinks, prevent fatigue, and protect your vision with real-time analytics.",
  keywords: [
    "eye health",
    "blink detection",
    "eye strain",
    "digital wellness",
    "computer vision syndrome",
    "eye tracking",
  ],
  authors: [{ name: "EyeGuard Medical" }],
  openGraph: {
    title: "EyeGuard - Medical Eye Health Monitoring",
    description:
      "AI-powered eye strain detection and health monitoring system",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0d9488" },
    { media: "(prefers-color-scheme: dark)", color: "#14b8a6" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
