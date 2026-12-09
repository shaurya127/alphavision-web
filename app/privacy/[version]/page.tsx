import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalMeta } from "@/content/legal/meta";
import { pageMeta } from "@/lib/seo";

const meta = legalMeta("privacy")!;

export function generateStaticParams() {
  return meta.versions.map((v) => ({ version: v.version }));
}

export async function generateMetadata({ params }: PageProps<"/privacy/[version]">): Promise<Metadata> {
  const { version } = await params;
  return pageMeta({ title: `${meta.title} (${version})`, description: meta.description, path: `/privacy/${version}`, noIndex: version !== meta.latest.version });
}

export default async function Page({ params }: PageProps<"/privacy/[version]">) {
  const { version } = await params;
  return <LegalPage slug="privacy" version={version} />;
}
