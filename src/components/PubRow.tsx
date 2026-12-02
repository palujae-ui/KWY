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
        {pub.doi && <a className="mt-1 inline-block text-sm underline underline-offset-4" href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" aria-label={`${pub.title} DOI 원문 페이지 (새 창)`}>논문 DOI ↗</a>}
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
