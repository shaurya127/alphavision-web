import Link from "next/link";
import { getLiveStatus } from "@/lib/live";
import { company } from "@/content/company";

function shortWhen(iso: string) {
  const d = new Date(iso);
  const day = new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "Asia/Kolkata" }).format(d);
  const time = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(d);
  return `${day} ${time}`;
}

export async function LiveChip({ dark = false }: { dark?: boolean }) {
  const status = await getLiveStatus();
  const base = `hidden items-center gap-2 rounded-full border px-3 h-9 text-[13px] font-medium whitespace-nowrap transition-colors lg:inline-flex ${
    dark ? "border-white/12 bg-white/8 text-white/70 hover:bg-white/12" : "border-hairline bg-surface text-muted hover:bg-white"
  }`;
  if (status.live) {
    const s = status.live;
    return (
      <a href={s.url} className={base}>
        <span className="h-1.5 w-1.5 rounded-full bg-green animate-pulse-dot" />
        <span className={`font-bold uppercase tracking-wider text-[11px] ${dark ? "text-green-bright" : "text-accent-text"}`}>Live</span>
        <span className="max-w-[180px] truncate">{s.title}</span>
        {s.watching > 0 && <span className="tnum opacity-70">· {s.watching.toLocaleString("en-IN")}</span>}
      </a>
    );
  }
  if (status.next) {
    const n = status.next;
    return (
      <Link href={n.url ?? company.appUrl} className={base}>
        <span className={`font-bold uppercase tracking-wider text-[11px] ${dark ? "text-white/50" : "text-subtle"}`}>Next</span>
        <span className="max-w-[160px] truncate">{n.title}</span>
        <span className="opacity-70">· {shortWhen(n.startsAt)}</span>
      </Link>
    );
  }
  return null;
}
