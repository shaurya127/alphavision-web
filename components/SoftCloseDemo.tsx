"use client";

import { useEffect, useReducer } from "react";

const START = 20;

type State = { t: number; bid: number; log: string[]; done: boolean };
type Action = { type: "tick" } | { type: "bid" } | { type: "reset" };

const initial: State = { t: START, bid: 9200, log: [], done: false };

function money(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "reset":
      return initial;
    case "tick": {
      if (s.done) return s;
      const t = Math.max(0, s.t - 0.1);
      if (t <= 0) return { ...s, t: 0, done: true, log: [`Closed at ${money(s.bid)}. Nobody wanted to bid any more.`, ...s.log].slice(0, 4) };
      return { ...s, t };
    }
    case "bid": {
      if (s.done) return s;
      const bid = s.bid + 200;
      const left = Math.ceil(s.t);
      if (s.t < 15) return { ...s, bid, t: s.t + 30, log: [`${money(bid)} with ${left} s left. Timer extended by 30 s.`, ...s.log].slice(0, 4) };
      return { ...s, bid, log: [`${money(bid)} with ${left} s left. No extension needed yet.`, ...s.log].slice(0, 4) };
    }
  }
}

export function SoftCloseDemo() {
  const [s, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    const id = setInterval(() => dispatch({ type: "tick" }), 100);
    return () => clearInterval(id);
  }, []);

  const closing = s.t < 15 && !s.done;
  const pct = Math.min(100, (s.t / 50) * 100);

  return (
    <div className="card p-5 sm:p-6" role="group" aria-label="Soft close demo">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-subtle">Lot timer</p>
          <p className={`text-[40px] font-bold leading-none tracking-tight tnum ${closing ? "text-accent-text" : "text-ink"}`}>
            {s.t.toFixed(1)}
            <span className="ml-1 text-[16px] font-semibold text-subtle">s</span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-bold uppercase tracking-wider text-subtle">Current bid</p>
          <p className="text-[26px] font-bold leading-none tracking-tight tnum">{money(s.bid)}</p>
        </div>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface">
        <div className={`h-full rounded-full transition-[width] duration-100 ${closing ? "bg-accent" : "bg-ink"}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 flex justify-between text-[11px] font-semibold uppercase tracking-wider text-subtle">
        <span>0 s</span>
        <span className={closing ? "text-accent-text" : ""}>last 15 s: bids add 30 s</span>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={() => dispatch({ type: "bid" })} disabled={s.done} className="btn-primary h-11 px-6 disabled:opacity-60">
          Bid {money(s.bid + 200)}
        </button>
        <button type="button" onClick={() => dispatch({ type: "reset" })} className="btn-secondary h-11">
          Reset
        </button>
      </div>
      <ol className="mt-4 space-y-1.5 text-[13.5px] text-muted" aria-live="polite">
        {s.log.length === 0 && <li>Wait for the last 15 seconds, then bid. Watch the timer.</li>}
        {s.log.map((l, i) => (
          <li key={l + i} className={i === 0 ? "font-medium text-ink" : ""}>
            {l}
          </li>
        ))}
      </ol>
    </div>
  );
}
