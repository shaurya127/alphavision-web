import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { legalMeta } from "@/content/legal/meta";
import { pageMeta } from "@/lib/seo";

const meta = legalMeta("shipping")!;

export function generateStaticParams() {
  return meta.versions.map((v) => ({ version: v.version }));
}

export async function generateMetadata({ params }: PageProps<"/shipping/[version]">): Promise<Metadata> {
  const { version } = await params;
  return pageMeta({ title: `${meta.title} (${version})`, description: meta.description, path: `/shipping/${version}`, noIndex: version !== meta.latest.version });
}

export default async function Page({ params }: PageProps<"/shipping/[version]">) {
  const { version } = await params;
  return <LegalPage slug="shipping" version={version} />;
}
