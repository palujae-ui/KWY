import type { Metadata } from "next";
import type { ReactNode } from "react";
import { baseOpenGraph } from "@/lib/site";
import cv from "@/data/cv.json";
import { PublicationLinks } from "@/components/PubRow";
import PrintButton from "@/components/PrintButton";
import "./cv.css";

export const metadata: Metadata = {
  title: "CV",
  description: "유경원 교수의 학술 CV — 가계금융, 포용금융·개발금융, 정책평가 연구와 학술·정책 활동. 2026년 12월 31일 업데이트.",
  alternates: { canonical: "/cv/" },
  openGraph: { ...baseOpenGraph, url: "/cv/" },
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section className="cv-section" id={id}><h2>{title}</h2>{children}</section>;
}
function period(c: { from: string; to: string | null }) {
  return c.from === c.to ? c.from : `${c.from.slice(0, 7)}–${c.to?.slice(0, 7) ?? "현재"}`;
}
function Roles({ rows }: { rows: typeof cv.career }) {
  return <dl className="cv-rows">{rows.map((c) => <div key={`${c.org}-${c.role}`}><dt>{period(c)}</dt><dd><strong>{c.org}</strong><span>{c.role}</span></dd></div>)}</dl>;
}
const published = cv.publications.filter((p) => p.type !== "게재 확정" && p.type !== "저서");
const accepted = cv.publications.filter((p) => p.type === "게재 확정");
const groups = [
  { title: "학술논문", rows: published.filter((p) => p.type === "국내저널" || p.type === "해외저널") },
  { title: "연구보고서·저서 수록 논고", rows: published.filter((p) => p.type === "보고서") },
];

