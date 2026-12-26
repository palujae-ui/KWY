import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/site";
import { profile as staticProfile } from "@/data/profile";
import { trajectory } from "@/data/career";
import { getEducation, getCareer, getProfile, getPublications } from "@/lib/content";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { buildFaq } from "@/data/faq";
import { profilePageSchema, faqSchema, breadcrumbSchema } from "@/lib/jsonld";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import cv from "@/data/cv.json";
import type { CareerItem } from "@/data/career";

export const metadata: Metadata = {
  title: "약력",
  description:
    "가계금융, 포용금융·개발금융, 정책평가를 연구하는 유경원 교수의 학력·경력·수상·정책연구 활동. 한국개발연구원(KDI), 한국은행, 보험연구원을 거쳐 상명대학교 경제금융학부 재직.",
  alternates: { canonical: "/profile/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { ...baseOpenGraph, url: "/profile/" },
};

export const revalidate = 10;

function ActivityList({ rows }: { rows: (Pick<CareerItem, "org" | "role"> & { period: string })[] }) {
  return (
    <ul className="grid gap-x-8 md:grid-cols-2">
      {rows.map((c) => (
        <li key={`${c.org}-${c.role}-${c.period}`} className="border-t border-slate-200 py-4">
          <p className="num text-sm text-slate-500">{c.period}</p>
          <p className="mt-1 font-semibold text-slate-900">{c.org}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.role}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function ProfilePage() {
  const [education, career, profile, publications] = await Promise.all([
    getEducation(),
    getCareer(),
    getProfile(),
    getPublications(),
  ]);

  const faq = buildFaq(
    publications.length,
    publications.filter((p) => p.type === "해외저널").length
  );
  const appointments = career.filter((c) => !c.primary);
  const current = appointments.filter((c) => c.to === null || c.to >= cv.updated);
  const past = appointments.filter((c) => c.to !== null && c.to < cv.updated).sort((a, b) =>
    (b.to ?? "").localeCompare(a.to ?? "") || b.from.localeCompare(a.from)
  );
  function dated(c: CareerItem) {
    const period = c.from === c.to ? c.from : c.from.slice(0, 7) + "–" + (c.to?.slice(0, 7) ?? "현재");
    return { ...c, period };
  }
  const activityGroups = [
    { id: "current-activities", title: "현재 활동", rows: current.map(dated) },
    { id: "past-activities", title: "종료 활동", rows: past.map(dated) },
  ];
  return (
    <>
      <PageHero
        kicker="Curriculum Vitae"
        title="약력"
        desc="연구기관(KDI) · 중앙은행(한국은행) · 정책연구원(보험연구원) · 대학을 모두 거친 궤적입니다."
      />
      <div className="border-b border-slate-200 bg-white">
        <nav aria-label="경력 항목 바로가기" className="container-kwy flex flex-wrap gap-x-6 gap-y-1 py-3">
          <a href="#recent-advisory" className="link inline-flex min-h-11 items-center text-sm font-semibold">최근 정책 자문</a>
          <a href="#current-activities" className="link inline-flex min-h-11 items-center text-sm font-semibold">현재 활동</a>
          <a href="#past-activities" className="link inline-flex min-h-11 items-center text-sm font-semibold">종료 활동</a>
          <a href="#research-appointment" className="link inline-flex min-h-11 items-center text-sm font-semibold">객원연구위원 선정</a>
          <a href="/insights/#presentations" className="link inline-flex min-h-11 items-center text-sm font-semibold">주요 발표</a>
          <a href="#selected-awards" className="link inline-flex min-h-11 items-center text-sm font-semibold">주요 수상</a>
          <a href="#past-research" className="link inline-flex min-h-11 items-center text-sm font-semibold">주요 정책연구</a>
          <a href="/cv/#cv-projects" className="link inline-flex min-h-11 items-center text-sm font-semibold">연구용역 이력</a>
        </nav>
      </div>

      <section className="section-y border-b border-slate-200/80 bg-white">
        <div className="container-kwy">
          <section id="recent-advisory" aria-labelledby="recent-advisory-heading" className="mb-12 scroll-mt-24">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-5">
              <h2 id="recent-advisory-heading" className="text-2xl">최근 정책 자문</h2>
              <a href="/insights/#seoul-advisory" className="link inline-flex min-h-11 items-center text-sm font-semibold">자문 내용 보기 →</a>
            </div>
            <ActivityList rows={cv.pastService.filter((item) => item.group === "recent")} />
          </section>
          <SectionTitle kicker="Research" title="연구 분야" desc="가계금융을 중심으로 세 분야의 연구를 이어 왔습니다." />
          <div className="grid gap-8 md:grid-cols-3">
            {staticProfile.researchAreas.map((area) => (
              <div key={area.title} className="border-t border-slate-300 pt-5">
                <h3 className="text-xl">{area.title}</h3>
                <p lang="en" className="mt-1 text-sm text-slate-500">{area.titleEn}</p>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{area.desc}</p>
              </div>
            ))}
          </div>
          <aside id="research-appointment" aria-labelledby="appointment-heading" className="mt-10 scroll-mt-24 border-l-2 border-blue-600 bg-slate-50 px-5 py-5 md:px-7">
            <p className="text-sm font-semibold text-blue-700">{cv.researchAppointment.date} 선정 · {cv.researchAppointment.start}</p>
            <h3 id="appointment-heading" className="mt-2 text-xl leading-relaxed">{cv.researchAppointment.org} 객원연구위원</h3>
            <p className="mt-2 text-base leading-relaxed text-slate-700">{cv.researchAppointment.topic}</p>
          </aside>
          <div className="mt-10 max-w-3xl">
            <h3 className="text-base font-semibold">향후 연구 방향</h3>
            <p className="mt-2 text-base leading-relaxed text-slate-600">{staticProfile.futureResearch}</p>
          </div>
        </div>
      </section>

      {/* 재직 궤적 요약 */}
      <section className="section-y border-b border-slate-200/80">
        <div className="container-kwy">
          <SectionTitle kicker="Trajectory" title="재직 궤적" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trajectory.map((t, i) => (
              <li key={t.org} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-300 transition-all">
                <span className="num text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                  0{i + 1}
                </span>
                <p className="num text-xs text-slate-400 font-semibold mt-3">{t.period}</p>
                <p className="font-bold text-lg text-slate-900 mt-1">
                  {t.org}
                </p>
                <p className="text-xs text-slate-500 mt-1 leading-normal">{t.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 학력 */}
      <section className="section-y border-b border-slate-200/80 bg-white">
        <div className="container-kwy">
          <SectionTitle kicker="Education" title="학력" />
          <div className="space-y-3">
            {education.map((e) => (
              <div
                key={e.ym}
                className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/70 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-blue-200 transition-all"
              >
                <div>
                  <h3 className="font-bold text-lg text-slate-900">
                    {e.school}
                  </h3>
                  <p className="text-sm font-medium text-slate-600 mt-1">
                    {e.degree} · {e.field}
                    {e.note && (
                      <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200/60 px-2 py-0.5 rounded-full ml-2">
                        {e.note}
                      </span>
                    )}
                  </p>
                </div>
                {e.ym && (
                  <span className="num text-xs font-semibold text-slate-500 bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shrink-0 self-start md:self-auto">
                    {e.ym.length >= 6
                      ? `${e.ym.slice(0, 4)}.${e.ym.slice(4)}`
                      : e.ym}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 경력 타임라인 */}
      <section className="section-y border-b border-slate-200/80">
        <div className="container-kwy">
          <SectionTitle
            kicker="Appointments"
            title="경력"
            desc="상근 경력과 대외 활동을 구분하고, 정책·공공 활동과 학술 활동을 현재·종료로 나누어 정리했습니다."
          />
          <h3 className="mb-6 text-xl">주요 경력</h3>
          <ol className="relative pl-6 border-l-2 border-slate-200 space-y-6">
            {career.filter((c) => c.primary).map((c) => (
              <li key={`${c.org}-${c.from}`} className="relative pl-4">
                <span
                  className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-white shadow-xs ${
                    c.primary
                      ? "bg-blue-600 ring-4 ring-blue-100"
                      : "bg-slate-300"
                  }`}
                  aria-hidden
                />
                <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
                  <span className="num text-xs font-semibold text-slate-400">
                    {c.from} ~ {c.to ?? "현재"}
                  </span>
                  <p
                    className={`text-base md:text-lg mt-0.5 ${
                      c.primary ? "font-extrabold text-slate-900" : "font-bold text-slate-800"
                    }`}
                  >
                    {c.org}
                  </p>
                  <p className="text-sm font-medium text-slate-500 mt-0.5">{c.role}</p>
                </div>
              </li>
            ))}
          </ol>
          {activityGroups.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="mt-12 scroll-mt-24">
              <h3 id={`${group.id}-heading`} className="border-b-2 border-slate-800 pb-3 text-2xl">{group.title}</h3>
              <h4 className="mb-4 mt-6 text-lg">정책·공공 활동{group.id === "past-activities" && " 및 연구 자문"}</h4>
              <ActivityList rows={group.id === "past-activities"
                ? [
                    ...cv.pastService.filter((item) => item.group !== "recent").map((item) => ({ ...item, end: item.sortDate })),
                    ...group.rows.filter((c) => cv.policyOrgs.includes(c.org)).map((c) => ({ ...c, end: c.to ?? "" })),
                  ].sort((a, b) => b.end.localeCompare(a.end))
                : group.rows.filter((c) => cv.policyOrgs.includes(c.org))} />
              <h4 className="mb-4 mt-8 text-lg">학회·학술지 활동</h4>
              <ActivityList rows={group.rows.filter((c) => !cv.policyOrgs.includes(c.org))} />
            </section>
          ))}
        </div>
      </section>

      <section id="selected-awards" className="section-y scroll-mt-24 border-b border-slate-200/80">
        <div className="container-kwy">
          <SectionTitle kicker="Honors" title="주요 수상" />
          <ul className="grid gap-x-10 md:grid-cols-2">
            {cv.awards.filter((a) => a.featuredOnProfile).map((a) => (
              <li key={a.title} className="min-w-0 border-t border-slate-200 py-5">
                <p className="num text-sm text-slate-500">{a.date}</p>
                <h3 className="mt-2 text-lg leading-relaxed">{a.title}</h3>
                {a.note && <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.note}</p>}
              </li>
            ))}
          </ul>
          <a href="/cv/#cv-awards" className="link mt-4 inline-flex min-h-11 items-center text-sm font-semibold">전체 수상 이력 보기</a>
        </div>
      </section>

      <section id="past-research" className="section-y scroll-mt-24 border-b border-slate-200/80 bg-white">
        <div className="container-kwy">
          <SectionTitle kicker="Policy Research" title="주요 정책연구 경험" desc="가계자산과 불평등, 채무조정·미소금융, 개발도상국의 금융제도를 다룬 연구에서 출발해 최근에는 정책서민금융의 성과와 혼합금융을 연구하고 있습니다." />
          <p className="mb-6 text-sm leading-relaxed text-slate-500">{cv.pastResearchNote}</p>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {cv.pastResearch.map((p) => (
              <li key={p.publicationId} className="min-w-0 border-t border-slate-200 py-6">
                <p className="num text-sm text-slate-500">{p.year}</p>
                <h3 className="mt-2 text-lg leading-relaxed">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.org} · {p.role}</p>
                {(p.publicationId === 100008 || p.publicationId === 100013) && <p className="mt-3 text-base leading-relaxed text-slate-700">{p.topic}</p>}
              </li>
            ))}
          </ul>
          <a href="/cv/#cv-projects" className="link mt-4 inline-flex min-h-11 items-center text-sm font-semibold">최근 연구용역과 전체 CV 보기</a>
        </div>
      </section>

      {/* 연락처 */}
      <section className="section-y bg-white">
        <div className="container-kwy">
          <SectionTitle kicker="Contact" title="연락처" />
          <dl className="grid gap-4 md:grid-cols-3">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:border-blue-200 transition-all">
              <dt className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider mb-2">Email</dt>
              <dd>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center min-h-11 md:min-h-0 font-semibold text-slate-900 hover:text-blue-600 text-base"
                >
                  {profile.contact.email}
                </a>
                <p className="text-sm text-slate-500 mt-2">이메일은 바로 확인할 수 있습니다.</p>
              </dd>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:border-blue-200 transition-all">
              <dt className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider mb-2">Phone</dt>
              <dd className="num font-semibold text-slate-900 text-base">
                <a href="tel:+82222875039" className="inline-flex items-center min-h-11 md:min-h-0 hover:text-blue-600">{profile.contact.phone}</a>
              </dd>
              <dd className="text-sm text-slate-500 mt-2">
                <p>연구실 부재 시 경제금융학부 사무실</p>
                <a href="tel:+82222875052" className="inline-flex items-center min-h-11 hover:text-blue-600">02-2287-5052</a>
                <span className="mx-1">/</span>
                <a href="tel:+82222875258" className="inline-flex items-center min-h-11 hover:text-blue-600">02-2287-5258</a>
              </dd>
            </div>
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:border-blue-200 transition-all">
              <dt className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider mb-2">Office</dt>
              <dd className="font-semibold text-slate-900 text-base">
                {profile.contact.office}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Faq items={faq} />

      <JsonLd
        data={[
          profilePageSchema(),
          faqSchema(faq),
          breadcrumbSchema([
            { name: "홈", path: "/" },
            { name: "약력", path: "/profile/" },
          ]),
        ]}
      />
    </>
  );
}
