import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalMeta } from "@/content/legal/meta";
import { pageMeta } from "@/lib/seo";

const meta = legalMeta("shipping")!;

export const metadata: Metadata = pageMeta({ title: meta.title, description: meta.description, path: "/shipping" });

export default function Page() {
  return <LegalPage slug="shipping" />;
}