export default function CvPage() {
  const policy = cv.career.filter((c) => !c.primary && cv.policyOrgs.includes(c.org) && !("cvSection" in c && c.cvSection === "projects"));
  const currentPolicy = policy.filter((c) => c.to === null || c.to >= cv.updated);
  const pastPolicy = policy.filter((c) => c.to !== null && c.to < cv.updated).sort((a, b) => (b.to ?? "").localeCompare(a.to ?? "") || b.from.localeCompare(a.from));
  const academic = cv.career.filter((c) => !c.primary && !cv.policyOrgs.includes(c.org));
  return (
    <article className="container-kwy cv-page">
      <header className="cv-header">
        <p className="kicker">Curriculum Vitae</p>
        <div className="cv-title-row"><div><h1>{cv.name} <span lang="en">{cv.nameEn}</span></h1><p className="cv-affiliation">{cv.affiliation}</p></div><p className="cv-updated">최종 업데이트<br /><time dateTime="2026-12-31">{cv.updated}</time></p></div>
        <div className="cv-contact"><a href={`mailto:${cv.email}`}>{cv.email}</a><a href="tel:+82222875039">{cv.phone}</a><a href="/">kwyoo.co</a></div>
        <div className="cv-fields"><strong>연구 분야</strong><ul>{cv.areas.map((area) => <li key={area}>{area}</li>)}</ul></div>
        <div className="cv-actions no-print"><a className="cv-download" href="/files/cv/kyeongwon-yoo-cv-20261231-v15.pdf" type="application/pdf" download>CV 내려받기 (PDF)</a><PrintButton /></div>
        <nav className="cv-nav no-print" aria-label="CV 항목 바로가기">{[["cv-career","경력·학력"],["cv-advisory","최근 정책 자문"],["cv-projects","연구용역"],["cv-policy","공공 활동"],["cv-presentations","주요 발표"],["cv-past-research","이전 정책연구"],["cv-research","연구실적"],["cv-supervision","박사 지도"],["cv-academic","학술 활동"],["cv-awards","수상"],["cv-books","저서·집필"]].map(([id,label])=><a key={id} href={`#${id}`}>{label}</a>)}</nav>
      </header>
      <Section id="cv-career" title="경력과 학력"><h3 className="cv-subtitle">주요 경력</h3><Roles rows={cv.career.filter((c)=>c.primary)} /><h3 className="cv-subtitle">객원연구위원 선정</h3><dl className="cv-rows"><div><dt>{cv.researchAppointment.date}</dt><dd><strong>{cv.researchAppointment.org}</strong><span>{cv.researchAppointment.role} ({cv.researchAppointment.start})</span><span>연구 주제 — 신용회복 지원조치 이후 신용평점과 재연체</span></dd></div></dl><h3 className="cv-subtitle">학력</h3><dl className="cv-rows">{cv.education.map((e)=><div key={e.ym}><dt>{e.ym}</dt><dd><strong>{e.school}</strong><span>{e.degree}</span>{"note" in e && <span>{e.note}</span>}</dd></div>)}</dl></Section>
      <Section id="cv-advisory" title="최근 정책 자문">
        <dl className="cv-rows">
          {cv.pastService.filter((item) => item.group === "recent").map((item) => (
            <div key={item.role}>
              <dt>{item.period}</dt>
              <dd><strong>{item.org}</strong><span>{item.role}</span></dd>
            </div>
          ))}
        </dl>
        <a className="link no-print inline-flex min-h-11 items-center text-sm font-semibold" href="/insights/#seoul-advisory">주거·소비 정책 자문 내용 보기 →</a>
      </Section>
      <Section id="cv-projects" title="주요 연구용역과 자문"><dl className="cv-rows">{cv.projects.map((p)=><div key={p.title}><dt>{p.year}</dt><dd><strong>{p.title}</strong><span>{p.org}, {p.role}{"status" in p && ` (${p.status})`}</span>{"topic" in p && <span>연구 목적: {p.topic}</span>}</dd></div>)}</dl></Section>
      <Section id="cv-policy" title="정책 자문과 공공 활동"><h3 className="cv-subtitle">현재 활동</h3><Roles rows={currentPolicy} /><h3 className="cv-subtitle">종료 활동</h3><dl className="cv-rows">{cv.pastService.filter((item) => item.group !== "recent").map((item)=><div key={item.role}><dt>{item.period}</dt><dd><strong>{item.org}</strong><span>{item.role}</span></dd></div>)}</dl><Roles rows={pastPolicy} /></Section>
      <Section id="cv-presentations" title="주요 정책·학술 발표">
        <dl className="cv-rows">
          {cv.presentations.map((talk) => (
            <div key={talk.title}>
              <dt>{talk.date}</dt>
              <dd>
                <strong>{talk.title}</strong>
                <span>{talk.event}{talk.venue && ` (${talk.venue})`} · {talk.role}</span>
                <span>{talk.summary}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="cv-past-research" title="이전 주요 정책연구"><p className="cv-note">{cv.pastResearchNote}</p><dl className="cv-rows">{cv.pastResearch.map((p)=><div key={p.publicationId}><dt>{p.year}</dt><dd><strong>{p.title}</strong><span>{p.org}, {p.role}</span></dd></div>)}</dl></Section>
      <Section id="cv-research" title="연구실적"><p>학술논문·연구보고서 등 총 {published.length}편</p>{accepted.length > 0 && <><h3 className="cv-subtitle">게재 확정 논문</h3><ol className="cv-publications">{accepted.map((p)=><li key={p.id}><strong>{p.title}</strong><p>{p.detail}</p></li>)}</ol></>}{groups.map((g)=><div key={g.title}><h3 className="cv-subtitle">{g.title} <span>({g.rows.length}편)</span></h3><ol className="cv-publications">{g.rows.map((p)=><li key={p.id}><strong lang={/^[A-Za-z]/.test(p.title)?"en":undefined}>{p.title}</strong><p>{p.detail}</p>{p.doi && <PublicationLinks title={p.title} doi={p.doi} cv />}</li>)}</ol></div>)}</Section>
      <Section id="cv-supervision" title="박사학위논문 지도"><dl className="cv-rows">{cv.doctoralSupervision.map((s)=><div key={s.name}><dt>{s.date}</dt><dd><strong>{s.name} · {s.degree} · {s.role}</strong><span>{s.title}</span></dd></div>)}</dl></Section>
      <Section id="cv-academic" title="학회·학술지 활동"><Roles rows={academic} /></Section>
      <Section id="cv-awards" title="수상과 감사패"><ul className="cv-awards">{cv.awards.map((a)=><li key={a.title+a.note}><strong>{a.title}{a.date && ` (${a.date})`}</strong>{a.note && <p>{a.note}</p>}</li>)}</ul></Section>
      <Section id="cv-books" title="저서와 집필"><h3 className="cv-subtitle">발간 저서</h3>{cv.publications.filter((p)=>p.type==="저서").map((p)=><p key={p.id}><strong>{p.title}</strong><br />{p.detail}</p>)}<h3 className="cv-subtitle">집필 중</h3><ul className="cv-book-list">{cv.books.map((b)=><li key={b.title}>{b.title}</li>)}</ul><h3 className="cv-subtitle">기고</h3><p>{cv.columnHistory}</p></Section>
      <footer className="cv-footer no-print"><a className="cv-download" href="/files/cv/kyeongwon-yoo-cv-20261231-v15.pdf" type="application/pdf" download>전체 CV 내려받기 (PDF)</a><a className="link" href="/">홈페이지로 돌아가기</a></footer>
    </article>
  );
}
