import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const SITE_URL = "https://watermelon-gamma-lovat.vercel.app";
const ADSENSE_CLIENT = "ca-pub-4424569297437395";

export const metadata: Metadata = {
  title: "과일 합치기 - Fruit Merge PWA | 무료 물리 퍼즐 게임 & 공략",
  description:
    "Drop and merge fruits! 귀여운 과일을 떨어뜨려 합치는 물리 퍼즐 게임입니다. 10단계 과일 진화 순서, 고득점 계단식 공략 팁, 자주 묻는 질문(FAQ)을 확인해 보세요.",
  keywords: [
    "과일 합치기",
    "수박 게임",
    "Fruit Merge",
    "물리 퍼즐 게임",
    "무료 웹 게임",
    "PWA 게임",
    "수박 게임 공략",
  ],
  manifest: "/manifest.json",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "과일 합치기 - Fruit Merge PWA",
    description:
      "Drop and merge fruits! 귀여운 과일을 떨어뜨려 합치는 물리 퍼즐 게임입니다.",
    url: SITE_URL,
    siteName: "과일 합치기 (Fruit Merge)",
    locale: "ko_KR",
    type: "website",
  },
  appleWebApp: {
    capable: true,
    title: "Fruit Merge",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: "/icons/icon-512.png",
    apple: "/icons/icon-512.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#4CAF50",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "과일 합치기 (Fruit Merge)",
    url: SITE_URL,
    genre: ["Puzzle", "Casual", "Physics"],
    gamePlatform: ["Web Browser", "Android", "PWA"],
    operatingSystem: "Any",
    applicationCategory: "Game",
    inLanguage: ["ko", "en"],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "KRW",
    },
  };

  return (
    <html lang="ko">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-[#FFF8E7] text-slate-900 antialiased">
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
