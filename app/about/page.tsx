import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { LiveChip } from "@/components/layout/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Section, PageHero } from "@/components/layout/Section";
import { company } from "@/content/company";
import { operatorRows } from "@/components/legal/Company";
import { pageMeta } from "@/lib/seo";
import { Stepper } from "@/components/ui/Stepper";
import { CameraIcon, ClockIcon, ShieldIcon } from "@/components/ui/icons";

export const metadata: Metadata = pageMeta({
  title: "About ZipGrab",
  description: "Who is building ZipGrab, why live shopping in India needs proof on camera, and where the company stands today.",
  path: "/about",
});

const operator = operatorRows({ entity: "Legal entity", address: "Registered address" });

export default function About() {
  return (
    <>
      <Header chip={<Suspense><LiveChip /></Suspense>} />
      <main className="flex-1">
        <PageHero eyebrow="About" title={<>Live shopping only works if the buyer can trust <em>what they cannot touch.</em></>} lead="ZipGrab is being built in India for the categories where seeing a thing live actually matters: cards, jewellery and collectibles. Every design decision on the platform comes back to one question. Can the buyer trust it?" />

        <section className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-sheet shadow-float" data-reveal="scale">
            <Image src="/images/studio-wide.jpg" alt="A small live-shopping studio at night, host preparing lots at the desk" fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" data-ken />
          </div>
          <div className="prose-legal">
            <h2 className="!mt-0">Why it exists</h2>
            <p>Live selling already happens in India, in WhatsApp groups and Instagram lives, with payments on trust and no record when something arrives wrong. The seller is exposed to a false claim. The buyer is exposed to a bad parcel. Nobody has the footage.</p>
            <p>ZipGrab puts the footage in the product. Lots are shown on camera before bidding opens. Orders are packed after the show, and the packing is recorded and sent to the buyer before they ship. A return is judged against that video, so both sides are looking at the same thing.</p>
          </div>
        </section>

        <Section tone="night" eyebrow="Three promises" title={<>Every decision comes back to <em>one question.</em></>} lead="Can the buyer trust it? These are the three answers the product is built around.">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: CameraIcon, t: "Shown before it sells", s: "Corners, hallmarks, weight on a scale. On camera, before bidding opens." },
              { icon: ClockIcon, t: "Nobody wins by sniping", s: "A bid in the last 15 seconds adds 30. The lot closes when bidding stops." },
              { icon: ShieldIcon, t: "The box is the receipt", s: "Packing recorded and sent to you. A return is judged against that video, not an argument." },
            ].map((x, i) => (
              <div key={x.t} className="tilt rounded-card bg-white/6 p-6 ring-1 ring-white/10" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-input bg-white/10 text-accent ring-1 ring-white/10"><x.icon size={22} /></span>
                <h3 className="mt-5 text-[20px]">{x.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-night-text">{x.s}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Where it stands" title="Designed, being built, not yet open.">
          <Stepper current={1} steps={[{ t: "Designed", s: "Every surface, for buyers, sellers and hosts." }, { t: "Being built", s: "The platform, the app and this site, which is its public front." }, { t: "First shows", s: "Trading cards and jewellery open first. No date is promised here." }]} />
        </Section>

        {(operator.length > 0 || company.team.length > 0) && (
        <Section tone="surface" eyebrow="The company" title="Who operates it.">
          <div className="card max-w-2xl p-6 sm:p-8">
            {operator.length > 0 && (
              <dl className="grid gap-x-8 gap-y-3 text-[15.5px] sm:grid-cols-[180px_1fr]">
                {operator.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="font-semibold">{k}</dt>
                    <dd className="text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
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
        )}
      </main>
      <Footer />
    </>
  );
}
