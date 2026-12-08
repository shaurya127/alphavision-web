import { isPlaceholder } from "@/content/company";

export function P({ v }: { v: string }) {
  if (isPlaceholder(v)) return <span className="placeholder-flag">{v}</span>;
  return <>{v}</>;
}
