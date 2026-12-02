/**
 * 논문 · 보고서
 * 출처: 유경원 교수 이력서(2026.07) — 최근 논문(2019~2026)까지 포함.
 *        id 1~55는 학부 페이지 기준(~2018), id 56~는 CV 기준 최신분.
 * 영문 제목/저널명은 번역하지 않고 원문 유지.
 */

import cv from "./cv.json";

export type PubType = "해외저널" | "국내저널" | "보고서" | "저서";

export type Topic =
  | "가계부채"
  | "가계저축·자산"
  | "고령화·연금"
  | "통화·금융정책"
  | "소득분배"
  | "서민금융·신용"
  | "산업·기타";

export type Publication = {
  id: number;
  title: string;
  venue: string;
  /** YYYYMM 또는 YYYY (원문 표기 유지) */
  ym: string;
  type: PubType;
  topics: Topic[];
  /** 수상 논문일 경우 표기 */
  award?: string;
  /** 홈 '대표 연구' 노출 여부 */
  featured?: boolean;
  bibliography?: string;
  doi?: string;
};

/** 2026.12.03 학술지·KCI 대조 및 저자 확인 CV와 공유하는 서지. */
export const publications: Publication[] = cv.publications
  .filter((p) => p.type !== "게재 확정" && p.type !== "저서")
  .map((p) => ({
    id: p.id,
    title: p.title,
    venue: p.venue,
    ym: p.ym,
    type: p.type as PubType,
    topics: p.topics as Topic[],
    award: p.award || undefined,
    bibliography: p.detail,
    doi: p.doi || undefined,
  }));

const titleKey = (title: string) => title.toLowerCase().replace(/[^a-z0-9가-힣]/g, "");

/** 기존 DB의 추가 연구는 보존하고, 확인된 기존 서지는 CV 기준으로 동기화한다. */
export function mergeCvPublications(rows: Publication[]): Publication[] {
  const known = new Set(publications.map((p) => titleKey(p.title)));
  const accepted = cv.publications.find((p) => p.type === "게재 확정")!;
  return [
    ...publications.map((p) => ({ ...p, featured: rows.find((r) => r.id === p.id)?.featured ?? featuredIds.includes(p.id) })),
    ...rows.filter((r) => r.id > 77 && !known.has(titleKey(r.title)) && titleKey(r.title) !== titleKey(accepted.title)),
  ];
}

export const ALL_TOPICS: Topic[] = [
  "가계부채",
  "가계저축·자산",
  "고령화·연금",
  "통화·금융정책",
  "소득분배",
  "서민금융·신용",
  "산업·기타",
];

export const ALL_TYPES: PubType[] = ["해외저널", "국내저널", "보고서"];

/** "201803" → 2018 (null 안전) */
export const yearOf = (ym: string | null | undefined): number =>
  ym ? Number(ym.slice(0, 4)) : 0;

/** 정렬용 숫자 키 — "201803" → 201803, "2014"(연도만) → 201400 (null 안전) */
export const ymNum = (ym: string | null | undefined): number =>
  ym ? Number(ym.length >= 6 ? ym.slice(0, 6) : ym.slice(0, 4) + "00") : 0;

/** "201803" → "2018.03", "2014" → "2014" (null 안전) */
export const formatYm = (ym: string | null | undefined): string =>
  !ym ? "" : ym.length === 6 ? `${ym.slice(0, 4)}.${ym.slice(4)}` : ym;

/** 홈 대표 연구 — 최근 수상작 + 해외 주요 저널 */
export const featuredIds = [58, 60, 62, 70, 41, 37];
