import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LiveNow } from "@/components/LiveNow";
import { StoreBadges } from "@/components/StoreBadges";
import { Section } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { liveCategories } from "@/content/categories";
import { company } from "@/content/company";
import { site } from "@/content/site";
import { ArrowRightIcon, CameraIcon, ClockIcon, GavelIcon, MicIcon, PackageIcon, PlayIcon, ShieldIcon, StoreIcon, TruckIcon } from "@/components/icons";

const proofs = [
  {
    icon: CameraIcon,
    title: "Packed on camera",
    text: "Every order is filmed before it ships, and the video is on the order.",
  },
  {
    icon: ClockIcon,
    title: "Nobody wins by sniping",
    text: "A bid in the last 15 seconds adds 30 more. The lot closes when bidding stops.",
  },
  {
    icon: ShieldIcon,
    title: "48 hours to say something is wrong",
    text: "Judged against the packing video, not an argument.",
  },
];

const steps = [
  { icon: PlayIcon, title: "A host goes live", text: "From a studio, a shop or a desk with a ring light." },
  { icon: GavelIcon, title: "Lots come up one at a time", text: "Shown to the camera, corners and all." },
  { icon: TruckIcon, title: "You bid or buy outright", text: "Auction with a soft close, or a fixed price." },
  { icon: PackageIcon, title: "Packed on camera, shipped insured", text: "Tracked to your door, video on the order." },
];

