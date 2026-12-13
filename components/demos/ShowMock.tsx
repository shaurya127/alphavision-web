"use client";

import Image from "next/image";
import { useEffect, useReducer } from "react";
import { EyeIcon, PlayIcon } from "@/components/ui/icons";

type Lot = { name: string; sub: string; start: number; step: number; img: string; tag: string };

const lots: Lot[] = [
  { name: "Graded slab · 9", sub: "Holo rare, four sharp corners", start: 9200, step: 200, img: "/images/cards-stack.jpg", tag: "Lot 7 of 14" },
  { name: "Sealed booster box", sub: "Japanese, factory seal shown", start: 11200, step: 500, img: "/images/packing.jpg", tag: "Lot 8 of 14" },
  { name: "22k gold bangle", sub: "Hallmarked, weighed on camera", start: 48500, step: 1000, img: "/images/jewellery.jpg", tag: "Lot 9 of 14" },
];

const bidders = ["Priya M.", "Kabir", "Devansh", "Aman R.", "Sana"];

const chatScript = [
  { who: "Priya M.", text: "centering on the back?" },
  { who: "host", text: "Showing the back now. Centred, no whitening." },
  { who: "Kabir", text: "taking it 🔥" },
  { who: "Devansh", text: "ships to Kochi?" },
  { who: "host", text: "Anywhere in India, insured. You get the packing video too." },
  { who: "Sana", text: "what's the next lot?" },
  { who: "host", text: "Sealed box after this one. Stay on." },
  { who: "Aman R.", text: "that slab is clean" },
];

const START = 28;
const SOLD_HOLD = 2600;

type Msg = { id: number; who: string; text: string };
type State = {
  li: number;
  bid: number;
  leader: string;
  timer: number;
  sold: string | null;
  soldAt: number;
  extended: number;
  flash: number;
  chat: Msg[];
  chatIdx: number;
  watching: number;
  nextBot: number;
};
type Action = { type: "tick"; now: number; r1: number; r2: number; r3: number } | { type: "bid"; who: string; amount?: number } | { type: "chat" };

const initial: State = {
  li: 0,
  bid: lots[0].start,
  leader: bidders[0],
  timer: START,
  sold: null,
  soldAt: 0,
  extended: 0,
  flash: 0,
  chat: chatScript.slice(0, 3).map((c, i) => ({ id: i, ...c })),
  chatIdx: 3,
  watching: 6842,
  nextBot: START - 4,
};

function applyBid(s: State, who: string, amount?: number): State {
  const step = lots[s.li].step;
  const extend = s.timer < 15;
  return {
    ...s,
    bid: s.bid + (amount ?? step),
    leader: who,
    flash: s.flash + 1,
    timer: extend ? s.timer + 30 : s.timer,
    extended: extend ? s.extended + 1 : s.extended,
  };
}

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "bid":
      if (s.sold) return s;
      return applyBid(s, a.who, a.amount);
    case "chat": {
      const c = chatScript[s.chatIdx % chatScript.length];
      return { ...s, chat: [...s.chat.slice(-3), { id: s.chatIdx, ...c }], chatIdx: s.chatIdx + 1 };
    }
    case "tick": {
      let n: State = { ...s, watching: s.watching + (a.r1 < 0.3 ? Math.round((a.r2 - 0.45) * 6) : 0) };
      if (n.sold) {
        if (a.now - n.soldAt > SOLD_HOLD) {
          const li = (n.li + 1) % lots.length;
          return { ...n, li, bid: lots[li].start, leader: bidders[(li * 2) % bidders.length], timer: START, extended: 0, sold: null, soldAt: 0, nextBot: START - 3 - a.r3 * 5 };
        }
        return n;
      }
      n.timer = Math.max(0, n.timer - 0.1);
      if (n.timer <= 0) return { ...n, sold: n.leader, soldAt: a.now };
      if (n.timer < n.nextBot && n.timer > 0.3) {
        const who = bidders[Math.floor(a.r2 * bidders.length)];
        if (a.r1 < 0.65 && who !== n.leader) n = applyBid(n, who);
        n.nextBot = n.timer - (3 + a.r3 * 6);
      } else if (n.nextBot > n.timer + 12) {
        n.nextBot = n.timer - (2 + a.r3 * 5);
      }
      return n;
    }
  }
}

