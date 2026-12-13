const events = [
  { t: "Delivered", s: "Tue, 6:40 pm", k: "muted" },
  { t: "Dispute raised from the order", s: "14 h later, with photos", k: "muted" },
  { t: "Checked against the show recording", s: "Lot 7, as the host showed it", k: "muted" },
  { t: "Upheld, return label issued", s: "Refund to the way you paid", k: "ok" },
];

export function DisputeTimeline({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-card ${compact ? "p-4 sm:p-5" : "p-6 sm:p-7"} ${dark ? "bg-night text-white ring-1 ring-white/10" : "card"}`}>
      <div className="relative pl-7">
        <div className={`absolute left-[7px] top-2 bottom-3 w-px ${dark ? "bg-white/12" : "bg-border"}`} aria-hidden="true" />
        <div className="absolute left-[7px] top-2 bottom-3 w-px bg-accent" data-line aria-hidden="true" />
        <ol className={compact ? "space-y-2" : "space-y-5"}>
          {events.map((e, i) => (
            <li key={e.t} className="relative" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span className={`absolute -left-7 top-1 h-[13px] w-[13px] rounded-full ring-4 ${dark ? "ring-night" : "ring-white"} ${e.k === "ok" ? "bg-success" : dark ? "bg-white/70" : "bg-ink"}`} aria-hidden="true" />
              <p className={`${compact ? "text-[13.5px]" : "text-[15.5px]"} font-semibold leading-tight ${e.k === "ok" ? (dark ? "text-[#4ade80]" : "text-success-text") : ""}`}>{e.t}</p>
              <p className={`${compact ? "text-[12px]" : "text-[13.5px]"} ${dark ? "text-night-text" : "text-muted"}`}>{e.s}</p>
            </li>
          ))}
        </ol>
      </div>
      <span
        data-stamp
        className={`pointer-events-none absolute inline-block rounded-[10px] border-[3px] font-black uppercase tracking-[0.18em] ${compact ? "right-4 top-4 px-2 py-0.5 text-[12px]" : "right-5 top-5 px-3 py-1 text-[15px] sm:right-7 sm:top-7"} ${dark ? "border-[#4ade80] text-[#4ade80]" : "border-success-text text-success-text"}`}
        aria-hidden="true"
      >
        Upheld
      </span>
    </div>
  );
}
