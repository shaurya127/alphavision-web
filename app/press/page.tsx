import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { LiveChip } from "@/components/layout/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Section, PageHero } from "@/components/layout/Section";
import { Email } from "@/components/ui/Email";
import { LogoMark, Wordmark } from "@/components/layout/Logo";
import { company } from "@/content/company";
import { pageMeta } from "@/lib/seo";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { CopyButton } from "@/components/ui/CopyButton";

export const metadata: Metadata = pageMeta({
  title: "Press kit",
  description: "ZipGrab logos, show stills and a boilerplate paragraph for press use.",
  path: "/press",
});

const boilerplate =
  "ZipGrab is a live video shopping platform for India. Hosts run live shows, buyers bid or buy while they watch, and every order is packed and shipped insured by the platform. Auctions close with a soft close so nobody wins by sniping, and buyers have 48 hours after delivery to raise a problem, checked against the show recording. The platform opens with trading cards and jewellery.";

const stills = [
  { src: "/images/hero-show.jpg", name: "Host with graded card", w: 1920, h: 1080 },
  { src: "/images/packing.jpg", name: "Packing", w: 1920, h: 1440 },
  { src: "/images/jewellery.jpg", name: "Jewellery show", w: 1920, h: 1440 },
  { src: "/images/studio-wide.jpg", name: "Studio", w: 1920, h: 1080 },
];

export default function Press() {
  return (
    <>
      <Header chip={<Suspense><LiveChip /></Suspense>} />
      <main className="flex-1">
        <PageHero eyebrow="Press" title={<>Logos, stills and <em>the one paragraph.</em></>} lead="Use the assets as they are. Do not recolour the logo or stretch it. Pick the light version for white and light backgrounds, the dark version for dark ones." />

        <Section eyebrow="Logo" title="The logo, the wordmark and the app mark.">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="tilt card flex flex-col items-center justify-center gap-6 p-10" data-reveal="scale">
              <Image src="/press/zipgrab-logo-light.png" alt="ZipGrab logo, light version, with the Live badge and the line Watch, Collect, Grab" width={504} height={220} className="h-auto w-full max-w-[340px]" />
              <a href="/press/zipgrab-logo-light.png" download className="btn-secondary h-10 text-[14px]">Full logo, on light <ArrowUpRightIcon size={16} /></a>
            </div>
            <div className="tilt card flex flex-col items-center justify-center gap-6 bg-night p-10 text-white" data-reveal="scale" style={{ "--i": 1 } as React.CSSProperties}>
              <Image src="/press/zipgrab-logo.png" alt="ZipGrab logo, dark version, with the Live badge and the line Watch, Collect, Grab" width={510} height={224} className="h-auto w-full max-w-[340px]" />
              <a href="/press/zipgrab-logo.png" download className="btn-dark h-10 text-[14px]">Full logo, on dark <ArrowUpRightIcon size={16} /></a>
            </div>
            <div className="tilt card flex flex-col items-center justify-center gap-6 p-10" data-reveal="scale" style={{ "--i": 2 } as React.CSSProperties}>
              <Wordmark height={56} onDark={false} className="w-[200px]" />
              <a href="/press/zipgrab-wordmark-light.png" download className="btn-secondary h-10 text-[14px]">Wordmark, on light <ArrowUpRightIcon size={16} /></a>
            </div>
            <div className="tilt card flex flex-col items-center justify-center gap-6 bg-night p-10 text-white" data-reveal="scale" style={{ "--i": 3 } as React.CSSProperties}>
              <Wordmark height={56} className="w-[200px]" />
              <a href="/press/zipgrab-wordmark.png" download className="btn-dark h-10 text-[14px]">Wordmark, on dark <ArrowUpRightIcon size={16} /></a>
            </div>
            <div className="tilt card flex flex-col items-center justify-center gap-6 bg-[radial-gradient(circle_at_center,#fff_0,#f5f6f7_70%)] p-10 sm:col-span-2" data-reveal="scale" style={{ "--i": 4 } as React.CSSProperties}>
              <span className="animate-float inline-block"><LogoMark size={72} className="rounded-[18px]" /></span>
              <a href="/press/zipgrab-app-icon.png" download className="btn-secondary h-10 text-[14px]">App mark, PNG <ArrowUpRightIcon size={16} /></a>
            </div>
          </div>
        </Section>

        <Section tone="surface" eyebrow="Boilerplate" title="About ZipGrab, in one paragraph.">
          <div className="card max-w-3xl p-6 sm:p-8">
            <p className="text-[17px] leading-relaxed text-ink">{boilerplate}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[14px] text-subtle">{company.legalName && <>Operated by {company.legalName}. </>}Press contact: <Email address={company.support.press} className="font-medium text-ink underline decoration-accent/50 underline-offset-4" />.</p>
              <CopyButton text={boilerplate} label="Copy paragraph" />
            </div>
          </div>
        </Section>

        <Section eyebrow="Stills" title="Show stills, for editorial use.">
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {stills.map((s, i) => (
              <li key={s.src} className="group card overflow-hidden" data-reveal="scale" style={{ "--i": i } as React.CSSProperties}>
                <div className="relative aspect-[16/10] overflow-hidden"><Image src={s.src} alt={s.name} fill sizes="(min-width: 640px) 560px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" /></div>
                <div className="flex items-center justify-between p-4">
                  <span className="text-[15px] font-medium">{s.name}</span>
                  <a href={s.src} download className="inline-flex items-center gap-1 text-[14px] font-semibold text-accent-text">Download <ArrowUpRightIcon size={16} /></a>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  );
}
