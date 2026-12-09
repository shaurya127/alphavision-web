import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LiveChip } from "@/components/layout/LiveChip";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { Marquee } from "@/components/ui/Marquee";
import { categories, liveCategories } from "@/content/categories";
import { pageMeta } from "@/lib/seo";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";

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
            <Image src={c.image} alt="" fill priority sizes="100vw" className="object-cover opacity-50" data-ken />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0.5),rgba(18,19,22,0.95))]" />
          </div>
          <div className="container-page relative pt-32 pb-20 sm:pt-40 sm:pb-28">
            <p className="eyebrow mb-3" data-rise>Category</p>
            <h1 className="display max-w-2xl text-[44px] sm:text-[68px]" data-rise style={{ "--i": 1 } as React.CSSProperties}>Live {c.name.toLowerCase()}, <em>opened on camera.</em></h1>
            <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-night-text" data-rise style={{ "--i": 2 } as React.CSSProperties}>{c.description}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {c.examples.map((e, i) => <span key={e} className="chip-in rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-medium ring-1 ring-white/15 ring-inset" style={{ "--i": i } as React.CSSProperties}>{e}</span>)}
            </div>
          </div>
        </section>

        <Marquee />

        <Section eyebrow="Before bidding opens" title={`How a ${c.name.toLowerCase()} show runs.`}>
          <ol className="grid gap-4 sm:grid-cols-2">
            {c.whatToExpect.map((w, i) => (
              <li key={w} className="tilt card flex items-start gap-4 p-5 sm:p-6" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="check-draw inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-input bg-success-tint text-success-text" style={{ "--i": i } as React.CSSProperties}><CheckIcon size={18} strokeWidth={2.5} /></span>
                <span>
                  <span className="block text-[12px] font-bold uppercase tracking-wider text-subtle tnum">On camera · {i + 1}</span>
                  <span className="mt-1 block text-[16px] leading-relaxed text-ink">{w}</span>
                </span>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-ink hover:text-accent-text">How auctions, packing and returns work <ArrowRightIcon size={18} /></Link>
        </Section>

        <section className="container-page pb-16 sm:pb-24">
          <div className="grain relative overflow-hidden rounded-sheet bg-night p-8 text-white sm:p-12" data-reveal="scale">
            <div className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(244,55,31,0.35),rgba(244,55,31,0)_65%)]" aria-hidden="true" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
              <div>
                <p className="eyebrow mb-3">Watch a {c.name.toLowerCase()} show</p>
                <h2 className="display text-[30px] sm:text-[40px]">Reminders before it starts. <em>Alerts</em> when you are outbid.</h2>
                <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-night-text">Shows also run in any browser. The app is the better way to never miss a lot.</p>
                <div className="mt-6"><StoreBadges /></div>
              </div>
              {others.length > 0 && (
                <div className="rounded-card bg-white/6 p-5 ring-1 ring-white/10">
                  <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/60">Also on AlphaVision</h3>
                  <ul className="mt-3 space-y-2">
                    {others.map((o) => (
                      <li key={o.slug}>
                        <Link href={`/categories/${o.slug}`} className="group flex items-center justify-between rounded-input bg-white/6 px-4 py-3 text-[15px] font-semibold ring-1 ring-white/10 transition-colors hover:bg-white/12">
                          {o.name} <ArrowRightIcon size={16} className="transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
