import { LogoMark } from "@/components/layout/Logo";

export function ChatAnswers({ items }: { items: { q: string; a: string }[] }) {
  return (
    <ol className="mx-auto max-w-3xl space-y-7">
      {items.map((x, i) => (
        <li key={x.q} className="space-y-3">
          <div className="flex justify-end" data-reveal="right" style={{ "--i": i * 2 } as React.CSSProperties}>
            <p className="max-w-[80%] rounded-[22px] rounded-br-[8px] bg-night px-5 py-3.5 text-[16px] font-medium leading-snug text-white shadow-card sm:max-w-[70%]">{x.q}</p>
          </div>
          <div className="flex items-end gap-3" data-reveal="left" style={{ "--i": i * 2 + 1 } as React.CSSProperties}>
            <LogoMark size={28} />
            <p className="max-w-[88%] rounded-[22px] rounded-bl-[8px] border border-hairline bg-white px-5 py-3.5 text-[15.5px] leading-relaxed text-ink shadow-card sm:max-w-[78%]">{x.a}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
