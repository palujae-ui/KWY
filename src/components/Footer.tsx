import { profile } from "@/data/profile";
import { FACULTY_PAGE } from "@/lib/jsonld";

export default function Footer() {
  return (
    <footer className="no-print mt-auto bg-slate-900 text-slate-300">
      <div className="container-kwy pt-16 pb-10">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-serif text-2xl font-semibold text-white">{profile.nameKo}</p>
            <p className="mt-1.5 text-[0.7rem] font-medium tracking-[0.18em] uppercase text-slate-400">
              {profile.nameEn}
            </p>
            <p className="mt-4 text-sm text-slate-400">{profile.affiliation}</p>
          </div>

          <dl className="text-sm grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-2 md:text-right md:grid-cols-[auto]">
            <dt className="text-slate-500 md:hidden">이메일</dt>
            <dd>
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex items-center min-h-11 md:min-h-0 text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                {profile.contact.email}
              </a>
            </dd>
            <dt className="text-slate-500 md:hidden">전화</dt>
            <dd className="num text-slate-300">{profile.contact.phone}</dd>
            <dt className="text-slate-500 md:hidden">연구실</dt>
            <dd className="text-slate-300">{profile.contact.office}</dd>
          </dl>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Kyeongwon Yoo</span>
          <a
            href={FACULTY_PAGE}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center min-h-11 md:min-h-0 text-slate-400 hover:text-white transition-colors"
          >
            상명대 학부 공식 프로필 ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
