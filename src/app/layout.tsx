import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  title: "OrbitHub — Анимация уровня GitHub",
  description:
    "Современный сайт с динамичной анимацией в духе GitHub. Постройте экосистему вокруг своих идей с живой визуализацией и мощным UI.",
  metadataBase: new URL("https://agentic-33a0c4e1.vercel.app"),
  openGraph: {
    title: "OrbitHub — Анимация уровня GitHub",
    description:
      "Современный сайт с динамичной анимацией в духе GitHub. Постройте экосистему вокруг своих идей с живой визуализацией и мощным UI.",
    url: "https://agentic-33a0c4e1.vercel.app",
    siteName: "OrbitHub",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrbitHub — Анимация уровня GitHub",
    description:
      "Современный сайт с динамичной анимацией в духе GitHub. Постройте экосистему вокруг своих идей с живой визуализацией и мощным UI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
