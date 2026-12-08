import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LiveChip } from "@/components/LiveChip";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/Section";
import { StoreBadges } from "@/components/StoreBadges";
import { categories, liveCategories } from "@/content/categories";
import { pageMeta } from "@/lib/seo";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";

export function generateStaticParams() {
  return liveCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug && x.live);
  if (!c) return {};
  return pageMeta({
    title: `Live ${c.name.toLowerCase()} auctions in India`,
    description: `${c.blurb} How ${c.name.toLowerCase()} shows run on AlphaVision, what is shown on camera before you bid, and how it ships.`,
    path: `/categories/${c.slug}`,
  });
}

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug && x.live);
  if (!c) notFound();
  const others = liveCategories.filter((x) => x.slug !== c.slug);
  return (
    <>
      <Header dark overlay chip={<Suspense><LiveChip dark /></Suspense>} />
      <main className="flex-1">
        <section className="grain relative overflow-hidden bg-night text-white">
          <div className="absolute inset-0">
            <Image src={c.image} alt="" fill priority sizes="100vw" className="object-cover opacity-50" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0.5),rgba(18,19,22,0.95))]" />
          </div>
          <div className="container-page relative pt-32 pb-20 sm:pt-40 sm:pb-28">
            <p className="eyebrow mb-3">Category</p>
            <h1 className="display max-w-2xl text-[44px] sm:text-[68px]" data-reveal>Live {c.name.toLowerCase()}, <em>opened on camera.</em></h1>
            <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-night-text">{c.description}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {c.examples.map((e) => <span key={e} className="rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-medium ring-1 ring-white/15 ring-inset">{e}</span>)}
            </div>
          </div>
        </section>

        <Section eyebrow="What to expect" title={`How a ${c.name.toLowerCase()} show runs.`}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {c.whatToExpect.map((w, i) => (
              <li key={w} className="card card-hover flex items-start gap-3 p-5" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <CheckIcon size={20} className="mt-0.5 shrink-0 text-accent-text" />
                <span className="text-[16px] leading-relaxed text-ink">{w}</span>
              </li>
            ))}
          </ul>
          <Link href="/how-it-works" className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-ink hover:text-accent-text">How auctions, packing and returns work <ArrowRightIcon size={18} /></Link>
        </Section>

        <Section tone="surface" eyebrow="Watch a show" title="Reminders before it starts, alerts when you are outbid.">
          <StoreBadges />
          {others.length > 0 && (
            <div className="mt-12">
              <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-subtle">Also on AlphaVision</h3>
              <ul className="mt-3 flex flex-wrap gap-3">
                {others.map((o) => (
                  <li key={o.slug}><Link href={`/categories/${o.slug}`} className="btn-secondary h-11">{o.name} <ArrowRightIcon size={16} /></Link></li>
                ))}
              </ul>
            </div>
          )}
        </Section>
      </main>
      <Footer />
    </>
  );
}
