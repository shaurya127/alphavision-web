import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalMeta } from "@/content/legal/meta";
import { pageMeta } from "@/lib/seo";

const meta = legalMeta("terms")!;

export const metadata: Metadata = pageMeta({ title: meta.title, description: meta.description, path: "/terms" });

export default function Page() {
  return <LegalPage slug="terms" />;
}