function rupees(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

export function ShowMock({ compact = false }: { compact?: boolean }) {
  const [s, dispatch] = useReducer(reducer, initial);
  const lot = lots[s.li];

  useEffect(() => {
    const id = setInterval(() => dispatch({ type: "tick", now: Date.now(), r1: Math.random(), r2: Math.random(), r3: Math.random() }), 100);
    const c = setInterval(() => dispatch({ type: "chat" }), 3200);
    return () => {
      clearInterval(id);
      clearInterval(c);
    };
  }, []);

  const closing = s.timer < 15 && !s.sold;
  const r = 15;
  const circ = 2 * Math.PI * r;
  const frac = Math.min(1, s.timer / START);

  return (
    <div
      role="group"
      aria-label="Interactive demo of a live show. Not a real auction."
      className={`relative overflow-hidden rounded-sheet bg-night-2 text-white shadow-glow ring-1 ring-white/10 ${compact ? "text-[13px]" : "text-[14px]"}`}
    >
      <div className="flex items-center gap-3 border-b border-white/8 px-4 py-2.5">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-[7px] bg-accent text-white"><PlayIcon size={11} /></span>
        <span className="font-semibold">Slab Night</span>
        <span className="live-pill">Live</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[12px] text-night-text tnum"><EyeIcon size={14} /> {s.watching.toLocaleString("en-IN")}</span>
      </div>
      <div className={`grid ${compact ? "grid-cols-1" : "md:grid-cols-[1.25fr_1fr]"}`}>
        <div className={`relative ${compact ? "aspect-[16/9]" : "aspect-[16/10] md:aspect-auto md:min-h-[300px]"}`}>
          <Image src="/images/hero-show.jpg" alt="" fill sizes="(min-width: 768px) 420px, 100vw" className="object-cover object-[65%_center]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_40%,rgba(0,0,0,0.75))]" />
          <div className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white/90 backdrop-blur">{lot.tag}</div>
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">Up now</p>
              <p className="text-[16px] font-bold leading-tight">{lot.name}</p>
              <p className="text-[12px] text-white/75">{lot.sub}</p>
            </div>
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-[10px] ring-2 ring-white/20">
              <Image src={lot.img} alt="" fill sizes="40px" className="object-cover" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 p-3.5">
          <div className="rounded-card bg-white p-3.5 text-ink">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-subtle">Current bid</p>
                <p key={s.flash} className="animate-bid-flash -mx-1 rounded-chip px-1 text-[26px] font-bold leading-none tracking-tight tnum">{rupees(s.bid)}</p>
                <p className="mt-1 text-[12px] text-muted">
                  {s.sold ? (
                    <span className="font-semibold text-success-text">Sold to {s.sold === "You" ? "you" : s.sold}</span>
                  ) : (
                    <>
                      <span className="font-semibold text-ink">{s.leader === "You" ? "You are" : `${s.leader} is`}</span> winning
                    </>
                  )}
                </p>
              </div>
              <div className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${closing ? "bg-accent-tint" : "bg-surface"}`}>
                <svg width="56" height="56" viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
                  <circle cx="18" cy="18" r={r} fill="none" stroke={closing ? "#ddd0fb" : "#e3e5ea"} strokeWidth="2.5" />
                  <circle cx="18" cy="18" r={r} fill="none" stroke={closing ? "#6d28d9" : "#16181d"} strokeWidth="2.5" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - frac)} style={{ transition: "stroke-dashoffset 120ms linear" }} />
                </svg>
                <div className="text-center leading-none">
                  <p className={`text-[15px] font-bold tnum ${closing ? "text-accent-text" : "text-ink"}`}>{s.sold ? "0" : Math.ceil(s.timer)}</p>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-subtle">{closing ? "closing" : "sec"}</p>
                </div>
              </div>
            </div>
            {s.extended > 0 && !s.sold && (
              <p className="mt-2 inline-flex animate-pop items-center gap-1.5 rounded-full bg-violet-tint px-2.5 py-1 text-[11px] font-semibold text-violet">
                Soft close: 30 s added{s.extended > 1 ? ` ×${s.extended}` : ""}
              </p>
            )}
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[1, 2, 5].map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={!!s.sold}
                  onClick={() => dispatch({ type: "bid", who: "You", amount: lot.step * m })}
                  className="rounded-input border border-border bg-white py-2 text-[12px] font-semibold tnum transition-colors hover:border-ink/30 hover:bg-surface disabled:opacity-50"
                >
                  +{rupees(lot.step * m)}
                </button>
              ))}
            </div>
            <button type="button" disabled={!!s.sold} onClick={() => dispatch({ type: "bid", who: "You" })} className="btn-primary mt-2 h-11 w-full text-[14px] disabled:opacity-60">
              {s.sold ? "Next lot coming up" : `Bid ${rupees(s.bid + lot.step)}`}
            </button>
            <p className="mt-2 text-center text-[10.5px] text-subtle">A bid in the last 15 s adds 30 s. Try it.</p>
          </div>
          {!compact && (
            <ul className="flex flex-1 flex-col justify-end gap-1.5 overflow-hidden text-[12.5px]" aria-live="off">
              {s.chat.map((c) => (
                <li key={c.id} className="animate-pop truncate">
                  <span className={`font-semibold ${c.who === "host" ? "text-purple-bright" : "text-white"}`}>{c.who === "host" ? "Riya" : c.who}</span>{" "}
                  <span className="text-night-text">{c.text}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
