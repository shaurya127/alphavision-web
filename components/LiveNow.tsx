import Link from "next/link";
import { getLiveStatus } from "@/lib/live";
import { company } from "@/content/company";
import { ArrowRightIcon, CalendarIcon, EyeIcon } from "./icons";

function formatWhen(iso: string) {
  const d = new Date(iso);
  const day = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(d);
  const time = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(d);
  return `${day}, ${time} IST`;
}

export async function LiveNow() {
  const status = await getLiveStatus();
  if (!status.live && !status.next) return null;

  if (status.live) {
    const s = status.live;
    return (
      <div className="container-page -mt-7 relative z-10">
        <a
          href={s.url}
          className="card flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4 transition-shadow hover:shadow-float sm:px-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-text px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse-dot" />
            Live now
          </span>
          <span className="text-[16px] font-semibold">{s.title}</span>
          <span className="text-[15px] text-muted">
            with {s.host} · {s.category}
          </span>
          {s.watching > 0 && (
            <span className="inline-flex items-center gap-1.5 text-[14px] text-muted">
              <EyeIcon size={16} /> {s.watching.toLocaleString("en-IN")} watching
            </span>
          )}
          <span className="ml-auto inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-text">
            Watch <ArrowRightIcon size={18} />
          </span>
        </a>
      </div>
    );
  }

  const n = status.next!;
  return (
    <div className="container-page -mt-7 relative z-10">
      <Link
        href={n.url ?? company.appUrl}
        className="card flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4 transition-shadow hover:shadow-float sm:px-6"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-violet-tint px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-violet">
          <CalendarIcon size={14} /> Next show
        </span>
        <span className="text-[16px] font-semibold">{n.title}</span>
        <span className="text-[15px] text-muted">
          with {n.host} · {n.category}
        </span>
        <span className="text-[15px] font-medium">{formatWhen(n.startsAt)}</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent-text">
          Set a reminder <ArrowRightIcon size={18} />
        </span>
      </Link>
    </div>
  );
}
