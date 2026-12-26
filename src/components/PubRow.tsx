import { formatYm, type Publication } from "@/data/publications";

export default function PubRow({
  pub,
  index,
}: {
  pub: Publication;
  index?: number;
}) {
  return (
    <li className="group grid gap-2 md:grid-cols-[88px_minmax(0,1fr)] md:gap-8 py-5 border-b border-slate-200 first:border-t">
      <div className="flex md:flex-col gap-x-3 gap-y-1 text-xs text-slate-500">
        <span className="num font-medium text-slate-700">{formatYm(pub.ym)}</span>
        <span>{pub.type}</span>
      </div>

      <div className="min-w-0">
        <h3 className="font-serif text-[1.02rem] md:text-[1.08rem] font-semibold leading-snug text-slate-900">
          {typeof index === "number" && (
            <span className="num font-sans text-slate-400 font-normal mr-2 text-sm">{index}.</span>
          )}
          {pub.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{pub.bibliography || pub.venue}</p>
        {pub.doi && <PublicationLinks title={pub.title} doi={pub.doi} />}
        {(pub.topics.length > 0 || pub.award) && (
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            {pub.topics.map((t) => (
              <span key={t}>#{t}</span>
            ))}
            {pub.award && (
              <span className="font-semibold text-[color:var(--color-brass)]">· {pub.award}</span>
            )}
          </p>
        )}
      </div>
    </li>
  );
}

// 출판사 접속이 제한될 때도 초록과 서지, 저자를 확인할 수 있는 공개 학술 기록.
const abstracts: Record<string, string> = {
  "10.1007/s10796-019-09977-z": "https://ideas.repec.org/a/spr/infosf/v23y2021i2d10.1007_s10796-019-09977-z.html",
  "10.1016/j.techfore.2015.02.010": "https://commons.clarku.edu/faculty_economics/61/",
  "10.1016/j.jpolmod.2007.06.016": "https://ideas.repec.org/a/eee/jpolmo/v30y2008i6p1005-1016.html",
};

export function PublicationLinks({ title, doi, cv = false }: { title: string; doi: string; cv?: boolean }) {
  const abstract = abstracts[doi.toLowerCase()];
  const style = cv ? "cv-doi" : "mt-1 inline-block text-sm underline underline-offset-4";
  return (
    <>
      {abstract && (
        <a className={style + " mr-5"} href={abstract} target="_blank" rel="noopener noreferrer" aria-label={title + " 논문 초록 및 서지 (새 창)"}>
          논문 초록 ↗
        </a>
      )}
      <a className={style} href={"https://doi.org/" + doi} target="_blank" rel="noopener noreferrer" aria-label={title + " DOI 출판사 페이지 (새 창)"}>
        논문 DOI ↗
      </a>
    </>
  );
}
