import { cacheLife } from "next/cache";
import { schedule, type ScheduledShow } from "@/content/schedule";

export type LiveShow = { title: string; host: string; category: string; watching: number; url: string };
export type LiveStatus = { live: LiveShow | null; next: ScheduledShow | null };

function isLiveShow(v: unknown): v is LiveShow {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  return typeof o.title === "string" && typeof o.host === "string" && typeof o.category === "string" && typeof o.url === "string";
}

function isScheduled(v: unknown): v is ScheduledShow {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  return typeof o.title === "string" && typeof o.host === "string" && typeof o.category === "string" && typeof o.startsAt === "string";
}

async function fromApi(url: string): Promise<LiveStatus | null> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(3000), headers: { accept: "application/json" } });
    if (!res.ok) return null;
    const data = (await res.json()) as { live?: unknown; next?: unknown };
    const live = isLiveShow(data.live) ? { ...data.live, watching: Number((data.live as LiveShow).watching) || 0 } : null;
    const next = isScheduled(data.next) ? data.next : null;
    if (!live && !next) return null;
    return { live, next };
  } catch {
    return null;
  }
}

function fromSchedule(now: number): LiveStatus {
  const upcoming = schedule
    .filter((s) => (process.env.NEXT_PUBLIC_SHOW_SAMPLE_SCHEDULE === "1" ? true : !s.sample))
    .filter((s) => new Date(s.startsAt).getTime() > now)
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());
  return { live: null, next: upcoming[0] ?? null };
}

export async function getLiveStatus(): Promise<LiveStatus> {
  "use cache";
  cacheLife("minutes");
  const url = process.env.LIVE_API_URL;
  if (url) {
    const api = await fromApi(url);
    if (api) return api;
  }
  return fromSchedule(Date.now());
}
