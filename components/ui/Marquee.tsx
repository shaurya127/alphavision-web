const items = [
  "Graded slabs",
  "Sealed booster boxes",
  "Hallmarked gold",
  "Promo packs",
  "Silver",
  "Holo rares",
  "Gemstone pieces",
  "Box breaks",
  "Antique and estate",
  "Vintage singles",
];

export function Marquee({ dark = true }: { dark?: boolean }) {
  const row = [...items, ...items];
  return (
    <div
      className={`marquee overflow-hidden border-y ${dark ? "border-white/10 bg-night text-night-text" : "border-hairline bg-surface text-muted"} py-3.5`}
      aria-label="Lot types sold in live shows"
    >
      <div className="marquee-track text-[13px] font-semibold uppercase tracking-[0.14em]">
        {row.map((it, i) => (
          <span key={i} className="inline-flex items-center gap-8" aria-hidden={i >= items.length}>
            {it}
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
