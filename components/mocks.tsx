
const shows = [
  { name: "Sealed Sunday", h: 28 },
  { name: "Midweek Singles", h: 38 },
  { name: "Vintage Vault", h: 34 },
  { name: "Friday Night Rips", h: 62 },
  { name: "Graded Only", h: 78 },
  { name: "Friday Night Rips", h: 100 },
];

export function PortalMock() {
  return (
    <div className="card overflow-hidden" aria-label="Vendor portal, illustrated with sample figures">
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-night text-[11px] font-bold text-white">CV</span>
          <div className="leading-tight">
            <p className="text-[13px] font-semibold">Card Vault</p>
            <p className="text-[11px] text-subtle">Vendor portal</p>
          </div>
        </div>
        <span className="rounded-chip bg-warning-tint px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#7a5200]">Sample figures</span>
      </div>
      <div className="grid gap-3 p-5 sm:grid-cols-3">
        {[
          { l: "Earned this show", v: "₹25,575", s: "your share so far" },
          { l: "Lots live or staged", v: "9", s: "across 2 shows" },
          { l: "Sell-through", v: "68%", s: "vs 54% last month" },
        ].map((k) => (
          <div key={k.l} className="rounded-input bg-surface p-3.5">
            <p className="text-[10.5px] font-bold uppercase tracking-wider text-subtle">{k.l}</p>
            <p className="mt-1 text-[22px] font-bold leading-none tracking-tight tnum">{k.v}</p>
            <p className="mt-1 text-[11.5px] text-muted">{k.s}</p>
          </div>
        ))}
      </div>
      <div className="px-5 pb-5">
        <p className="text-[13px] font-semibold">What you earned, by show</p>
        <div className="mt-3 flex h-24 items-end gap-2">
          {shows.map((s, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end">
              <div className={`grow-bar w-full rounded-[6px] ${i >= 3 ? "bg-accent" : "bg-border"}`} style={{ height: `${s.h}%`, opacity: i >= 3 ? 0.55 + i * 0.15 : 1, "--i": i } as React.CSSProperties} />
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-input bg-night p-3.5 text-white">
          <p className="text-[13px] font-semibold">Your stock sells faster in a show than on a shelf.</p>
          <p className="mt-0.5 text-[12px] text-night-text">You keep title until the moment it sells. Payout lands after the return window closes.</p>
        </div>
      </div>
    </div>
  );
}

export { RunSheetMock } from "./RunSheetMock";
