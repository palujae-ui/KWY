import type { Metadata } from "next";
import cv from "@/data/cv.json";
import { baseOpenGraph } from "@/lib/site";
import {
  policyActivities,
  editorships,
  books,
  instituteEssays,
  extraColumns,
} from "@/data/insights";
import { getColumns, getVideos, getMedia } from "@/lib/content";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import RecentResearchProjects from "@/components/RecentResearchProjects";
import VideoEmbed from "@/components/VideoEmbed";
import JsonLd from "@/components/JsonLd";
import { insightsSchema, breadcrumbSchema, policyMediaSchema } from "@/lib/jsonld";

// 칼럼은 DB에서 읽으므로, 저장 후 최대 10초 내 반영(관리자 저장 시 즉시 revalidate).
export const revalidate = 10;

export const metadata: Metadata = {
  title: "정책·기고",
  description:
    "금융감독원 포용금융 체감성과 TF·금융위원회 신용평가체계 개편 T/F 위원·새출발기금 심사위원장 등 정책 활동, 내일신문 「경제시평」 연재 칼럼, 언론 인용·방송 출연 및 학술지 편집 활동.",
  alternates: { canonical: "/insights/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { ...baseOpenGraph, url: "/insights/" },
};

export default async function InsightsPage() {
  const [dbColumns, videos, mediaAppearances] = await Promise.all([
    getColumns(),
    getVideos(),
    getMedia(),
  ]);

  // 홈에서는 정책 활동으로 요약하고, 이 페이지에서는 같은 발제를 발표 목록에 한 번만 싣는다.
  const talks = cv.presentations.map((talk) => ({
    ...talk,
    activity: talk.date === "2026.09.10" && talk.role === "발제"
      ? policyActivities.find((a) => a.org === "국회" && a.title === "금융기본권 정책토론회")
      : undefined,
  }));
  const activities = policyActivities.filter((a) => !talks.some((talk) => talk.activity === a));

  // 관리자(DB) 칼럼 + 코드에만 있는 타 매체 기고. URL 로 중복 제거하고 최신순 정렬.
  const seen = new Set(dbColumns.map((c) => c.url).filter(Boolean));
  const columns = [
    ...dbColumns,
    ...extraColumns.filter((c) => !seen.has(c.url)),
  ].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        kicker="Policy & Insight"
        title="정책·기고"
        desc="연구용역과 정책 자문, 주요 정책·학술 발표, 내일신문 「경제시평」 기고와 언론 인용, 학술지 편집 활동을 소개합니다."
      />

      {/* 정책 활동 — 기관 · 역할 · 공개 근거 */}
      <section className="section-y border-b border-slate-200">
        <div className="container-kwy">
          <SectionTitle
            kicker="Policy"
            title="정책 활동"
            desc="기관과 역할, 그리고 확인할 수 있는 공개 근거를 함께 적었습니다."
          />
          <nav aria-label="정책 활동 바로가기" className="-mt-6 mb-6 flex flex-wrap gap-x-6">
            <a href="#seoul-advisory" className="link inline-flex min-h-11 items-center text-sm font-semibold">최근 정책 자문 보기 →</a>
            <a href="#recent-research-projects" className="link inline-flex min-h-11 items-center text-sm font-semibold">최근 연구용역 3건 보기 →</a>
            <a href="#presentations" className="link inline-flex min-h-11 items-center text-sm font-semibold">주요 발표 보기 →</a>
          </nav>

          <section id="seoul-advisory" className="mt-5 mb-10 scroll-mt-24" aria-labelledby="seoul-heading">
            <h3 id="seoul-heading" className="text-xl md:text-2xl">최근 정책 자문 · 주거와 소비</h3>
            <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
              {cv.pastService.filter((item) => item.group === "recent").map((item) => (
                <li key={item.org} className="border-t border-slate-300 py-5">
                  <p className="text-sm font-semibold leading-relaxed text-blue-700">{item.org} · {item.period}</p>
                  <h4 className="mt-2 text-lg leading-relaxed">{item.title}</h4>
                  <p className="mt-2 text-base leading-relaxed text-slate-700">{item.description}</p>
                </li>
              ))}
            </ul>
            <a href="/profile/#past-activities" className="link inline-flex min-h-11 items-center text-sm font-semibold">서울연구원 경제자문단 등 이전 활동 보기</a>
          </section>
          <h3 className="mb-5 text-xl md:text-2xl">금융정책 자문과 위원회 활동</h3>
          <ul className="ruled border-y border-slate-200">
            {activities.map((a) => (
              <li key={a.title} className="py-8 grid gap-4 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
                <div>
                  <p className="font-serif text-lg font-semibold text-slate-900">{a.org}</p>
                  <p className="mt-1 text-sm text-blue-600 font-medium">{a.role}</p>
                </div>

                <div className="min-w-0">
                  <h3 className="text-xl md:text-[1.4rem] leading-snug">{a.title}</h3>
                  <p className="prose-kwy mt-3 text-slate-700 text-base leading-[1.85]">{a.summary}</p>

                  {(a.body.length > 0 || a.quote) && (
                    <details className="group mt-4">
                      <summary className="cursor-pointer list-none inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 min-h-9">
                        <span className="group-open:hidden">자세히 보기 +</span>
                        <span className="hidden group-open:inline">접기 −</span>
                      </summary>
                      <div className="prose-kwy mt-3 text-slate-600 text-[0.95rem] leading-[1.85] space-y-3">
                        {a.body.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                      {a.quote && (
                        <blockquote className="prose-kwy mt-5 pl-5 border-l-2 border-slate-300 text-slate-600 text-sm leading-relaxed">
                          {a.quote}
                        </blockquote>
                      )}
                    </details>
                  )}

                  <p className="mt-4 text-sm flex flex-wrap items-center gap-x-5 gap-y-1">
                    <span className="text-xs font-semibold tracking-[0.12em] text-slate-400">공개 근거</span>
                    {a.sources.map((s) =>
                      s.url ? (
                        <a
                          key={s.label}
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          className="link inline-flex items-center min-h-9"
                        >
                          {s.label} ↗
                        </a>
                      ) : (
                        <span key={s.label} className="text-slate-600">
                          {s.label}
                        </span>
                      )
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <RecentResearchProjects />
          <section id="presentations" className="mt-12 scroll-mt-24" aria-labelledby="presentations-heading">
            <h3 id="presentations-heading" className="text-xl md:text-2xl">주요 정책·학술 발표</h3>
            <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
              {talks.map((talk) => (
                <li key={talk.title} className="border-t border-slate-300 py-5">
                  <p className="text-sm font-semibold leading-relaxed text-blue-700">{talk.date} · {talk.role}</p>
                  <h4 className="mt-2 text-lg leading-relaxed">{talk.title}</h4>
                  <p className="mt-2 text-base leading-relaxed text-slate-700">{talk.event}{talk.venue && ` (${talk.venue})`}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{talk.summary}</p>
                  {talk.activity && (
                    <>
                      <div className="mt-1 flex flex-wrap gap-x-5">
                        {talk.activity.sources.map((source) => source.url && (
                          <a key={source.url} href={source.url} className="link inline-flex min-h-11 items-center text-sm font-semibold" target="_blank" rel="noreferrer">
                            {source.label} ↗
                          </a>
                        ))}
                        <a href="https://www.kukinews.com/article/view/kuk202609100221" className="link inline-flex min-h-11 items-center text-sm font-semibold" target="_blank" rel="noreferrer">
                          발제 관련 보도(쿠키뉴스) ↗
                        </a>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>
          <a href="/profile/#past-research" className="link mt-6 inline-flex min-h-11 items-center text-sm font-semibold">채무조정·미소금융·개발금융 등 이전 주요 정책연구 보기</a>
        </div>
      </section>

      {/* 경제 인사이트 — 기고 칼럼 */}
      {columns.length > 0 && (
        <section className="section-y border-b border-slate-200/80 bg-white">
          <div className="container-kwy">
            <SectionTitle
              kicker="Economic Insight"
              title="경제 인사이트"
              desc="유경원 교수는 2020년 4월부터 현재까지 내일신문 「경제시평」에 매월 칼럼을 기고하고 있으며, 서울경제 등 다른 매체에도 기고합니다. 아래는 주요 기고 목록이며, 제목을 누르면 원문으로 이동합니다."
            />
            <ol className="grid gap-3 md:grid-cols-2">
              {columns.map((c) => (
                <li key={c.url ?? c.title}>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-4 bg-slate-50 rounded-2xl p-5 border border-slate-200/70 hover:border-blue-300 hover:bg-blue-50/40 transition-all h-full"
                  >
                    <span className="num text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200/60 px-2.5 py-1 rounded-full shrink-0">
                      {c.date.slice(0, 7)}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold text-base text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                        {c.title}
                        <span className="text-blue-500"> ↗</span>
                      </span>
                      <span className="block text-xs font-medium text-slate-500 mt-1">
                        {c.outlet}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="text-xs text-slate-400 mt-5">
              ※ 2025년 3월 이후분 일부입니다. 이전 연재분은 순차 추가 예정입니다.
            </p>
          </div>
        </section>
      )}

      {/* 연구기관 기고 — 하나금융연구소 논단 */}
      <section id="institutional-essays" className="scroll-mt-20 section-y border-b border-slate-200/80">
        <div className="container-kwy">
          <SectionTitle
            kicker="Institutional Essays"
            title="연구기관 기고"
            desc="하나금융연구소가 외부 전문가에게 청탁하는 「논단」 지면에 2012년부터 기고한 글입니다. 가계부채와 채무조정, 주택금융, 고령화를 다뤘습니다."
          />
          <ol className="grid gap-3 md:grid-cols-2">
            {instituteEssays.map((e) => (
              <li key={e.url} className="bg-white rounded-2xl border border-slate-200/70 hover:border-blue-300 transition-colors">
                {e.summary ? (
                  <details className="group p-5">
                    <summary className="flex cursor-pointer items-start gap-4 list-none [&::-webkit-details-marker]:hidden">
                      <EssayLabel essay={e} />
                    </summary>
                    <p className="mt-4 text-sm leading-relaxed text-slate-700">{e.summary}</p>
                    <a href={e.url} className="link mt-1 inline-flex items-center min-h-11 text-sm" target="_blank" rel="noreferrer">
                      하나금융연구소 게시 기록 ↗
                    </a>
                  </details>
                ) : (
                  <a href={e.url} target="_blank" rel="noreferrer" type="application/pdf" className="group flex items-start gap-4 p-5 h-full">
                    <EssayLabel essay={e} />
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 언론 인용 · 인터뷰 */}
      <section className="section-y border-b border-slate-200/80">
        <div className="container-kwy">
          <SectionTitle
            kicker="In the Media"
            title="언론 인용·인터뷰"
            desc="언론이 전문가로 취재·인용한 기사입니다. 발언은 기사 원문 그대로 옮겼습니다."
          />

          <div className="space-y-6">
            {mediaAppearances.map((m) => (
              <article
                key={m.url}
                className="bg-white rounded-3xl border border-slate-200/80 p-7 md:p-9 shadow-xs hover:shadow-md transition-all"
              >
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold">
                    {m.outlet}
                  </span>
                  <span className="num text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                    {m.date}
                  </span>
                  {m.relatedTopic && (
                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/60 px-2.5 py-1 rounded-full">
                      {m.relatedTopic}
                    </span>
                  )}
                </div>

                <h3 className="font-extrabold text-xl md:text-2xl text-slate-900 leading-snug">
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-blue-600 transition-colors"
                  >
                    {m.headline} ↗
                  </a>
                </h3>

                <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-4">
                  {m.context}
                </p>

                {m.quotes.length > 0 && (
                <div className="mt-6 space-y-3">
                  {m.quotes.map((q, i) => (
                    <blockquote
                      key={i}
                      className="bg-blue-50/60 border-l-4 border-blue-600 p-5 rounded-r-2xl text-slate-700 text-sm md:text-base leading-relaxed"
                    >
                      “{q}”
                    </blockquote>
                  ))}
                </div>
                )}

                <p className="mt-6 text-xs text-slate-500 font-medium">
                  {m.reporter && <span>{m.reporter} · </span>}
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center min-h-11 md:min-h-0 text-blue-600 hover:underline font-semibold"
                  >
                    기사 원문 ↗
                  </a>
                  {m.links?.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center min-h-11 md:min-h-0 ml-4 text-blue-600 hover:underline font-semibold"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 방송·영상 */}
      {videos.length > 0 && (
        <section className="section-y border-b border-slate-200/80 bg-white">
          <div className="container-kwy">
            <SectionTitle
              kicker="Broadcast & Video"
              title="방송·영상"
              desc="방송 출연 및 발표 영상입니다. 재생 버튼을 누르면 이 화면에서 바로 재생됩니다."
            />
            <div className="grid gap-6 md:grid-cols-2">
              {videos.map((v) => (
                <VideoEmbed key={v.youtubeId} video={v} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 학술지 편집 */}
      <section className="section-y border-b border-slate-200/80 bg-white">
        <div className="container-kwy">
          <SectionTitle
            kicker="Editorial"
            title="학술지 편집 활동"
            desc="학술지 편집위원 활동입니다."
          />
          <div className="grid gap-3">
            {editorships.map((e) => (
              <div
                key={`${e.journal}-${e.period}`}
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200/70 flex flex-wrap items-center justify-between gap-4 hover:border-blue-200 transition-all"
              >
                <div>
                  <span className="font-bold text-base text-slate-900">
                    {e.journal}
                  </span>
                  <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/60 px-2.5 py-0.5 rounded-full ml-3">
                    {e.role}
                  </span>
                </div>
                <span className="num text-xs font-semibold text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200">
                  {e.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 저서 */}
      <section className="section-y">
        <div className="container-kwy">
          <SectionTitle kicker="Books" title="저서" />
          <div
            className={`grid gap-4 ${
              books.length > 1 ? "md:grid-cols-2" : ""
            }`}
          >
            {books.map((b) => (
              <div
                key={b.title}
                className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs hover:shadow-md transition-all"
              >
                <h3 className="font-extrabold text-xl text-slate-900 leading-snug">
                  『{b.title}』
                </h3>
                <p className="text-xs font-semibold text-slate-500 mt-3">
                  {b.publisher} · <span className="num">{b.date}</span>
                  {b.note && <span> · {b.note}</span>}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          insightsSchema(columns, instituteEssays),
          policyMediaSchema(mediaAppearances),
          breadcrumbSchema([
            { name: "홈", path: "/" },
            { name: "정책·기고", path: "/insights/" },
          ]),
        ]}
      />
    </>
  );
}

function EssayLabel({ essay }: { essay: (typeof instituteEssays)[number] }) {
  return (
    <>
      <span className="num text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2.5 py-1 rounded-full shrink-0">
        {essay.date.slice(0, 4)}
      </span>
      <span className="min-w-0">
        <span className="block font-bold text-base text-slate-900 leading-snug group-hover:text-blue-700">
          {essay.title}
        </span>
        <span className="block text-xs font-medium text-slate-500 mt-1">
          {essay.outlet} · <span className="num">{essay.date}</span>
        </span>
        <span className="mt-2 block text-sm font-semibold text-blue-700">
          {essay.summary ? (
            <>
              <span className="group-open:hidden">요지 보기 ↓</span>
              <span className="hidden group-open:inline">요지 접기 ↑</span>
            </>
          ) : (
            <>하나금융포커스 PDF · {essay.url.split("#page=")[1]}쪽부터 ↗</>
          )}
        </span>
      </span>
    </>
  );
}
