export default function PageHero({
  kicker,
  title,
  desc,
}: {
  kicker: string;
  title: string;
  desc?: string;
}) {
  return (
    <section className="border-b border-slate-200 pt-14 pb-12 md:pt-20 md:pb-16">
      <div className="container-kwy">
        <p className="kicker mb-5">{kicker}</p>
        <h1 className="text-[2.2rem] md:text-5xl tracking-[-0.03em]">{title}</h1>
        {desc && (
          <p className="prose-kwy mt-5 text-slate-600 text-base md:text-[1.06rem] leading-[1.85]">
            {desc}
          </p>
        )}
      </div>
    </section>
  );
}
