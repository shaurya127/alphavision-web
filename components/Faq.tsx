import type { Faq as FaqItem } from "@/content/faqs";
import { ChevronDownIcon } from "./icons";

export function Faq({ items, className = "" }: { items: FaqItem[]; className?: string }) {
  return (
    <div className={`divide-y divide-hairline rounded-card border border-hairline bg-white ${className}`}>
      {items.map((f) => (
        <details key={f.q} className="group px-5 sm:px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDownIcon className="shrink-0 text-subtle transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-5 text-[16px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
