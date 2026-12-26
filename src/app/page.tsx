import type { Metadata } from "next";
import cv from "@/data/cv.json";
import { baseOpenGraph } from "@/lib/site";
import Link from "next/link";
import { trajectory } from "@/data/career";
import { policyActivities } from "@/data/insights";
import { selectedThemes, forthcoming } from "@/data/selected";
import { profile as staticProfile } from "@/data/profile";
import { getPublications, getProfile, getMedia } from "@/lib/content";
import SectionTitle from "@/components/SectionTitle";
import Portrait from "@/components/Portrait";
import Faq from "@/components/Faq";
import PolicyAward from "@/components/PolicyAward";
import RecentResearchProjects from "@/components/RecentResearchProjects";
import BooksInProgress from "@/components/BooksInProgress";
import JsonLd from "@/components/JsonLd";
import { buildHomeFaq } from "@/data/faq";
import { homeSchema, faqSchema } from "@/lib/jsonld";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { ...baseOpenGraph, url: "/" },
};

// 논문 수·소개를 DB에서 읽으므로 관리자 저장 후 반영.
export const revalidate = 10;

const Arrow = () => (
  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

export default async function Home() {
  const [publications, profile, media] = await Promise.all([
    getPublications(),
    getProfile(),
    getMedia(),
  ]);

  const [t1, tAccent, t2, t3] = staticProfile.heroTitle;
  const faq = buildHomeFaq();
  const seoul = media.find((m) => m.url.includes("20260923500238"));

  const stats = [
    { value: publications.length, unit: "편", label: "논문 · 보고서" },
    { value: 34, unit: "년", label: "연구 경력" },
    { value: trajectory.length, unit: "곳", label: "연구·재직 기관" },
    {
      value: publications.filter((p) => p.type === "해외저널").length,
      unit: "편",
      label: "해외 저널 게재",
    },
  ];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="border-b border-slate-200">
        <div className="container-kwy grid gap-6 pt-8 pb-12 md:pt-24 md:pb-24 md:grid-cols-[minmax(0,1fr)_300px] lg:grid-cols-[minmax(0,1fr)_340px] md:items-center md:gap-16 lg:gap-24">
          <div className="order-2 md:order-1">
            <p className="kicker">{profile.affiliation} {profile.title}</p>

            <h1 className="mt-5 md:mt-6 text-[2rem] sm:text-[2.5rem] lg:text-[2.8rem] leading-[1.3] text-balance break-keep tracking-[-0.03em]">
              <span className="block">
                {t1}
                <em className="not-italic text-blue-600">{tAccent}</em>
                {t2}
              </span>
              <span className="block">{t3}</span>
            </h1>

            <p className="mt-5 md:mt-7 text-[1.06rem] md:text-lg leading-[1.85] text-slate-600 max-w-[36em]">
              {staticProfile.heroLede}
            </p>

            <nav aria-label="주요 자료 바로가기" className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 md:gap-x-6">
              <Link href="#recent-research-projects" className="link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold md:text-base">
                최근 연구용역<span className="hidden sm:inline-flex"><Arrow /></span>
              </Link>
              <a href="/insights/#seoul-advisory" className="link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold md:text-base">
                최근 정책 자문<span className="hidden sm:inline-flex"><Arrow /></span>
              </a>
              <Link href="#books-in-progress" className="link inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold md:text-base">
                <span className="sm:hidden">책·견본</span><span className="hidden sm:inline">집필 중인 책·공개 견본</span>
                <span className="hidden sm:inline-flex"><Arrow /></span>
              </Link>
            </nav>

            <Link href="/profile/#research-appointment" className="mt-4 inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 border-l-2 border-blue-600 pl-3 text-sm leading-relaxed text-slate-700 hover:underline">
              <span className="font-semibold text-blue-700">예금보험공사 {cv.researchAppointment.role}</span>
              <span>{cv.researchAppointment.start}</span>
            </Link>

            <div className="mt-8 flex items-baseline gap-3 flex-wrap">
              <span className="font-serif text-xl font-semibold text-slate-900">{profile.nameKo}</span>
              <span className="text-[0.8rem] font-medium tracking-[0.16em] uppercase text-slate-500">
                {profile.nameEn}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/research"
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-[3px] text-sm font-semibold transition-colors"
              >
                연구 {publications.length}편 검색
                <Arrow />
              </Link>
              <Link
                href="/cv"
                className="inline-flex items-center px-6 py-3 border border-slate-300 hover:border-slate-900 text-slate-800 rounded-[3px] text-sm font-semibold transition-colors"
              >
                이력서 (CV) 보기
              </Link>
            </div>
          </div>

          <figure className="order-1 md:order-2 w-[120px] sm:w-[160px] md:w-full">
            <div className="portrait-frame">
              <Portrait
                size={960}
                eager
                className="block w-full h-auto aspect-[3/4] object-cover bg-slate-100"
              />
            </div>
            <figcaption className="hidden md:block mt-6 text-xs tracking-wide text-slate-500">
              {profile.nameKo} · 상명대학교
            </figcaption>
          </figure>
        </div>

        {/* 통계 줄 */}
        <div className="border-t border-slate-200 bg-white/60">
          <dl className="container-kwy grid grid-cols-2 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-6 md:py-8 ${i % 2 === 1 ? "pl-6 border-l border-slate-200" : ""} ${
                  i >= 2 ? "border-t md:border-t-0 border-slate-200" : ""
                } ${i === 2 ? "md:pl-6 md:border-l" : ""}`}
              >
                <dt className="text-xs text-slate-500 tracking-wide">{s.label}</dt>
                <dd className="mt-1.5 font-serif text-3xl md:text-[2.2rem] font-semibold text-slate-900 num leading-none">
                  {s.value}
                  <span className="ml-1 font-sans text-sm font-medium text-slate-500">{s.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- 대표 연구 (세 주제) ---------- */}
      <section className="section-y border-b border-slate-200" id="research">
        <div className="container-kwy">
          <SectionTitle
            kicker="Selected Research"
            title="대표 연구"
            desc="가계금융을 중심으로 금융 접근과 개발재원의 역할, 금융정책과 지원사업의 성과를 연구합니다."
          />

          <div className="grid gap-12 md:gap-10 md:grid-cols-3">
            {selectedThemes.map((theme, ti) => (
              <article key={theme.title} className="border-t-2 border-slate-900 pt-6">
                <p className="num text-xs font-semibold text-[color:var(--color-brass)] tracking-[0.14em]">
                  0{ti + 1}
                </p>
                <h3 className="mt-2 text-[1.3rem] leading-snug">{theme.title}</h3>
                <p lang="en" className="mt-1 text-sm leading-relaxed text-slate-500">{theme.titleEn}</p>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{theme.lede}</p>

                <ul className="mt-6 ruled border-t border-slate-200">
                  {theme.works.map((w) => (
                    <li key={w.title} className={w.related ? "py-3.5" : "py-4"}>
                      {w.related && (
                        <span className="block text-[0.7rem] font-semibold tracking-[0.12em] text-slate-400 mb-1">
                          관련 연구
                        </span>
                      )}
                      <p
                        className={
                          w.related
                            ? "text-[0.92rem] font-medium text-slate-800 leading-snug"
                            : "font-serif text-[1.03rem] font-semibold text-slate-900 leading-snug"
                        }
                      >
                        <span lang={w.titleLang}>{w.title}</span> <span className="num font-sans text-xs font-medium text-slate-500">({w.year})</span>
                      </p>
                      <p className="mt-1.5 text-[0.84rem] leading-relaxed text-slate-500">{w.desc}</p>
                      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                        {w.links.map((l) => (
                          <a
                            key={l.url}
                            href={l.url}
                            target="_blank"
                            rel="noreferrer"
                            className="link text-[0.82rem] inline-flex items-center min-h-8"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* 게재 확정 */}
          <aside
            aria-label="게재 확정 논문"
            className="mt-14 grid gap-3 md:grid-cols-[160px_minmax(0,1fr)] md:gap-10 bg-white border border-slate-200 px-6 py-6 md:px-8 md:py-7"
          >
            <p className="text-xs font-semibold tracking-[0.14em] text-blue-600 md:pt-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600 mr-2 align-middle" />
              {forthcoming.status}
            </p>
            <div>
              <p className="font-serif text-lg md:text-xl font-semibold text-slate-900 leading-snug">
                「{forthcoming.title}」
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {forthcoming.authors} · {forthcoming.venue}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {forthcoming.note}
              </p>
            </div>
          </aside>

          <div className="mt-10">
            <Link href="/research" className="link inline-flex items-center gap-2 text-sm font-semibold">
              전체 {publications.length}편 논문·보고서 검색 <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- 정책 활동 ---------- */}
      <section className="section-y border-b border-slate-200 bg-white" id="policy">
        <div className="container-kwy grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
          <div>
          <SectionTitle
            kicker="Policy"
            title="정책 활동"
            desc="가계금융 연구를 바탕으로 포용금융의 성과를 어떻게 평가하고, 신용평가를 어떻게 개선할지 정책 현장에서 논의하고 있습니다."
          />
          <a href="#recent-research-projects" className="link -mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold">최근 연구용역 3건 보기 <Arrow /></a>
          </div>
          <div>
            <ul className="ruled border-y border-slate-200">
              {policyActivities.map((a) => (
                <li key={a.title} className="py-6 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-slate-500">
                      {a.org}
                      <span className="mx-2 text-slate-300">/</span>
                      {a.role}
                    </p>
                    <h3 className="mt-1.5 text-[1.12rem] leading-snug">{a.title}</h3>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-slate-600">{a.summary}</p>
                  </div>
                  <div className="flex flex-col gap-1 md:items-end md:pt-6">
                    {a.sources.slice(0, 1).map((s) =>
                      s.url ? (
                        <a
                          key={s.label}
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          className="link text-[0.82rem] inline-flex items-center min-h-8 md:whitespace-nowrap"
                        >
                          {s.label} ↗
                        </a>
                      ) : (
                        <span key={s.label} className="text-[0.82rem] text-slate-500">
                          {s.label}
                        </span>
                      )
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/insights" className="link mt-8 inline-flex items-center gap-2 text-sm font-semibold">
              정책 활동·기고 전체 보기 <Arrow />
            </Link>
          </div>
        </div>
        <div className="container-kwy">
          <RecentResearchProjects />
          <a href="/insights/#seoul-advisory" className="link inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
            서울시·SH 및 서울연구원 정책 자문 보기 <Arrow />
          </a>
          <PolicyAward />
        </div>
      </section>

      <BooksInProgress />

      {/* ---------- 언론 소개 ---------- */}
      {seoul && (
        <section className="section-y border-b border-slate-200">
          <div className="container-kwy grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
            <SectionTitle kicker="In the Media" title="언론에서 다룬 연구" />
            <article>
              <p className="text-xs font-semibold tracking-wide text-slate-500">
                {seoul.outlet}
                <span className="mx-2 text-slate-300">/</span>
                <span className="num">{seoul.date}</span>
              </p>
              <h3 className="mt-2 text-xl md:text-2xl leading-snug">{seoul.headline}</h3>
              <p className="mt-5 pl-5 border-l-2 border-blue-600 font-serif text-[1.05rem] md:text-lg leading-[1.85] text-slate-800">
                {seoul.context}
              </p>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
                <a href={seoul.url} target="_blank" rel="noreferrer" className="link text-sm inline-flex items-center min-h-9">
                  {seoul.outlet} 기사 ↗
                </a>
                {seoul.links?.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="link text-sm inline-flex items-center min-h-9">
                    {l.label} ↗
                  </a>
                ))}
              </p>
            </article>
          </div>
        </section>
      )}

      {/* ---------- 소개 · 재직 궤적 ---------- */}
      <section className="section-y">
        <div className="container-kwy grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
          <SectionTitle kicker="About" title="소개" />
          <div>
            <div className="prose-kwy text-slate-600 text-base md:text-[1.04rem] leading-[1.9] space-y-4">
              {profile.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 border-l-2 border-slate-300 pl-5">
              <h3 className="text-base font-semibold text-slate-900">향후 연구 방향</h3>
              <p className="mt-2 text-base leading-relaxed text-slate-600">{staticProfile.futureResearch}</p>
            </div>

            <ol className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-slate-900">
              {trajectory.map((t) => (
                <li key={t.org} className="pt-5 pr-4 pb-2">
                  <p className="num text-xs text-slate-500">{t.period}</p>
                  <p className="mt-1 font-serif font-semibold text-slate-900 leading-snug">{t.org}</p>
                  <p className="mt-1 text-xs text-slate-500 leading-normal">{t.note}</p>
                </li>
              ))}
            </ol>

            <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/profile" className="link inline-flex items-center gap-2 text-sm font-semibold">
                전체 약력 <Arrow />
              </Link>
              <Link href="/cv" className="link inline-flex items-center gap-2 text-sm font-semibold">
                이력서(CV) <Arrow />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Faq
        items={faq}
        title="연구에 관한 질문"
        desc="유경원 교수의 연구와 제안을 짧게 정리했습니다."
      />

      <JsonLd data={[homeSchema(), faqSchema(faq)]} />
    </>
  );
}
