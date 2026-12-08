export function Stepper({ steps, current = 0, dark = false }: { steps: { t: string; s: string }[]; current?: number; dark?: boolean }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-3" aria-label="Steps">
      {steps.map((st, i) => {
        const done = i < current;
        const now = i === current;
        return (
          <li key={st.t} className={`relative rounded-card p-5 ${dark ? "bg-white/6 ring-1 ring-white/10" : "card"}`} data-reveal style={{ "--i": i } as React.CSSProperties}>
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-bold tnum ${
                done ? "bg-success text-white" : now ? "bg-accent text-white shadow-primary" : dark ? "bg-white/10 text-white" : "bg-surface text-muted"
              }`}
            >
              {done ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              ) : (
                i + 1
              )}
            </span>
            {now && <span className="absolute right-4 top-4 inline-flex h-2 w-2 rounded-full bg-accent animate-pulse-dot" aria-hidden="true" />}
            <p className="mt-3 text-[16px] font-bold">{st.t}</p>
            <p className={`mt-1 text-[14px] leading-relaxed ${dark ? "text-night-text" : "text-muted"}`}>{st.s}</p>
          </li>
        );
      })}
    </ol>
  );
}
