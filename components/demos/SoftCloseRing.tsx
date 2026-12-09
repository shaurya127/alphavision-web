const R = 54;
const C = 2 * Math.PI * R;

export function SoftCloseRing() {
  return (
    <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-card bg-night text-white ring-1 ring-white/10" role="img" aria-label="A lot timer at 14 seconds gets a bid and jumps to 44 seconds. Illustration of the soft close.">
      <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(91,70,184,0.35),transparent_70%)]" aria-hidden="true" />
      <div className="relative flex items-center gap-7 sm:gap-10">
        <div className="relative h-[136px] w-[136px]">
          <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8" />
            <circle cx="64" cy="64" r={R} fill="none" stroke="#8f7bff" strokeWidth="8" strokeLinecap="round" strokeDasharray={C} className="soft-ring" style={{ "--c": C } as React.CSSProperties} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="relative h-[38px] w-[80px] text-center text-[34px] font-bold leading-none tracking-tight tnum">
              <span className="soft-num-a absolute inset-0">0:14</span>
              <span className="soft-num-b absolute inset-0 text-[#c9bfff]">0:44</span>
            </span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/60">left</span>
          </div>
          <span className="soft-chip absolute -right-3 -top-2 rounded-full bg-[#8f7bff] px-2.5 py-1 text-[12px] font-bold text-night shadow-[0_8px_20px_rgba(143,123,255,0.5)]" aria-hidden="true">+30 s</span>
        </div>
        <div className="max-w-[170px] text-[13.5px] leading-snug text-night-text">
          <p className="font-semibold text-white">Bid placed with 14 s left.</p>
          <p className="mt-1">Clock jumps to 44 s. Everyone gets a fair reply.</p>
        </div>
      </div>
    </div>
  );
}
