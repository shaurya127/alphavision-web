import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { LiveChip } from "@/components/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Section, PageHero } from "@/components/Section";
import { Faq } from "@/components/Faq";
import { SoftCloseDemo } from "@/components/SoftCloseDemo";
import { JsonLd } from "@/components/JsonLd";
import { buyerFaqs } from "@/content/faqs";
import { pageMeta } from "@/lib/seo";
import { ArrowRightIcon, CameraIcon, ClockIcon, GavelIcon, PackageIcon, ShieldIcon, TruckIcon, WalletIcon } from "@/components/icons";

export const metadata: Metadata = pageMeta({
  title: "How AlphaVision works: soft-close auctions, packed on camera, 48-hour returns",
  description: "How a live auction runs on AlphaVision, why nobody wins by sniping, what packed on camera means, and how returns are judged against the video.",
  path: "/how-it-works",
});

const auction = [
  { icon: GavelIcon, title: "One lot at a time", text: "The host holds it up, answers questions, and opens bidding. You see the thing before you bid on it." },
  { icon: ClockIcon, title: "The soft close", text: "Every lot has a timer. A bid in the last 15 seconds adds 30 seconds. The lot only closes when nobody wants to bid any more, so there is no last-second snipe to beat." },
  { icon: WalletIcon, title: "Win it, pay for it", text: "The order shows a payment window. Pay in it and the lot is yours. Miss it and the lot goes back to the seller, and repeat misses limit your bidding." },
];

const packing = [
  { icon: CameraIcon, title: "Filmed from table to tape", text: "The packing video starts with the lot on the table and ends with the sealed box and its label." },
  { icon: TruckIcon, title: "Insured and tracked", text: "Every parcel is insured for its sale price and tracked. The link is on the order and sent to you on WhatsApp." },
  { icon: PackageIcon, title: "Combined where it is safe", text: "Win three lots in one show and they ship together, with shipping charged once." },
];

export default function HowItWorks() {
  return (
    <>
      <Header chip={<Suspense><LiveChip /></Suspense>} />
      <main className="flex-1">
        <PageHero
          eyebrow="How it works"
          title={<>Live auctions where the proof is <em>part of the show.</em></>}
          lead="Three rules make buying something you cannot touch feel safe: a soft close so nobody wins by sniping, packing on camera so the box is a record, and a 48-hour window judged against that record."
          aside={<SoftCloseDemo />}
        />

        <Section eyebrow="The auction" title={<>Nobody wins by <em>sniping.</em></>}>
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
            {auction.map((a, i) => (
              <div key={a.title} className="card card-hover p-6 sm:p-7" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-input bg-accent-tint text-accent-text"><a.icon size={22} /></div>
                <h3 className="text-[20px] leading-snug">{a.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{a.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <section className="bg-night py-16 text-white sm:py-24">
          <div className="container-page grid items-center gap-10 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sheet ring-1 ring-white/10 shadow-dark-card">
              <Image src="/images/packing.jpg" alt="A parcel being sealed on a packing table while a phone records it" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div>
              <p className="eyebrow mb-3">Packed on camera</p>
              <h2 className="display text-[32px] sm:text-[44px]">The box is the <em>receipt.</em></h2>
              <ul className="mt-8 space-y-6">
                {packing.map((p) => (
                  <li key={p.title} className="flex gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-input bg-white/10 text-white"><p.icon size={20} /></div>
                    <div>
                      <h3 className="text-[18px]">{p.title}</h3>
                      <p className="mt-1 text-[15.5px] leading-relaxed text-night-text">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Section eyebrow="Returns" title={<>48 hours to say <em>something is wrong.</em></>}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div className="card p-6 sm:p-8">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-input bg-success-tint text-success"><ShieldIcon size={22} /></div>
              <h3 className="text-[20px]">What counts</h3>
              <ul className="mt-3 space-y-2 text-[15.5px] text-muted">
                <li>Wrong item: the video shows one lot, you got another.</li>
                <li>Damaged: intact on camera, broken on arrival.</li>
                <li>Not as shown: grade, weight or hallmark differs from what the host showed.</li>
                <li>Missing: it went into the box on camera and was not in it.</li>
              </ul>
            </div>
            <div className="card p-6 sm:p-8">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-input bg-surface text-ink"><ClockIcon size={22} /></div>
              <h3 className="text-[20px]">How it is decided</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
                You raise it from the order with photos. We open the packing video. The seller sees the same footage. If it is upheld, return shipping is on us and the refund goes back to the way you paid. No argument about who said what, because the record exists.
              </p>
              <Link href="/returns" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-accent-text">Full returns policy <ArrowRightIcon size={18} /></Link>
            </div>
          </div>
        </Section>

        <Section tone="surface" eyebrow="Questions" title="The things people ask before their first bid.">
          <Faq items={buyerFaqs} className="max-w-3xl" />
        </Section>
      </main>
      <Footer />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: buyerFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
