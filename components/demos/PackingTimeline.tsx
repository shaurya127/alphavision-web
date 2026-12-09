"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const chapters = ["Lot on the table", "Sleeved", "Boxed", "Sealed", "Labelled"];
const LEN = 14;

export function PackingTimeline() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => (x + 0.1) % LEN), 100);
    return () => clearInterval(id);
  }, []);
  const step = Math.min(chapters.length - 1, Math.floor((t / LEN) * chapters.length));
  const mm = String(Math.floor(t / 60)).padStart(2, "0");
  const ss = String(Math.floor(t % 60)).padStart(2, "0");
  const ff = String(Math.floor((t % 1) * 25)).padStart(2, "0");

  return (
    <div className="relative overflow-hidden rounded-card bg-night text-white ring-1 ring-white/10" aria-label="Packing video, illustrated">
      <div className="relative aspect-[16/9]">
        <Image src="/images/packing.jpg" alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.1),rgba(0,0,0,0.7))]" />
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="live-pill">Rec</span>
          <span className="rounded-full bg-black/50 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur tnum">
            00:{mm}:{ss}:{ff}
          </span>
        </div>
        <div className="absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur">Order AV-2041 · Lot 7</div>
        <div className="absolute inset-x-3 bottom-3">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-white/70">Now</p>
          <p className="text-[18px] font-bold leading-tight">{chapters[step]}</p>
        </div>
      </div>
      <div className="px-3.5 pb-3.5 pt-3">
        <div className="relative h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-accent" style={{ width: `${(t / LEN) * 100}%` }} />
        </div>
        <ol className="mt-2.5 grid grid-cols-5 gap-1 text-[10.5px] font-semibold uppercase tracking-wider">
          {chapters.map((c, i) => (
            <li key={c} className={`truncate transition-colors ${i === step ? "text-white" : i < step ? "text-night-text" : "text-white/35"}`}>
              {c}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
