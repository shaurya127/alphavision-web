import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { LiveChip } from "@/components/layout/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Section, PageHero } from "@/components/layout/Section";
import { Faq } from "@/components/ui/Faq";
import { SoftCloseDemo } from "@/components/demos/SoftCloseDemo";
import { PackingTimeline } from "@/components/demos/PackingTimeline";
import { DisputeTimeline } from "@/components/demos/DisputeTimeline";
import { JsonLd } from "@/components/ui/JsonLd";
import { buyerFaqs } from "@/content/faqs";
import { pageMeta } from "@/lib/seo";
import { ArrowRightIcon, CameraIcon, CheckIcon, ClockIcon, GavelIcon, PackageIcon, TruckIcon, WalletIcon } from "@/components/ui/icons";

export const metadata: Metadata = pageMeta({
  title: "How ZipGrab works: soft-close auctions, recorded packing, 48-hour returns",
  description: "How a live auction runs on ZipGrab, why nobody wins by sniping, what the packing video is, and how returns are judged against the video.",
  path: "/how-it-works",
});

const auction = [
  { icon: GavelIcon, title: "One lot at a time", text: "The host holds it up, answers questions, and opens bidding. You see the thing before you bid on it." },
  { icon: ClockIcon, title: "The soft close", text: "Every lot has a timer. A bid in the last 15 seconds adds 30 seconds. The lot only closes when nobody wants to bid any more, so there is no last-second snipe to beat." },
  { icon: WalletIcon, title: "Win it, pay for it", text: "The order shows a payment window. Pay in it and the lot is yours. Miss it and the lot goes back to the seller, and repeat misses limit your bidding." },
];

const packing = [
  { icon: CameraIcon, title: "Recorded from table to tape", text: "Packing happens after the show. The video starts with the lot on the table, ends with the sealed box and its label, and is sent to your order updates." },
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
          lead="Three rules make buying something you cannot touch feel safe: a soft close so nobody wins by sniping, a recording of the packing so the box is a record, and a 48-hour window judged against that record."
          aside={<SoftCloseDemo />}
        />

        <Section eyebrow="The auction" title={<>Nobody wins by <em>sniping.</em></>} lead="Three rules, in the order they matter in a show.">
          <ol className="relative">
            <div className="absolute left-[27px] top-6 bottom-6 w-px bg-border sm:left-[35px]" aria-hidden="true" />
            <div className="absolute left-[27px] top-6 bottom-6 w-px bg-accent sm:left-[35px]" data-line aria-hidden="true" />
            {auction.map((a, i) => (
              <li key={a.title} className="relative grid grid-cols-[56px_1fr] gap-5 py-7 sm:grid-cols-[72px_1fr] sm:gap-8 sm:py-9" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-[18px] bg-white text-accent-text shadow-card ring-1 ring-hairline sm:h-[72px] sm:w-[72px] sm:rounded-[22px]">
                  <a.icon size={26} />
                </span>
                <div className="max-w-2xl">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-subtle tnum">Rule {i + 1}</p>
                  <h3 className="mt-1 text-[24px] leading-tight sm:text-[30px]">{a.title}</h3>
                  <p className="mt-2.5 text-[16px] leading-relaxed text-muted sm:text-[17px]">{a.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <section className="grain relative bg-night py-16 text-white sm:py-24">
          <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div data-reveal="scale" className="animate-float">
              <PackingTimeline />
            </div>
            <div>
              <p className="eyebrow mb-3">Packing, recorded</p>
              <h2 className="display text-[32px] sm:text-[44px]">The box is the <em>receipt.</em></h2>
              <ul className="mt-8 space-y-6">
                {packing.map((p, i) => (
                  <li key={p.title} className="flex gap-4" data-reveal="left" style={{ "--i": i } as React.CSSProperties}>
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-input bg-white/10 text-white ring-1 ring-white/10"><p.icon size={20} /></div>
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
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
            <div className="card p-6 sm:p-8" data-reveal>
              <h3 className="text-[20px]">What counts</h3>
              <ul className="mt-4 space-y-3 text-[15.5px] text-ink">
                {[
                  ["Wrong item", "the video shows one lot, you got another."],
                  ["Damaged", "intact in the packing video, broken on arrival."],
                  ["Not as shown", "grade, weight or hallmark differs from what the host showed."],
                  ["Missing", "the packing video shows it going in, and it was not in the box."],
                ].map(([k, v], i) => (
                  <li key={k} className="flex items-start gap-3">
                    <span className="check-draw mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-tint text-success-text" style={{ "--i": i } as React.CSSProperties}>
                      <CheckIcon size={14} strokeWidth={2.5} />
                    </span>
                    <span><strong className="font-semibold">{k}:</strong> <span className="text-muted">{v}</span></span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[15.5px] leading-relaxed text-muted">
                You raise it from the order with photos. We open the packing video. The seller sees the same footage. If it is upheld, return shipping is on us and the refund goes back to the way you paid.
              </p>
              <Link href="/returns" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-accent-text">Full returns policy <ArrowRightIcon size={18} /></Link>
            </div>
            <DisputeTimeline />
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
