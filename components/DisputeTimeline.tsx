const events = [
  { t: "Delivered", s: "Tue, 6:40 pm", k: "muted" },
  { t: "Dispute raised from the order", s: "14 h later, with photos", k: "muted" },
  { t: "Compared with the packing video", s: "02:14, lot on the table", k: "muted" },
  { t: "Upheld, return label issued", s: "Refund to the way you paid", k: "ok" },
];

export function DisputeTimeline({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-card p-6 sm:p-7 ${dark ? "bg-night-2 text-white ring-1 ring-white/10" : "card"}`}>
      <div className="relative pl-7">
        <div className={`absolute left-[7px] top-2 bottom-3 w-px ${dark ? "bg-white/12" : "bg-border"}`} aria-hidden="true" />
        <div className="absolute left-[7px] top-2 bottom-3 w-px bg-accent" data-line aria-hidden="true" />
        <ol className="space-y-5">
          {events.map((e, i) => (
            <li key={e.t} className="relative" data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span className={`absolute -left-7 top-1.5 h-[15px] w-[15px] rounded-full ring-4 ${dark ? "ring-night-2" : "ring-white"} ${e.k === "ok" ? "bg-success" : dark ? "bg-white/70" : "bg-ink"}`} aria-hidden="true" />
              <p className={`text-[15.5px] font-semibold ${e.k === "ok" ? "text-success-text" : ""}`}>{e.t}</p>
              <p className={`text-[13.5px] ${dark ? "text-night-text" : "text-muted"}`}>{e.s}</p>
            </li>
          ))}
        </ol>
      </div>
      <span
        data-stamp
        className="pointer-events-none absolute right-5 top-5 inline-block rounded-[10px] border-[3px] border-success-text px-3 py-1 text-[15px] font-black uppercase tracking-[0.18em] text-success-text sm:right-7 sm:top-7"
        aria-hidden="true"
      >
        Upheld
      </span>
    </div>
  );
}
