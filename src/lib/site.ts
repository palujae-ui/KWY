/**
 * 사이트 정규 주소(canonical origin).
 * 커스텀 도메인을 붙이면 Vercel 환경변수 NEXT_PUBLIC_SITE_URL 만 바꾸면 된다.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kwyoo.co"
).replace(/\/$/, "");

/**
 * 공통 Open Graph 값. 각 페이지는 `openGraph: { ...baseOpenGraph, url: "/경로/" }`로
 * og:url만 덧붙인다(Next 메타데이터는 openGraph를 통째로 덮어쓰므로 펼쳐서 쓴다).
 */
export const baseOpenGraph = {
  title: "유경원 | 가계금융과 포용금융을 연구하는 경제학자",
  description:
    "가계가 소득의 불확실성에 어떻게 대비하는지, 금융제도가 가계의 선택과 재기에 어떤 차이를 만드는지 연구합니다. 상명대학교 경제금융학부 교수.",
  type: "profile" as const,
  locale: "ko_KR",
  siteName: "유경원 | 상명대학교 경제금융학부",
};
