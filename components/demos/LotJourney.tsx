const stations = [
  { t: "Consigned", s: "Title stays yours" },
  { t: "Staged", s: "Photographed, noted" },
  { t: "On camera", s: "Shown to the lens" },
  { t: "Sold", s: "Buyer pays in window" },
  { t: "Return window", s: "48 hours after delivery" },
  { t: "Paid out", s: "Your share lands" },
];

export function LotJourney() {
  return (
    <div className="rounded-sheet bg-night p-6 text-white ring-1 ring-white/10 shadow-dark-card sm:px-20 sm:pb-8 sm:pt-7" role="img" aria-label="The journey of one lot: consigned, staged, shown on camera, sold, through the return window, then paid out.">
      <div className="relative sm:h-[84px]">
        <div className="absolute left-[11px] top-3 bottom-3 w-px bg-white/12 sm:inset-x-0 sm:top-[11px] sm:bottom-auto sm:h-px sm:w-auto" aria-hidden="true" />
        <span className="journey-token absolute left-[11px] top-0 z-10 -translate-x-1/2 sm:top-[11px] sm:-translate-y-1/2" aria-hidden="true">
          <span className="block h-5 w-5 rounded-[6px] bg-white shadow-[0_0_0_6px_rgba(109,40,217,0.25),0_8px_20px_rgba(0,0,0,0.5)] ring-2 ring-accent" />
        </span>
        <ol className="relative flex flex-col gap-5 sm:block">
          {stations.map((st, i) => (
            <li
              key={st.t}
              className="flex items-start gap-4 sm:absolute sm:top-0 sm:w-[150px] sm:-translate-x-1/2 sm:flex-col sm:items-center sm:gap-3 sm:text-center"
              style={{ "--i": i, left: `${i * 20}%` } as React.CSSProperties}
            >
              <span className="journey-station mt-[1px] inline-block h-[22px] w-[22px] shrink-0 rounded-full ring-4 ring-night sm:mt-0" aria-hidden="true" />
              <span>
                <span className="block text-[14px] font-bold leading-tight">{st.t}</span>
                <span className="mt-0.5 block text-[12.5px] text-night-text">{st.s}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
