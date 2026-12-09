"use client";

import { useEffect, useReducer } from "react";
import { CheckIcon, PlayIcon } from "@/components/ui/icons";

const lots = ["Graded slab · 9", "Promo pack, sealed", "Sealed booster box", "Holo rare, ungraded", "Vintage singles ×4", "22k gold bangle"];

function reducer(i: number) {
  return (i + 1) % (lots.length + 1);
}

export function RunSheetMock() {
  const [live, step] = useReducer(reducer, 2);
  useEffect(() => {
    const id = setInterval(step, 2400);
    return () => clearInterval(id);
  }, []);
  const sold = Math.min(live, lots.length);
  return (
    <div className="card overflow-hidden" role="img" aria-label="A show run sheet, illustrated: lots move from staged to on camera to sold">
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-accent text-white"><PlayIcon size={12} /></span>
          <div className="leading-tight">
            <p className="text-[13px] font-semibold">Friday Night Rips</p>
            <p className="text-[11px] text-subtle">Run sheet · {lots.length} lots · rehearsed Thursday</p>
          </div>
        </div>
        <span className="live-pill">On air</span>
      </div>
      <ol className="divide-y divide-hairline">
        {lots.map((n, i) => {
          const k = i < sold ? "sold" : i === live ? "live" : i === live + 1 ? "next" : "staged";
          return (
            <li key={n} className={`flex items-center gap-3 px-5 py-2.5 transition-colors duration-500 ${k === "live" ? "bg-accent-tint-2" : ""}`}>
              <span className="w-5 text-[12px] font-bold text-subtle tnum">{i + 1}</span>
              <span className={`flex-1 text-[14px] transition-[font-weight] ${k === "live" ? "font-semibold" : k === "sold" ? "text-muted" : ""}`}>{n}</span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold transition-colors duration-500 ${
                  k === "sold" ? "bg-success-tint text-success-text" : k === "live" ? "bg-accent-text text-white" : k === "next" ? "bg-violet-tint text-violet" : "bg-surface text-subtle"
                }`}
              >
                {k === "sold" && <CheckIcon size={12} />}
                {k === "sold" ? "Sold" : k === "live" ? "On camera now" : k === "next" ? "Up next" : "Staged"}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="grid grid-cols-3 divide-x divide-hairline border-t border-hairline text-center">
        {[
          ["Stock", "Consigned, not yours"],
          ["Packing", "Done by the platform"],
          ["Fee", "Flat + share of what clears"],
        ].map(([a, b]) => (
          <div key={a} className="px-2 py-3">
            <p className="text-[10.5px] font-bold uppercase tracking-wider text-subtle">{a}</p>
            <p className="mt-0.5 text-[12px] font-medium">{b}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
