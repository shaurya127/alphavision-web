import Image from "next/image";
import { company } from "@/content/company";

function Badge({ href, children, label }: { href: string | null; children: React.ReactNode; label: string }) {
  const cls = "inline-flex h-10 shrink-0 items-center transition-opacity hover:opacity-90";
  if (!href) {
    return (
      <span role="img" className={`${cls} cursor-not-allowed opacity-60`} aria-label={`${label} (link not live yet)`} title="Store link not live yet">
        {children}
      </span>
    );
  }
  return (
    <a href={href} className={cls} aria-label={label} rel="noopener">
      {children}
    </a>
  );
}

export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Badge href={company.stores.appStore} label="Download on the App Store">
        <Image src="/badges/app-store.svg" alt="" width={120} height={40} className="h-10 w-auto" />
      </Badge>
      <Badge href={company.stores.playStore} label="Get it on Google Play">
        <Image src="/badges/google-play.png" alt="" width={152} height={59} className="-m-[9px] h-[59px] w-[152px]" />
      </Badge>
    </div>
  );
}