export default function Home() {
  return (
    <>
      <Header dark />
      <main>
        <section className="relative overflow-hidden bg-night text-white">
          <div className="absolute inset-0">
            <Image
              src="/images/hero-show.jpg"
              alt="A host holds a graded trading card up to the camera during a live show"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[70%_center] opacity-[0.55] sm:opacity-[0.6]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0.35)_0%,rgba(18,19,22,0.55)_55%,rgba(18,19,22,0.98)_100%)] sm:bg-[linear-gradient(90deg,rgba(18,19,22,0.96)_0%,rgba(18,19,22,0.8)_40%,rgba(18,19,22,0.25)_75%,rgba(18,19,22,0.55)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,rgba(18,19,22,1))]" />
          </div>
          <div className="container-page relative flex min-h-[600px] flex-col justify-end pb-16 pt-16 sm:min-h-[660px] sm:justify-center sm:py-28">
            <div className="max-w-[640px] animate-rise">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white ring-1 ring-white/15 ring-inset backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
                Live auctions for India
              </span>
              <h1 className="mt-5 text-[44px] leading-[0.98] tracking-tighter sm:text-[72px]">
                Watch it opened.
                <br />
                Then buy it.
              </h1>
              <p className="mt-5 max-w-[480px] text-[18px] leading-relaxed text-night-text sm:text-[21px]">
                Live shopping, with the proof on camera.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="#download" className="btn-primary h-13 px-7 text-[16px]">
                  Download the app
                </Link>
                <a href={company.appUrl} className="btn-dark h-13 px-6 text-[16px]">
                  <PlayIcon size={18} /> See a show
                </a>
              </div>
            </div>
          </div>
        </section>

        <Suspense fallback={null}>
          <LiveNow />
        </Suspense>

        <Section
          eyebrow="Why it is different"
          title="Three things we promise on every single lot."
          lead="Live commerce only works if the buyer can trust what they cannot touch. So the proof is built into the show, not added afterwards."
        >
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
            {proofs.map((p) => (
              <div key={p.title} className="card p-6 sm:p-7">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-input bg-accent-tint text-accent-text">
                  <p.icon size={22} />
                </div>
                <h3 className="text-[20px] leading-snug">{p.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section tone="surface" eyebrow="How a show works" title="Four steps. Twenty seconds to understand it.">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-card border border-hairline bg-white p-6 shadow-card">
                <span className="absolute right-5 top-5 text-[13px] font-bold text-subtle">0{i + 1}</span>
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-input bg-surface text-ink">
                  <s.icon size={20} />
                </div>
                <h3 className="text-[18px] leading-snug">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-ink hover:text-accent-text">
            Auctions, packing and returns, in detail <ArrowRightIcon size={18} />
          </Link>
        </Section>

        <section className="relative overflow-hidden bg-night py-16 text-white sm:py-24">
          <div className="container-page">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="eyebrow mb-3">Packed on camera</p>
                <h2 className="text-[30px] leading-[1.08] sm:text-[40px]">The box is sealed in front of a lens. The video goes on your order.</h2>
                <p className="mt-4 max-w-md text-[17px] leading-relaxed text-night-text">
                  If a parcel ever arrives wrong, you and the seller look at the same footage. That is what makes a 48-hour return window fair to both sides.
                </p>
                <Link href="/returns" className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-white hover:text-accent-text">
                  Read the returns policy <ArrowRightIcon size={18} />
                </Link>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-sheet shadow-dark-card ring-1 ring-white/10">
                <Image src="/images/packing.jpg" alt="Hands sealing a small parcel with a graded card inside while a phone records" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-accent-text px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" /> Recording
                </span>
              </div>
            </div>
          </div>
        </section>

        {liveCategories.length > 0 && (
          <Section eyebrow="What we are opening with" title="Categories where seeing it live actually matters.">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {liveCategories.map((c) => (
                <Link key={c.slug} href={`/categories/${c.slug}`} className="group card relative overflow-hidden p-0 transition-shadow hover:shadow-float">
                  <div className="relative aspect-[16/10]">
                    <Image src={c.image} alt="" fill sizes="(min-width: 640px) 560px, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(18,19,22,0.85))]" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <h3 className="text-[24px]">{c.name}</h3>
                      <p className="mt-1 text-[15px] text-white/80">{c.blurb}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 p-5">
                    {c.examples.map((e) => (
                      <span key={e} className="rounded-chip bg-surface px-2.5 py-1 text-[13px] font-medium text-muted">{e}</span>
                    ))}
                    <span className="ml-auto inline-flex items-center gap-1 text-[14px] font-semibold text-accent-text">
                      See how it runs <ArrowRightIcon size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Section>
        )}

        <Section tone="surface" className="!py-12 sm:!py-16">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <Link href="/sell" className="group card flex items-start gap-5 p-6 transition-shadow hover:shadow-float">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-input bg-violet-tint text-violet">
                <StoreIcon size={22} />
              </div>
              <div>
                <h3 className="text-[19px]">Have stock to sell?</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">Consign it. You keep title until it sells, and every lot is packed on camera.</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-accent-text">For sellers <ArrowRightIcon size={16} /></span>
              </div>
            </Link>
            <Link href="/host" className="group card flex items-start gap-5 p-6 transition-shadow hover:shadow-float">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-input bg-violet-tint text-violet">
                <MicIcon size={22} />
              </div>
              <div>
                <h3 className="text-[19px]">Have an audience?</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">Host a show. The stock, the packing and the shipping are not your problem.</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-accent-text">For hosts <ArrowRightIcon size={16} /></span>
              </div>
            </Link>
          </div>
        </Section>

        <section id="download" className="scroll-mt-20 bg-white py-16 sm:py-24">
          <div className="container-page">
            <div className="relative overflow-hidden rounded-sheet bg-night px-6 py-12 text-white sm:px-12 sm:py-16">
              <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
              <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <p className="eyebrow mb-3">Get the app</p>
                  <h2 className="text-[30px] leading-[1.08] sm:text-[40px]">Reminders before a show, alerts when you are outbid.</h2>
                  <p className="mt-4 max-w-md text-[17px] leading-relaxed text-night-text">
                    Shows also run in any browser at{" "}
                    <a href={company.appUrl} className="font-medium text-white underline decoration-accent/60 underline-offset-4">
                      app.{company.domain}
                    </a>
                    . The app is the better way to never miss a lot.
                  </p>
                  <StoreBadges className="mt-7" />
                </div>
                <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-card ring-1 ring-white/10">
                  <Image src="/images/jewellery.jpg" alt="A host holds a gold bangle up to the camera over a velvet tray" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.name,
          url: site.url,
          description: site.description,
          inLanguage: "en-IN",
        }}
      />
    </>
  );
}
