import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { LiveChip } from "@/components/layout/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Section, PageHero } from "@/components/layout/Section";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Email } from "@/components/ui/Email";
import { company } from "@/content/company";
import { supportFaqs } from "@/content/faqs";
import { pageMeta } from "@/lib/seo";
import { ArrowRightIcon, GlobeIcon, MailIcon, ShieldIcon, TrashIcon, VideoIcon } from "@/components/ui/icons";
import { LogoMark } from "@/components/layout/Logo";

export const metadata: Metadata = pageMeta({
  title: "Support, contact and grievance officer",
  description: "How to reach ZipGrab about an order, a return, a payout or your account, and the grievance officer named under the Consumer Protection (E-Commerce) Rules, 2020.",
  path: "/support",
});

export default function Support() {
  const g = company.grievanceOfficer;
  return (
    <>
      <Header dark chip={<Suspense><LiveChip dark /></Suspense>} />
      <main className="flex-1">
        <PageHero eyebrow="Support" title={<>Help with an order, a return or <em>your account.</em></>} lead="Order problems are fastest from the order itself, because the order details are already attached. Everything else is below." />

        <Section eyebrow="Pick the fastest route" title={<>Three doors. <em>The first one is usually right.</em></>}>
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
            <a href={company.appUrl} className="tilt group card relative overflow-hidden p-6 sm:p-7" data-reveal>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-accent-tint text-accent-text"><GlobeIcon size={20} /></div>
              <h2 className="text-[19px]">From the order</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">Open the order in the app or at app.{company.domain}, then choose Raise a dispute or Track parcel.</p>
              <span className="chip-in mt-4 inline-flex items-center gap-1.5 rounded-full bg-success-tint px-2.5 py-1 text-[12px] font-bold text-success-text" style={{ "--i": 1 } as React.CSSProperties}>
                <VideoIcon size={14} /> Order details already attached
              </span>
              <span className="absolute right-5 top-5 text-subtle transition-transform group-hover:translate-x-1 group-hover:text-accent-text"><ArrowRightIcon size={20} /></span>
            </a>
            <div className="tilt card p-6 sm:p-7" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-accent-tint text-accent-text"><MailIcon size={20} /></div>
              <h2 className="text-[19px]">By email</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                For anything not tied to one order: <Email address={company.support.email} className="font-medium text-ink underline decoration-accent/50 underline-offset-4" />. Include your registered phone number so we can find you.
              </p>
            </div>
            <Link href="/delete-account" className="tilt group card relative p-6 sm:p-7" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-surface text-ink"><TrashIcon size={20} /></div>
              <h2 className="text-[19px]">Delete your account</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">Works without the app and without signing in. Takes one form.</p>
              <span className="absolute right-5 top-5 text-subtle transition-transform group-hover:translate-x-1 group-hover:text-accent-text"><ArrowRightIcon size={20} /></span>
            </Link>
          </div>
        </Section>

        <Section tone="surface" eyebrow="FAQ" title="Short answers to the common ones.">
          <Faq items={supportFaqs} className="max-w-3xl" />
        </Section>

        <Section id="grievance" eyebrow="Grievance officer" title="If something was not resolved, this is who is accountable.">
          <div className="relative max-w-3xl rounded-sheet border-2 border-ink/10 p-2" data-reveal="scale">
            <div className="rounded-[20px] border border-hairline bg-white p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-input bg-violet-tint text-violet"><ShieldIcon size={22} /></div>
                <span className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-[12px] font-bold uppercase tracking-wider text-muted"><LogoMark size={16} /> {g.name ? "Named officer" : "Grievance contact"}</span>
              </div>
              <p className="mt-5 text-[15.5px] leading-relaxed text-muted">
                Named under the Consumer Protection (E-Commerce) Rules, 2020, the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.
              </p>
              <dl className="mt-6 grid gap-x-8 gap-y-3 text-[15.5px] sm:grid-cols-[160px_1fr]">
                {g.name && (
                  <>
                    <dt className="font-semibold">Name</dt>
                    <dd className="text-muted">{g.name}</dd>
                  </>
                )}
                <dt className="font-semibold">Designation</dt>
                <dd className="text-muted">{g.designation}</dd>
                <dt className="font-semibold">Email</dt>
                <dd className="text-muted"><Email address={g.email} className="font-medium text-ink underline decoration-accent/50 underline-offset-4" /></dd>
                {g.address && (
                  <>
                    <dt className="font-semibold">Postal address</dt>
                    <dd className="text-muted">{g.address}</dd>
                  </>
                )}
              </dl>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-card bg-surface p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-subtle">Acknowledged within</p>
                  <p className="mt-1 text-[22px] font-bold tracking-tight">{g.acknowledgeWithin}</p>
                </div>
                <div className="rounded-card bg-surface p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-subtle">Resolved within</p>
                  <p className="mt-1 text-[22px] font-bold tracking-tight">{g.resolveWithin}</p>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: supportFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
