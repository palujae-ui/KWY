import type { Metadata } from "next";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import { SITE_URL, baseOpenGraph } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { personSchema, organizationSchema, websiteSchema } from "@/lib/jsonld";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "유경원 | 가계금융과 포용금융을 연구하는 경제학자 · 상명대학교",
    template: "%s | 유경원",
  },
  description:
    "유경원(Kyeongwon Yoo) 상명대학교 경제금융학부 교수 — 가계금융과 포용금융을 연구하는 경제학자. 가계의 소득 위험 대비, 고령화와 금융제도, 금융 접근과 재기를 연구하며 금융감독원·금융위원회 TF 위원으로 활동합니다.",
  keywords: [
    "유경원",
    "Kyeongwon Yoo",
    "상명대학교",
    "경제금융학부",
    "가계금융",
    "포용금융",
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
