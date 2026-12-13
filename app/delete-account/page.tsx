import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { LiveChip } from "@/components/layout/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { LeadForm } from "@/components/forms/LeadForm";
import { Stepper } from "@/components/ui/Stepper";
import { Email } from "@/components/ui/Email";
import { company } from "@/content/company";
import { pageMeta } from "@/lib/seo";
import { CheckIcon, ClockIcon } from "@/components/ui/icons";

export const metadata: Metadata = pageMeta({
  title: "Delete your ZipGrab account and data",
  description: "Request deletion of your ZipGrab account and personal data without the app installed and without signing in. What is deleted, what the law requires us to keep, and how long it takes.",
  path: "/delete-account",
});

const deleted = ["Your profile: name, phone number, email and delivery addresses", "Saved payment methods and the device identifiers used for notifications", "Your watch history, saved lots, follows and reminders", "Your chat messages, which are detached from your name in show recordings", "Your sign-in, so the account can no longer be used"];
const kept = ["Tax invoices, payment and payout records, for as long as Indian company and tax law require", "Orders with an open return, dispute or unpaid balance, until they are closed", "Packing videos and show recordings, which are records of a sale rather than of your account", "Records needed to prevent fraud or to answer a lawful request from an authority"];

export default function DeleteAccount() {
  return (
    <>
      <Header chip={<Suspense><LiveChip /></Suspense>} />
      <main className="flex-1">
        <section className="border-b border-hairline bg-white pt-14 pb-12 sm:pt-20 sm:pb-16">
          <div className="container-page max-w-3xl">
            <p className="eyebrow mb-3">Account deletion</p>
            <h1 className="display text-[40px] sm:text-[56px]" data-reveal>Delete your ZipGrab <em>account and data.</em></h1>
            <p className="mt-5 text-[18px] leading-relaxed text-muted">
              This page works even if you have uninstalled the app. You do not need to sign in. Give us the phone number or email the account was registered with and we will confirm the request with you on that channel before anything is deleted.
            </p>
            <p className="mt-3 text-[15px] text-subtle">You can also do this from inside the app: Account, then Delete my account.</p>
          </div>
        </section>

        <section className="container-page py-10 sm:py-12">
          <Stepper current={0} steps={[{ t: "You request it here", s: "Phone number or email the account uses. No sign-in." }, { t: "You confirm on that channel", s: "Nothing is deleted until you say yes to the confirmation." }, { t: "Deleted within 30 days", s: "A final message when it is done. Open orders are closed first." }]} />
        </section>

        <section className="container-page grid gap-10 pb-12 sm:pb-16 lg:grid-cols-[1fr_1fr]">
          <div data-reveal>
            <LeadForm
              kind="delete-account"
              submitLabel="Request deletion"
              fields={[
                { name: "contact", label: "Registered phone number or email", required: true, wide: true, placeholder: "+91 98xxx xxxxx or you@example.com", autoComplete: "tel", hint: "We send a confirmation to this number or address. Nothing is deleted until you confirm." },
                { name: "reason", label: "Reason", type: "textarea", placeholder: "Optional, but it helps us fix what went wrong." },
              ]}
              successTitle="Request received."
              successBody="Your reference number is {ref}. Keep it. We will send a confirmation to the phone number or email you gave, and deletion starts once you confirm. If there is an open order or dispute on the account we will tell you what has to close first."
            />
            <p className="mt-4 text-[13.5px] leading-relaxed text-subtle">
              {company.legalName && <>Operated by {company.legalName}. </>}Deletion requests are handled by the grievance officer{company.grievanceOfficer.name ? `, ${company.grievanceOfficer.name},` : ""} reachable at <Email address={company.grievanceOfficer.email} className="font-medium text-ink underline decoration-accent/50 underline-offset-4" />.
            </p>
          </div>
          <div className="space-y-5">
            <div className="card p-6" data-reveal="right">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-success-tint text-success-text"><CheckIcon size={20} /></div>
              <h2 className="text-[19px]">What is deleted</h2>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                {deleted.map((d, i) => <li key={d} className="flex gap-2.5"><span className="check-draw mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-tint text-success-text" style={{ "--i": i } as React.CSSProperties}><CheckIcon size={12} strokeWidth={2.5} /></span>{d}</li>)}
              </ul>
            </div>
            <div className="card p-6" data-reveal="right" style={{ "--i": 1 } as React.CSSProperties}>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-input bg-warning-tint text-warning"><ClockIcon size={20} /></div>
              <h2 className="text-[19px]">What has to be kept, and why</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">We will not promise that everything disappears, because it would not be true. Indian company and tax law require some records to be retained, and an open dispute stays open.</p>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                {kept.map((d) => <li key={d} className="flex gap-2.5"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-warning" />{d}</li>)}
              </ul>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">Retained records are kept only for that purpose, are not used for anything else, and are deleted when the retention period ends.</p>
            </div>
            <div className="rounded-card bg-surface p-6 text-[15px] leading-relaxed text-muted">
              <h2 className="text-[17px] text-ink">How long it takes</h2>
              <p className="mt-2">Deletion completes within 30 days of your confirmation unless an open order or dispute holds it, in which case we tell you what is holding it. You get a final message when it is done. Freezing or deactivating is not offered as a substitute; this request deletes the account.</p>
              <p className="mt-2">The full detail is in the <Link href="/privacy" className="font-medium text-ink underline decoration-accent/50 underline-offset-4">privacy policy</Link>.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
