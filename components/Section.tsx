export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = "",
  tone = "white",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
  tone?: "white" | "surface" | "night";
}) {
  const bg = tone === "surface" ? "bg-surface" : tone === "night" ? "bg-night text-white" : "bg-white";
  const leadColor = tone === "night" ? "text-night-text" : "text-muted";
  return (
    <section id={id} className={`${bg} py-16 sm:py-24 ${className}`}>
      <div className="container-page">
        {(eyebrow || title || lead) && (
          <div className="mb-10 max-w-2xl sm:mb-14">
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            {title && <h2 className="text-[30px] leading-[1.08] sm:text-[40px]">{title}</h2>}
            {lead && <p className={`mt-4 text-[17px] leading-relaxed sm:text-[18px] ${leadColor}`}>{lead}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-hairline bg-white pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="container-page">
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h1 className="text-[36px] leading-[1.04] sm:text-[54px]">{title}</h1>
          {lead && <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-muted sm:text-[20px]">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
