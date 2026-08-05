export function SectionHeading({
  docket,
  title,
  description,
}: {
  docket: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="docket mb-2 text-xs text-signal">{docket}</p>
      <h2 className="font-display text-3xl text-white md:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-slate-400">{description}</p>}
    </div>
  );
}
