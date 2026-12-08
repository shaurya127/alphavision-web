import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { LiveChip } from "@/components/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Section, PageHero } from "@/components/Section";
import { LeadForm } from "@/components/LeadForm";
import { PortalMock } from "@/components/mocks";
import { liveCategories } from "@/content/categories";
import { pageMeta } from "@/lib/seo";
import { CameraIcon, CheckIcon, PackageIcon, ScaleIcon, WalletIcon } from "@/components/icons";

export const metadata: Metadata = pageMeta({
  title: "Sell on AlphaVision: consign stock to live shows",
  description: "For jewellers, card shops and boutiques: how consignment works on AlphaVision, when you are paid, what happens to unsold stock, and what you need to onboard.",
  path: "/sell",
});

const answers = [
  {
    icon: ScaleIcon,
    q: "Do I keep ownership?",
    a: "Yes. Consignment here means you keep title to every lot until the moment it sells. We hold it, show it and ship it. It stays yours until a buyer pays.",
  },
  {
    icon: WalletIcon,
    q: "What does the platform take?",
    a: "A percentage of the sale price of each lot that clears, nothing on lots that do not. There is no fee to upload or stage stock. The rate is in your consignment agreement, not on this page.",
  },
  {
    icon: CheckIcon,
    q: "When am I paid?",
    a: "After the buyer's 48-hour return window closes, on the payout schedule in your vendor portal. Every show you were in shows what sold, what it cleared and your share, so you know the number before it lands.",
  },
  {
    icon: PackageIcon,
    q: "What if it does not sell?",
    a: "It comes back to you. A lot can be shown in more than one show first, and you can pull a lot or set a reserve from the portal before a show locks.",
  },
  {
    icon: CameraIcon,
    q: "What protects me from a bad return?",
    a: "The same thing that protects the buyer. Every order is packed on camera, so a claim that the wrong thing arrived is judged against the video. You see the same footage we do.",
  },
];

const onboarding = ["GST certificate", "PAN card", "Bank account for payouts", "Address proof", "Category documents, such as hallmarking or grading paperwork where it applies"];

export default function Sell() {
  return (
    <>
      <Header chip={<Suspense><LiveChip /></Suspense>} />
      <main className="flex-1">
        <PageHero
          eyebrow="For sellers"
          title={<>Your stock sells faster in a <em>show</em> than on a shelf.</>}
          lead="A jeweller, a card shop or a boutique can consign stock to live shows without running one. You keep title until it sells, you are paid after the return window, and unsold stock comes back."
          aside={<PortalMock />}
        >
          <a href="#form" className="btn-primary mt-7 h-12 px-6">Tell us about your stock</a>
        </PageHero>

        <section className="relative overflow-hidden">
          <div className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sheet shadow-float">
              <Image src="/images/seller.jpg" alt="A shop owner packs graded cards into a consignment box behind his counter" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div>
              <p className="eyebrow mb-3">Consignment, the way it works here</p>
              <h2 className="display text-[32px] sm:text-[42px]">Three questions sellers ask first. <em>In the order they ask them.</em></h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">Do I get paid, when, and what happens if it does not sell. The answers are below, and the rest of the page is the detail.</p>
            </div>
          </div>
        </section>

        <Section tone="surface">
          <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
            {answers.map((x, i) => (
              <div key={x.q} className="card card-hover p-6 sm:p-7" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-violet-tint text-violet"><x.icon size={20} /></div>
                <h3 className="text-[19px] leading-snug">{x.q}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{x.a}</p>
              </div>
            ))}
            <div className="card bg-night p-6 text-white sm:p-7" data-reveal>
              <h3 className="text-[19px] leading-snug">What you need to onboard</h3>
              <p className="mt-2 text-[15px] text-night-text">Upload stock before any of it is finished. Documents block the payout, not the listing.</p>
              <ul className="mt-4 space-y-2 text-[15px]">
                {onboarding.map((o) => (
                  <li key={o} className="flex items-start gap-2.5"><CheckIcon size={18} className="mt-0.5 shrink-0 text-accent-text" />{o}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="form" eyebrow="Get in touch" title={<>Tell us <em>what you have.</em></>} lead="Seven fields. We reply with how your category runs in a show and what the next step is.">
          <div className="max-w-3xl">
            <LeadForm
              kind="sell"
              submitLabel="Send"
              fields={[
                { name: "name", label: "Your name", required: true, autoComplete: "name" },
                { name: "business", label: "Business name", required: true, autoComplete: "organization" },
                { name: "category", label: "Category", type: "select", required: true, options: [...liveCategories.map((c) => c.name), "Something else"] },
                { name: "city", label: "City", required: true, autoComplete: "address-level2" },
                { name: "stockValue", label: "Rough monthly stock value", required: true, placeholder: "e.g. ₹2 to 5 lakh", hint: "A range is fine. It helps us plan how many shows your stock needs." },
                { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", placeholder: "+91" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
              ]}
              successTitle="Got it. We will be in touch."
              successBody="Your reference is {ref}. Someone from the team will call or write within a few working days."
            />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
