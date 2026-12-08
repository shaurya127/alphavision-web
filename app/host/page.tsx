import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { LiveChip } from "@/components/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Section, PageHero } from "@/components/Section";
import { LeadForm } from "@/components/LeadForm";
import { RunSheetMock } from "@/components/mocks";
import { liveCategories } from "@/content/categories";
import { pageMeta } from "@/lib/seo";
import { CalendarIcon, ClockIcon, MicIcon, PackageIcon, UsersIcon, WalletIcon } from "@/components/icons";

export const metadata: Metadata = pageMeta({
  title: "Host a live show on AlphaVision",
  description: "For creators and influencers: what a host does in a show, how long a show runs, how the fee works, when you are paid, and why the stock is not your problem.",
  path: "/host",
});

const answers = [
  { icon: MicIcon, q: "What do I actually do?", a: "You run the show. Hold each lot up, say what it is, answer the chat, and call the close. The run sheet, the lot order and the prices are prepared with you before you go live." },
  { icon: ClockIcon, q: "How long is a show?", a: "Long enough to get through the run sheet without rushing. A typical sheet is a dozen to twenty lots, and the length is agreed when the show is scheduled." },
  { icon: WalletIcon, q: "How does the rate work?", a: "A flat fee per show plus a percentage of what clears in it. The figures are in your hosting agreement, not on this page, and the fee is yours whether or not the show sells out." },
  { icon: CalendarIcon, q: "When does payout land?", a: "After the return window for that show closes, on the same schedule sellers are paid. You see what the show cleared and your share in your portal before it lands." },
  { icon: PackageIcon, q: "Do I have to handle stock?", a: "No. Stock comes from consigning sellers. It is checked, staged, packed on camera and shipped by the platform. You never post a parcel." },
  { icon: UsersIcon, q: "Will I look stupid on camera?", a: "There is a rehearsal before anyone goes live, with the real lots and the real run sheet. Nobody does a first show cold." },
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

        <section>
          <div className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="eyebrow mb-3">What hosts want to know</p>
              <h2 className="display text-[32px] sm:text-[42px]">What you earn, how much work it is, and <em>whether you will look stupid.</em></h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">Those are the three real questions. Answered below, in that order.</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sheet shadow-float">
              <Image src="/images/host.jpg" alt="A host adjusts a ring light before a show, lots laid out on the table" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </div>
        </section>

        <Section tone="surface">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {answers.map((x, i) => (
              <div key={x.q} className="card card-hover p-6 sm:p-7" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-accent-tint text-accent-text"><x.icon size={20} /></div>
                <h3 className="text-[19px] leading-snug">{x.q}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{x.a}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="form" eyebrow="Apply" title={<>Tell us where <em>your audience</em> is.</>} lead="Five fields. We reply with how a first show would run for your category.">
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
