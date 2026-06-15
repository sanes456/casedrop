import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GameProvider } from "@/context/GameContext";
import { LocaleProvider } from "@/context/LocaleContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileNav from "@/components/layout/MobileNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CaseDrop — симулятор кейсов Standoff 2",
    template: "%s | CaseDrop",
  },
  description: "Бесплатный симулятор открытия кейсов Standoff 2. Открывай кейсы, собирай скины, крути колесо и получай достижения. Без реальных денег.",
  keywords: ["standoff 2", "симулятор кейсов", "скины", "открытие кейсов", "case simulator", "кейсы стандофф 2"],
  openGraph: {
    title: "CaseDrop — симулятор кейсов Standoff 2",
    description: "Бесплатный симулятор открытия кейсов. Без реальных денег.",
    url: "https://casedrop.vercel.app",
    siteName: "CaseDrop",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CaseDrop — симулятор кейсов Standoff 2",
    description: "Бесплатный симулятор открытия кейсов.",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "application/ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "CaseDrop",
      description: "Бесплатный симулятор открытия кейсов Standoff 2. Открывай виртуальные кейсы, собирай скины и получай достижения без реальных денег.",
      url: "https://casedrop.vercel.app",
      applicationCategory: "GameApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    }),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js" />
      </head>
      <body className="min-h-full flex flex-col bg-[#0a0a1a] text-gray-200">
        <LocaleProvider>
          <GameProvider>
            <Header />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 pb-20 md:pb-6">
              {children}
            </main>
            <Footer />
            <MobileNav />
          </GameProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
