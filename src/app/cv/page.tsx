import type { Metadata } from "next";
import type { ReactNode } from "react";
import { baseOpenGraph } from "@/lib/site";
import cv from "@/data/cv.json";
import { forthcoming } from "@/data/selected";
import { policyActivities } from "@/data/insights";
import PrintButton from "@/components/PrintButton";
import "./cv.css";

export const metadata: Metadata = {
  title: "CV",
  description: "유경원 교수의 학술 CV — 연구 분야, 경력, 정책 자문, 논문·보고서 및 집필 활동. 2026년 12월 2일 업데이트.",
  alternates: { canonical: "/cv/" },
  openGraph: { ...baseOpenGraph, url: "/cv/" },
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section className="cv-section" id={id}><h2>{title}</h2>{children}</section>;
}
function period(c: { from: string; to: string | null }) {
  return c.from === c.to ? c.from : `${c.from} - ${c.to ?? "현재"}`;
}
function Roles({ rows }: { rows: typeof cv.career }) {
  return <dl className="cv-rows">{rows.map((c) => <div key={`${c.org}-${c.role}`}><dt>{period(c)}</dt><dd><strong>{c.org}</strong><span>{c.role}</span></dd></div>)}</dl>;
}
const published = cv.publications.filter((p) => p.type !== "게재 확정" && p.type !== "저서");
const groups = [
  { title: "학술논문", rows: published.filter((p) => p.type === "국내저널" || p.type === "해외저널") },
  { title: "연구보고서·저서 수록 논고", rows: published.filter((p) => p.type === "보고서") },
];

export default function CvPage() {
  const policy = cv.career.filter((c) => !c.primary && cv.policyOrgs.includes(c.org));
  const academic = cv.career.filter((c) => !c.primary && !cv.policyOrgs.includes(c.org));
  return (
    <article className="container-kwy cv-page">
      <header className="cv-header">
        <p className="kicker">Curriculum Vitae</p>
        <div className="cv-title-row"><div><h1>{cv.name} <span lang="en">{cv.nameEn}</span></h1><p className="cv-affiliation">{cv.affiliation}</p></div><p className="cv-updated">최종 업데이트<br /><time dateTime="2026-12-02">{cv.updated}</time></p></div>
        <p className="cv-lede">{cv.tagline}</p><p className="cv-intro">{cv.intro}</p>
        <div className="cv-contact"><a href={`mailto:${cv.email}`}>{cv.email}</a><a href="tel:+82222875039">{cv.phone}</a><a href="/">kwyoo.co</a></div>
        <div className="cv-actions no-print"><a className="cv-download" href="/files/cv/kyeongwon-yoo-cv-20261202.pdf" type="application/pdf" download>CV 내려받기 (PDF)</a><PrintButton /></div>
        <nav className="cv-nav no-print" aria-label="CV 항목 바로가기">{[["cv-recent","최근 활동"],["cv-career","경력·학력"],["cv-policy","정책 자문"],["cv-research","연구실적"],["cv-projects","용역·집필"]].map(([id,label])=><a key={id} href={`#${id}`}>{label}</a>)}</nav>
      </header>
      <Section id="cv-recent" title="연구 분야와 최근 활동">
        <ul className="cv-areas">{cv.areas.map((a)=><li key={a}>{a}</li>)}</ul>
        <div className="cv-highlight"><p className="cv-label">{forthcoming.status}</p><h3>{forthcoming.title}</h3><p>{forthcoming.authors}</p><p>{forthcoming.venue}. {forthcoming.note}.</p><p className="cv-note">게재확정일 2026.11.17</p></div>
        <div className="cv-recent-grid">{policyActivities.slice(0,2).map((a)=><div key={a.title}><p className="cv-label">{a.org}</p><h3>{a.title}</h3><p>{a.role}</p><p>{a.summary}</p></div>)}</div>
      </Section>
      <Section id="cv-career" title="경력과 학력"><h3 className="cv-subtitle">주요 경력</h3><Roles rows={cv.career.filter((c)=>c.primary)} /><h3 className="cv-subtitle">학력</h3><dl className="cv-rows">{cv.education.map((e)=><div key={e.ym}><dt>{e.ym}</dt><dd><strong>{e.school}</strong><span>{e.degree}</span></dd></div>)}</dl></Section>
      <Section id="cv-policy" title="정책 자문과 공공 활동"><Roles rows={policy} /></Section>
      <Section id="cv-academic" title="학회·학술지 활동"><Roles rows={academic} /></Section>
      <Section id="cv-awards" title="수상과 감사패"><ul className="cv-awards">{cv.awards.map((a)=><li key={a.title+a.note}><strong>{a.title}{a.date && ` (${a.date})`}</strong><p>{a.note}</p></li>)}</ul><p className="cv-note">논문상 옆 연도는 수상 대상 논문의 발간 연도입니다.</p></Section>
      <Section id="cv-research" title="연구실적"><p className="cv-note">게재 확정 논문은 상단에 별도 표시했습니다. 아래는 발간된 학술논문과 연구보고서·저서 수록 논고입니다.</p>{groups.map((g)=><div key={g.title}><h3 className="cv-subtitle">{g.title} <span>({g.rows.length})</span></h3><ol className="cv-publications">{g.rows.map((p)=><li key={p.id}><strong lang={/^[A-Za-z]/.test(p.title)?"en":undefined}>{p.title}</strong><p>{p.detail}</p></li>)}</ol></div>)}</Section>
      <Section id="cv-projects" title="주요 용역과 연구 자문"><dl className="cv-rows">{cv.projects.map((p)=><div key={p.title}><dt>{p.year}</dt><dd><strong>{p.title}</strong><span>{p.org}, {p.role}</span></dd></div>)}</dl></Section>
      <Section id="cv-books" title="저서와 집필"><h3 className="cv-subtitle">발간 저서</h3>{cv.publications.filter((p)=>p.type==="저서").map((p)=><p key={p.id}><strong>{p.title}</strong><br />{p.detail}</p>)}<h3 className="cv-subtitle">집필 중인 책</h3><ul className="cv-book-list">{cv.books.map((b)=><li key={b.title}><strong>{b.title}</strong><span>{b.audience}, 집필 중</span></li>)}</ul><a className="link" href="/#books-in-progress">책 소개와 공개 견본 읽기 →</a><h3 className="cv-subtitle">기고</h3><p>내일신문 「경제시평」 기고</p><p><a className="link" href={cv.column.url} target="_blank" rel="noopener noreferrer">{cv.column.title} ↗</a> <span className="cv-note">({cv.column.date})</span></p></Section>
      <footer className="cv-footer no-print"><a className="cv-download" href="/files/cv/kyeongwon-yoo-cv-20261202.pdf" type="application/pdf" download>전체 CV 내려받기 (PDF)</a><a className="link" href="/">홈페이지로 돌아가기 →</a></footer>
    </article>
  );
}
