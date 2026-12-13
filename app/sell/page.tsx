import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { LiveChip } from "@/components/layout/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Section, PageHero } from "@/components/layout/Section";
import { LeadForm } from "@/components/forms/LeadForm";
import { PortalMock } from "@/components/demos/PortalMock";
import { LotJourney } from "@/components/demos/LotJourney";
import { Stepper } from "@/components/ui/Stepper";
import { liveCategories } from "@/content/categories";
import { pageMeta } from "@/lib/seo";
import { CameraIcon, CheckIcon, PackageIcon, ScaleIcon, WalletIcon } from "@/components/ui/icons";

export const metadata: Metadata = pageMeta({
  title: "Sell on ZipGrab: consign stock to live shows",
  description: "For jewellers, card shops and boutiques: how consignment works on ZipGrab, when you are paid, what happens to unsold stock, and what you need to onboard.",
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
    a: "The same thing that protects the buyer. Every lot is shown on camera in the show, so a claim that the wrong thing arrived is checked against the show recording. You see the same thing we do.",
  },
];

const onboarding = ["GST certificate", "PAN card", "Bank account for payouts", "Address proof", "Category documents, such as hallmarking or grading paperwork where it applies"];

export default function Sell() {
  return (
    <>
      <Header dark chip={<Suspense><LiveChip dark /></Suspense>} />
      <main className="flex-1">
        <PageHero
          eyebrow="For sellers"
          title={<>Your stock sells faster in a <em>show</em> than on a shelf.</>}
          lead="A jeweller, a card shop or a boutique can consign stock to live shows without running one. You keep title until it sells, you are paid after the return window, and unsold stock comes back."
          aside={<PortalMock />}
        >
          <a href="#form" className="btn-primary mt-7 h-12 px-6">Tell us about your stock</a>
        </PageHero>

        <Section tone="night" eyebrow="One lot, start to finish" title={<>Where your stock is, <em>at every moment.</em></>} lead="Follow one lot. It stays yours until the buyer pays, and you can see which station it is at from the portal.">
          <LotJourney />
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["Pull it any time before a show locks", "Set a reserve or take a lot back from the portal."],
              ["Shown more than once if it does not clear", "A lot can sit in several shows before it comes back to you."],
              ["Paid after the return window", "What sold, what it cleared and your share, before it lands."],
            ].map(([t, x], i) => (
              <div key={t} className="rounded-card bg-white/6 p-5 ring-1 ring-white/10" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <p className="text-[15.5px] font-semibold">{t}</p>
                <p className="mt-1 text-[14px] text-night-text">{x}</p>
              </div>
            ))}
          </div>
        </Section>

        <section className="relative overflow-hidden">
          <div className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sheet shadow-float" data-reveal="scale">
              <Image src="/images/seller.jpg" alt="A shop owner packs graded cards into a consignment box behind his counter" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" data-ken />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0),rgba(18,19,22,0.35))]" aria-hidden="true" />
              {[
                { t: "Title stays yours", c: "left-4 top-4", i: 0 },
                { t: "Packed by us", c: "right-4 top-16", i: 1 },
                { t: "Back if unsold", c: "left-6 bottom-5", i: 2 },
              ].map((ch) => (
                <span key={ch.t} className={`chip-in bob absolute ${ch.c} rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-semibold text-ink shadow-card backdrop-blur`} style={{ "--i": ch.i } as React.CSSProperties} aria-hidden="true">
                  {ch.t}
                </span>
              ))}
            </div>
            <div>
              <p className="eyebrow mb-3">Consignment, the way it works here</p>
              <h2 className="display text-[32px] sm:text-[42px]">Five questions sellers ask first. <em>In the order they ask them.</em></h2>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">Do I keep it, what do you take, when am I paid, what if it does not sell, and what protects me. The answers are below, in that order.</p>
            </div>
          </div>
        </section>

        <Section tone="surface">
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <ol className="card divide-y divide-hairline p-0">
              {answers.map((x, i) => (
                <li key={x.q} className="group grid gap-4 px-6 py-6 transition-colors hover:bg-accent-tint-2 sm:grid-cols-[56px_1fr] sm:px-7" data-reveal style={{ "--i": i } as React.CSSProperties}>
                  <div className="flex items-center gap-3 sm:block">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-input bg-violet-tint text-violet transition-transform group-hover:-rotate-6"><x.icon size={20} /></span>
                    <span className="text-[12px] font-bold text-subtle tnum sm:hidden">0{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-[19px] leading-snug">{x.q}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{x.a}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card bg-night p-6 text-white sm:p-7 lg:sticky lg:top-28 lg:self-start" data-reveal="right">
              <h3 className="text-[19px] leading-snug">What you need to onboard</h3>
              <p className="mt-2 text-[15px] text-night-text">Upload stock before any of it is finished. Documents block the payout, not the listing.</p>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {onboarding.map((o, i) => (
                  <li key={o} className="flex items-start gap-2.5">
                    <span className="check-draw mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/25 text-purple-bright" style={{ "--i": i } as React.CSSProperties}><CheckIcon size={12} strokeWidth={2.5} /></span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="form" eyebrow="Get in touch" title={<>Tell us <em>what you have.</em></>} lead="Seven fields. We reply with how your category runs in a show and what the next step is.">
          <div className="mb-8">
            <Stepper current={0} steps={[{ t: "You send this form", s: "Category, city and a rough stock value." }, { t: "We reply with a plan", s: "How your category runs in a show, and what to send first." }, { t: "Consign and go live", s: "Agreement, documents, then your first lots staged." }]} />
          </div>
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
