export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className = "",
  tone = "white",
  align = "left",
}: {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
  tone?: "white" | "surface" | "night";
  align?: "left" | "center";
}) {
  const bg = tone === "surface" ? "bg-surface" : tone === "night" ? "bg-night text-white" : "bg-white";
  const leadColor = tone === "night" ? "text-night-text" : "text-muted";
  return (
    <section id={id} className={`${bg} py-16 sm:py-24 ${className}`}>
      <div className="container-page">
        {(eyebrow || title || lead) && (
          <div className={`mb-10 max-w-2xl sm:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`} data-reveal>
            {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
            {title && <h2 className="display text-[32px] sm:text-[44px]">{title}</h2>}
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
  aside,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-white pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(109,40,217,0.10),rgba(109,40,217,0)_60%)]" aria-hidden="true" />
      <div className={`container-page relative ${aside ? "grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow mb-3" data-reveal>{eyebrow}</p>}
          <h1 className="display text-[40px] sm:text-[60px]" data-reveal style={{ "--i": 1 } as React.CSSProperties}>{title}</h1>
          {lead && <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-muted sm:text-[20px]" data-reveal style={{ "--i": 2 } as React.CSSProperties}>{lead}</p>}
          {children && <div data-reveal style={{ "--i": 3 } as React.CSSProperties}>{children}</div>}
        </div>
        {aside && <div data-reveal="scale" style={{ "--i": 2 } as React.CSSProperties}>{aside}</div>}
      </div>
    </section>
  );
}
