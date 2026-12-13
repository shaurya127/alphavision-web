import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { LiveChip } from "@/components/layout/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Section, PageHero } from "@/components/layout/Section";
import { LeadForm } from "@/components/forms/LeadForm";
import { RunSheetMock } from "@/components/demos/RunSheetMock";
import { ChatAnswers } from "@/components/demos/ChatAnswers";
import { Stepper } from "@/components/ui/Stepper";
import { liveCategories } from "@/content/categories";
import { pageMeta } from "@/lib/seo";
import { CalendarIcon, PackageIcon, PlayIcon, WalletIcon } from "@/components/ui/icons";

export const metadata: Metadata = pageMeta({
  title: "Host a live show on ZipGrab",
  description: "For creators and influencers: what a host does in a show, how long a show runs, how the fee works, when you are paid, and why the stock is not your problem.",
  path: "/host",
});

const answers = [
  { q: "What do I actually do?", a: "You run the show. Hold each lot up, say what it is, answer the chat, and call the close. The run sheet, the lot order and the prices are prepared with you before you go live." },
  { q: "How long is a show?", a: "Long enough to get through the run sheet without rushing. A typical sheet is a dozen to twenty lots, and the length is agreed when the show is scheduled." },
  { q: "How does the rate work?", a: "A flat fee per show plus a percentage of what clears in it. The figures are in your hosting agreement, not on this page, and the fee is yours whether or not the show sells out." },
  { q: "When does payout land?", a: "After the return window for that show closes, on the same schedule sellers are paid. You see what the show cleared and your share in your portal before it lands." },
  { q: "Do I have to handle stock?", a: "No. Stock comes from consigning sellers. It is checked, staged, packed and shipped by the platform after the show, and the packing is recorded for the buyer. You never post a parcel." },
  { q: "Will I look stupid on camera?", a: "There is a rehearsal before anyone goes live, with the real lots and the real run sheet. Nobody does a first show cold." },
];

const showDay = [
  { icon: CalendarIcon, k: "Before", t: "Rehearsal", s: "Real lots, real run sheet, a dry run of the close." },
  { icon: PlayIcon, k: "Show day", t: "Go live", s: "You talk, the chat asks, you call each lot." },
  { icon: PackageIcon, k: "After", t: "We pack and ship", s: "Packing recorded and sent to the buyer." },
  { icon: WalletIcon, k: "Return window closes", t: "Payout", s: "Flat fee plus your share of what cleared." },
];

export default function Host() {
  return (
    <>
      <Header chip={<Suspense><LiveChip /></Suspense>} />
      <main className="flex-1">
        <PageHero
          eyebrow="For hosts"
          title={<>You bring the audience. <em>We bring everything else.</em></>}
          lead="If people already watch you talk about cards, jewellery or collectibles, a show is the same thing with a buy button. The stock, the packing and the shipping are not your problem."
          aside={<RunSheetMock />}
        >
          <a href="#form" className="btn-primary mt-7 h-12 px-6">Apply to host</a>
        </PageHero>

        <section className="relative overflow-hidden">
          <div className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="eyebrow mb-3">What hosts want to know</p>
              <h2 className="display text-[32px] sm:text-[42px]">What you earn, how much work it is, and <em>whether you will look stupid.</em></h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">Those are the three real questions. Answered below, in that order, the way we would answer them on a call.</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sheet shadow-float" data-reveal="scale">
              <Image src="/images/host.jpg" alt="A host adjusts a ring light before a show, lots laid out on the table" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" data-ken />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0),rgba(18,19,22,0.35))]" aria-hidden="true" />
              {[
                { t: "Stock supplied", c: "left-4 top-4", i: 0 },
                { t: "Rehearsed first", c: "right-4 top-14", i: 1 },
                { t: "Never post a parcel", c: "left-6 bottom-5", i: 2 },
              ].map((ch) => (
                <span key={ch.t} className={`chip-in bob absolute ${ch.c} rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-semibold text-ink shadow-card backdrop-blur`} style={{ "--i": ch.i } as React.CSSProperties} aria-hidden="true">
                  {ch.t}
                </span>
              ))}
            </div>
          </div>
        </section>

        <Section tone="surface" eyebrow="Show day" title={<>One show, <em>front to back.</em></>}>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {showDay.map((d, i) => (
              <li key={d.t} className="tilt relative bg-white p-6 shadow-card ring-1 ring-hairline first:rounded-l-sheet last:rounded-r-sheet max-lg:rounded-card lg:border-l lg:border-dashed lg:border-border lg:first:border-l-0" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="absolute -left-[9px] top-1/2 hidden h-[18px] w-[18px] -translate-y-1/2 rounded-full bg-surface lg:block [li:first-child>&]:hidden" aria-hidden="true" />
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-input bg-accent-tint text-accent-text"><d.icon size={20} /></span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-subtle">{d.k}</span>
                </div>
                <h3 className="mt-5 text-[20px]">{d.t}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{d.s}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section eyebrow="Straight answers" title={<>The six questions, <em>answered like a chat.</em></>}>
          <ChatAnswers items={answers} />
        </Section>

        <Section id="form" eyebrow="Apply" title={<>Tell us where <em>your audience</em> is.</>} lead="Five fields. We reply with how a first show would run for your category.">
          <div className="mb-8">
            <Stepper current={0} steps={[{ t: "You apply", s: "Where your audience is and roughly how big." }, { t: "A call and a rehearsal", s: "We plan a first run sheet with you, then do a dry run." }, { t: "Your first show", s: "Stock staged, chat open, you go live." }]} />
          </div>
          <div className="max-w-3xl">
            <LeadForm
              kind="host"
              submitLabel="Apply"
              fields={[
                { name: "name", label: "Your name", required: true, autoComplete: "name" },
                { name: "audience", label: "Where your audience is", type: "select", required: true, options: ["Instagram", "YouTube", "WhatsApp groups", "Telegram", "A physical shop", "Somewhere else"] },
                { name: "followers", label: "Follower count", required: true, placeholder: "Roughly", hint: "On the platform where most of them are." },
                { name: "category", label: "Category", type: "select", required: true, options: [...liveCategories.map((c) => c.name), "Something else"] },
                { name: "city", label: "City", required: true, autoComplete: "address-level2" },
                { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", placeholder: "+91" },
              ]}
              successTitle="Thanks. We will reach out."
              successBody="Your reference is {ref}. We will call or message you on WhatsApp within a few working days."
            />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
