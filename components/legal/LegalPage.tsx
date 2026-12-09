import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { LiveChip } from "@/components/layout/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { legalBodies, legalMeta } from "@/content/legal";
import { ReadingProgress } from "@/components/legal/ReadingProgress";

function fmt(iso: string) {
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(iso));
}

export function LegalPage({ slug, version }: { slug: string; version?: string }) {
  const meta = legalMeta(slug);
  if (!meta) notFound();
  const v = version ? meta.versions.find((x) => x.version === version) : meta.latest;
  if (!v) notFound();
  const Body = legalBodies[slug]?.[v.version];
  if (!Body) notFound();
  const isLatest = v.version === meta.latest.version;

  return (
    <>
      <ReadingProgress />
      <Header chip={<Suspense><LiveChip /></Suspense>} />
      <main className="flex-1">
        <div className="border-b border-hairline bg-surface">
          <div className="container-page py-12 sm:py-16">
            <p className="eyebrow mb-3">Legal</p>
            <h1 className="text-[34px] leading-[1.06] sm:text-[48px]">{meta.title}</h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">{meta.description}</p>
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[14px]">
              <div className="flex gap-2">
                <dt className="font-semibold text-ink">Version</dt>
                <dd className="text-muted">{v.version}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-ink">Last updated</dt>
                <dd className="text-muted">
                  <time dateTime={v.updated}>{fmt(v.updated)}</time>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-ink">Operator</dt>
                <dd className="text-muted">
                  <OperatorName />
                </dd>
              </div>
            </dl>
            {!isLatest && (
              <p className="mt-5 inline-flex items-center gap-2 rounded-input bg-warning-tint px-4 py-2.5 text-[14px] font-medium text-warning">
                This is an older version, kept because orders placed under it still refer to it.{" "}
                <Link href={`/${slug}`} className="underline underline-offset-2">Read the current version</Link>
              </p>
            )}
          </div>
        </div>
        <article className="container-page grid gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_260px]">
          <div className="prose-legal max-w-[720px]">
            <Body />
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.12em] text-subtle">Versions</h2>
            <ul className="mt-3 space-y-2 text-[14px]">
              {[...meta.versions].reverse().map((x) => (
                <li key={x.version}>
                  <Link href={x.version === meta.latest.version ? `/${slug}` : `/${slug}/${x.version}`} className={`${x.version === v.version ? "font-semibold text-ink" : "text-muted hover:text-ink"}`}>
                    {x.version} · {fmt(x.updated)}
                  </Link>
                  <p className="text-[13px] text-subtle">{x.summary}</p>
                </li>
              ))}
            </ul>
            <h2 className="mt-8 text-[13px] font-bold uppercase tracking-[0.12em] text-subtle">Related</h2>
            <ul className="mt-3 space-y-2 text-[14px]">
              {["privacy", "terms", "returns", "shipping", "fees"].filter((s) => s !== slug).map((s) => (
                <li key={s}>
                  <Link href={`/${s}`} className="text-muted hover:text-ink">{legalMeta(s)?.title}</Link>
                </li>
              ))}
              <li><Link href="/delete-account" className="text-muted hover:text-ink">Delete your account</Link></li>
              <li><Link href="/support" className="text-muted hover:text-ink">Support and grievance officer</Link></li>
            </ul>
          </aside>
        </article>
      </main>
      <Footer />
    </>
  );
}

import { company } from "@/content/company";
import { P } from "@/components/ui/Placeholder";
function OperatorName() {
  return <P v={company.legalName} />;
}
