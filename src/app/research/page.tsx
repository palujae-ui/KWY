import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/site";
import { getPublications } from "@/lib/content";
import PageHero from "@/components/PageHero";
import ResearchList from "@/components/ResearchList";
import BackToTop from "@/components/BackToTop";
import { pendingPapers } from "@/data/selected";
import JsonLd from "@/components/JsonLd";
import { researchListSchema, breadcrumbSchema } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "연구",
  description:
    "유경원 교수의 논문·보고서 전체 목록. 『금융안정연구』 27권 2호에 실린 자산불평등과 가계부채의 상호작용 연구를 포함합니다. 가계금융(소비·저축·부채)과 포용금융(금융 접근·채무조정·신용평가), 고령화와 금융제도, 소득분배 연구를 주제·유형별로 찾을 수 있습니다.",
  alternates: { canonical: "/research/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { ...baseOpenGraph, url: "/research/" },
};

// 논문은 DB에서 읽으므로 관리자 저장 후 반영(저장 시 즉시 revalidate).
export const revalidate = 10;

export default async function ResearchPage() {
  const publications = await getPublications();
  return (
    <>
      <PageHero
        kicker="Publications"
        title="연구"
        desc={`1992년부터 발표한 논문·보고서 ${publications.length}편입니다. 주제와 유형으로 필터링할 수 있습니다. 영문 제목과 저널명은 원문 그대로 표기했습니다.`}
      />

      <section className="section-y">
        <div className="container-kwy">
          {pendingPapers.map((paper) => (
            <aside key={paper.id} aria-label="게재 확정 논문" className="my-8 border border-slate-200 bg-white px-6 py-5">
              <p className="text-xs font-semibold text-blue-600">게재 확정</p>
              <p className="mt-2 font-serif text-lg font-semibold text-slate-900">{paper.title}</p>
              <p className="mt-1 text-sm text-slate-600">{paper.detail}</p>
            </aside>
          ))}
          <div className="mb-8 flex flex-wrap items-center gap-x-6">
            <a href="/insights/#presentations" className="link inline-flex min-h-11 items-center text-base font-semibold">
              주요 정책·학술 발표 보기 →
            </a>
            <span className="text-sm leading-relaxed text-slate-600">소상공인 채무조정과 신용회복 · 정책서민금융 성과분석</span>
          </div>
          <ResearchList publications={publications} />
        </div>
      </section>
      <BackToTop />

      <JsonLd
        data={[
          researchListSchema(publications),
          breadcrumbSchema([
            { name: "홈", path: "/" },
            { name: "연구", path: "/research/" },
          ]),
        ]}
      />
    </>
  );
}
