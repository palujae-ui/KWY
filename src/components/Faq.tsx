import SectionTitle from "@/components/SectionTitle";
import type { FaqItem } from "@/data/faq";

/**
 * FAQ 섹션.
 * ※ FAQPage 구조화 데이터는 화면에 실제로 보이는 내용만 표시해야 한다(검색엔진 정책).
 *    그래서 details 로 접되, 답변 텍스트는 항상 DOM 에 존재한다.
 */
export default function Faq({
  items,
  title = "자주 묻는 질문",
  desc = "연구 분야·정책 활동·연락처를 한눈에 정리했습니다.",
}: {
  items: FaqItem[];
  title?: string;
  desc?: string;
}) {
  return (
    <section className="section-y bg-white border-t border-slate-200">
      <div className="container-kwy grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
        <SectionTitle kicker="FAQ" title={title} desc={desc} />
        <div className="border-t border-slate-900">
          {items.map((it, i) => (
            <details key={it.q} open={i === 0} className="group border-b border-slate-200">
              <summary className="cursor-pointer list-none flex items-start gap-4 py-5 md:py-6">
                <span className="num shrink-0 pt-1 text-xs font-semibold text-[color:var(--color-brass)]">
                  Q{i + 1}
                </span>
                <h3 className="flex-1 text-[1.05rem] md:text-[1.12rem] leading-snug">{it.q}</h3>
                <span
                  aria-hidden
                  className="shrink-0 pt-0.5 text-lg leading-none text-slate-400 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pl-9 pr-8 -mt-1 text-[0.95rem] leading-[1.85] text-slate-600">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
