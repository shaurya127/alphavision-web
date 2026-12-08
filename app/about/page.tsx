import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { LiveChip } from "@/components/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Section, PageHero } from "@/components/Section";
import { P } from "@/components/Placeholder";
import { company } from "@/content/company";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About AlphaVision",
  description: "Who is building AlphaVision, why live shopping in India needs proof on camera, and where the company stands today.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <Header chip={<Suspense><LiveChip /></Suspense>} />
      <main className="flex-1">
        <PageHero eyebrow="About" title={<>Live shopping only works if the buyer can trust <em>what they cannot touch.</em></>} lead="AlphaVision is being built in India for the categories where seeing a thing live actually matters: cards, jewellery and collectibles. Every design decision on the platform comes back to one question. Can the buyer trust it?" />

        <section className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-sheet shadow-float" data-reveal="scale">
            <Image src="/images/studio-wide.jpg" alt="A small live-shopping studio at night, host preparing lots at the desk" fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
          </div>
          <div className="prose-legal">
            <h2 className="!mt-0">Why it exists</h2>
            <p>Live selling already happens in India, in WhatsApp groups and Instagram lives, with payments on trust and no record when something arrives wrong. The seller is exposed to a false claim. The buyer is exposed to a bad parcel. Nobody has the footage.</p>
            <p>AlphaVision puts the footage in the product. Lots are shown on camera before bidding opens. Orders are packed on camera before they ship. A return is judged against that video, so both sides are looking at the same thing.</p>
            <h2>Where it stands</h2>
            <p>The product is designed across every surface, for buyers, sellers and hosts, and is being built now. The first shows will open with trading cards and jewellery. This website is the public front of it: the place a show link lands, the place the app stores point to, and the place the policies live.</p>
          </div>
        </section>

        <Section tone="surface" eyebrow="The company" title="Who operates it.">
          <div className="card max-w-2xl p-6 sm:p-8">
            <dl className="grid gap-x-8 gap-y-3 text-[15.5px] sm:grid-cols-[180px_1fr]">
              <dt className="font-semibold">Legal entity</dt>
              <dd className="text-muted"><P v={company.legalName} /></dd>
              <dt className="font-semibold">Registered address</dt>
              <dd className="text-muted"><P v={company.registeredAddress} /></dd>
              <dt className="font-semibold">GSTIN</dt>
              <dd className="text-muted"><P v={company.gstin} /></dd>
              <dt className="font-semibold">CIN</dt>
              <dd className="text-muted"><P v={company.cin} /></dd>
            </dl>
            {company.team.length > 0 && (
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {company.team.map((t) => (
                  <li key={t.name}>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-[14px] text-muted">{t.role}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
