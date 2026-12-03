import Link from "next/link";
import cv from "@/data/cv.json";

export default function RecentResearchProjects() {
  const projects = cv.projects.filter((project) => project.featuredOnHome);

  return (
    <section id="recent-research-projects" className="mt-12 mb-10 scroll-mt-24" aria-labelledby="recent-projects-heading">
      <h3 id="recent-projects-heading" className="text-xl md:text-2xl">최근 연구용역</h3>
      <p className="mt-3 text-base leading-relaxed text-slate-600">최근 연구책임자로 맡은 과제입니다.</p>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <li key={project.title} className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-blue-700">{project.org}</p>
              {"status" in project && <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700">{project.status}</span>}
            </div>
            <h4 className="mt-3 text-lg leading-relaxed break-keep">{project.title}</h4>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.topic}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600"><span className="num">{project.year}</span><br />{project.role}</p>
          </li>
        ))}
      </ul>
      <Link href="/cv/#cv-projects" className="link mt-4 inline-flex min-h-11 items-center text-base font-semibold">연구용역 전체 이력 보기</Link>
    </section>
  );
}
