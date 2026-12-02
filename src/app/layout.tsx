import type { Metadata } from "next";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import { SITE_URL, baseOpenGraph } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { personSchema, organizationSchema, websiteSchema } from "@/lib/jsonld";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "유경원 | 가계금융 · 포용금융·개발금융 · 정책평가",
    template: "%s | 유경원",
  },
  description:
    "유경원(Kyeongwon Yoo) 상명대학교 경제금융학부 교수. 가계부채·저축·자산 형성을 중심으로 가계금융, 포용금융·개발금융, 정책평가를 연구합니다.",
  keywords: [
    "유경원",
    "Kyeongwon Yoo",
    "상명대학교",
    "경제금융학부",
    "가계금융",
    "포용금융",
    "개발금융",
    "정책평가",
    "자산 형성",
    "공적개발원조",
    "가계부채",
    "가계저축",
    "서민금융",
    "신용평가",
    "정책서민금융",
    "금융소외",
  ],
  verification: {
    other: {
      "naver-site-verification": "93fe6f68bd93a44244068741751c7ae8",
    },
  },
  openGraph: { ...baseOpenGraph, url: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-slate-700 font-sans">
        {/* 사이트 전역 엔티티: 인물·소속·사이트. 페이지별 스키마는 각 page.tsx 에서 @id 로 참조한다. */}
        <JsonLd data={[personSchema(), organizationSchema(), websiteSchema()]} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
