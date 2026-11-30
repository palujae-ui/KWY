export default function SectionTitle({
  kicker,
  title,
  desc,
}: {
  kicker?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mb-10 md:mb-12">
      {kicker && <p className="kicker mb-4">{kicker}</p>}
      <h2 className="text-[1.75rem] md:text-[2.1rem] leading-tight">{title}</h2>
      {desc && (
        <p className="prose-kwy mt-4 text-slate-600 text-[0.98rem] leading-[1.85]">{desc}</p>
      )}
    </div>
  );
}
