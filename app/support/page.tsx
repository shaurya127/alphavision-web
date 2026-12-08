import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { LiveChip } from "@/components/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Section, PageHero } from "@/components/Section";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { P } from "@/components/Placeholder";
import { company, isPlaceholder } from "@/content/company";
import { supportFaqs } from "@/content/faqs";
import { pageMeta } from "@/lib/seo";
import { GlobeIcon, MailIcon, ShieldIcon, TrashIcon } from "@/components/icons";

export const metadata: Metadata = pageMeta({
  title: "Support, contact and grievance officer",
  description: "How to reach AlphaVision about an order, a return, a payout or your account, and the grievance officer named under the Consumer Protection (E-Commerce) Rules, 2020.",
  path: "/support",
});

export default function Support() {
  const g = company.grievanceOfficer;
  return (
    <>
      <Header chip={<Suspense><LiveChip /></Suspense>} />
      <main className="flex-1">
        <PageHero eyebrow="Support" title={<>Help with an order, a return or <em>your account.</em></>} lead="Order problems are fastest from the order itself, because the packing video is already attached. Everything else is below." />

        <Section>
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
            <div className="card card-hover p-6" data-reveal>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-accent-tint text-accent-text"><GlobeIcon size={20} /></div>
              <h2 className="text-[19px]">From the order</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">Open the order in the app or at <a href={company.appUrl} className="font-medium text-ink underline decoration-accent/50 underline-offset-4">app.{company.domain}</a>, then choose Raise a dispute or Track parcel. The packing video is right there.</p>
            </div>
            <div className="card card-hover p-6" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-accent-tint text-accent-text"><MailIcon size={20} /></div>
              <h2 className="text-[19px]">By email</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                For anything that is not tied to one order: {isPlaceholder(company.support.email) ? <P v={company.support.email} /> : <a href={`mailto:${company.support.email}`} className="font-medium text-ink underline decoration-accent/50 underline-offset-4">{company.support.email}</a>}. Include your registered phone number so we can find you.
              </p>
            </div>
            <div className="card card-hover p-6" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-accent-tint text-accent-text"><TrashIcon size={20} /></div>
              <h2 className="text-[19px]">Delete your account</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">Works without the app and without signing in. <Link href="/delete-account" className="font-medium text-ink underline decoration-accent/50 underline-offset-4">Request deletion here</Link>.</p>
            </div>
          </div>
        </Section>

        <Section tone="surface" eyebrow="FAQ" title="Short answers to the common ones.">
          <Faq items={supportFaqs} className="max-w-3xl" />
        </Section>

        <Section id="grievance" eyebrow="Grievance officer" title="If something was not resolved, this is who is accountable.">
          <div className="card max-w-3xl p-6 sm:p-8" data-reveal>
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-input bg-violet-tint text-violet"><ShieldIcon size={22} /></div>
            <p className="text-[15.5px] leading-relaxed text-muted">
              Named under the Consumer Protection (E-Commerce) Rules, 2020, the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.
            </p>
            <dl className="mt-6 grid gap-x-8 gap-y-3 text-[15.5px] sm:grid-cols-[160px_1fr]">
              <dt className="font-semibold">Name</dt>
              <dd className="text-muted"><P v={g.name} /></dd>
              <dt className="font-semibold">Designation</dt>
              <dd className="text-muted">{g.designation}</dd>
              <dt className="font-semibold">Email</dt>
              <dd className="text-muted"><P v={g.email} /></dd>
              <dt className="font-semibold">Postal address</dt>
              <dd className="text-muted"><P v={g.address} /></dd>
              <dt className="font-semibold">Our commitment</dt>
              <dd className="text-muted">Every grievance is acknowledged within {g.acknowledgeWithin} of receipt and resolved within {g.resolveWithin}.</dd>
            </dl>
          </div>
        </Section>
      </main>
      <Footer />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: supportFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
