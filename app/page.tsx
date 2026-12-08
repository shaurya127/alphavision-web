import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { LiveChip } from "@/components/LiveChip";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LiveNow } from "@/components/LiveNow";
import { StoreBadges } from "@/components/StoreBadges";
import { Section } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";
import { ShowMock } from "@/components/ShowMock";
import { Marquee } from "@/components/Marquee";
import { PackingTimeline } from "@/components/PackingTimeline";
import { StickyCta } from "@/components/StickyCta";
import { liveCategories, upcomingCategories } from "@/content/categories";
import { company } from "@/content/company";
import { site } from "@/content/site";
import { ArrowRightIcon, CameraIcon, ClockIcon, GavelIcon, PackageIcon, PlayIcon, ShieldIcon, TruckIcon } from "@/components/icons";

const steps = [
  { icon: PlayIcon, at: "0:00", title: "A host goes live", text: "From a studio, a shop or a desk with a ring light. Lots are on the table, chat is open." },
  { icon: GavelIcon, at: "0:05", title: "Lots come up one at a time", text: "Held up to the lens, corners and hallmarks shown, questions answered live." },
  { icon: ClockIcon, at: "0:12", title: "You bid or buy outright", text: "Auction with a soft close, or a fixed price. Pay from the order when you win." },
  { icon: PackageIcon, at: "0:20", title: "Packed on camera, shipped insured", text: "Filmed from table to tape. Tracked to your door, video on the order." },
];

const hotspots = [
  { x: "61%", y: "36%", t: "The lot, to the lens", s: "Corners, centering and the grade label, front and back, before bidding opens.", side: "left" },
  { x: "79%", y: "44%", t: "One phone, one take", s: "The same camera that runs the show films the packing afterwards.", side: "left" },
  { x: "22%", y: "30%", t: "Stock on the shelf", s: "Every lot in the run sheet is in the room, staged and numbered.", side: "right" },
  { x: "40%", y: "78%", t: "Chat answered live", s: "Ships to Kochi? Show the back? Asked and answered on air.", side: "right" },
];

const chapters = [
  { img: "/images/packing.jpg", tag: "Filmed", title: "From the table to the tape", text: "The packing video starts with the lot on the table and ends with the sealed box and its label. It is attached to your order before the courier picks it up." },
  { img: "/images/studio-wide.jpg", tag: "Insured", title: "Tracked and insured for the sale price", text: "Every parcel is insured in transit. The tracking link lands on WhatsApp and on the order." },
  { img: "/images/unboxing.jpg", tag: "Opened", title: "If it arrives wrong, you both watch the same video", text: "Raise it from the order within 48 hours. The seller sees the same footage you do. No argument about who said what." },
];

function Word({ children, i }: { children: React.ReactNode; i: number }) {
  return (
    <span className="inline-block" data-reveal style={{ "--i": i } as React.CSSProperties}>
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <Header dark overlay chip={<Suspense><LiveChip dark /></Suspense>} />
      <main>
        <section className="grain relative overflow-hidden bg-night text-white">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_50%_-10%,rgba(244,55,31,0.28),transparent_65%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(700px_400px_at_85%_70%,rgba(91,70,184,0.18),transparent_60%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0)_0%,rgba(18,19,22,0)_70%,rgba(18,19,22,1)_100%)]" />
          </div>
          <div className="container-page relative pt-28 pb-14 sm:pt-36 sm:pb-20">
            <div className="mx-auto max-w-[900px] text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3.5 py-1.5 text-[13px] font-semibold text-white ring-1 ring-white/12 ring-inset backdrop-blur" data-rise>
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
                Live auctions, built for India
              </span>
              <h1 className="display mt-6 text-[52px] sm:text-[88px] lg:text-[104px]">
                <Word i={1}>Watch</Word> <Word i={2}>it</Word> <Word i={3}><em>opened.</em></Word>
                <br />
                <Word i={4}>Then</Word> <Word i={5}>buy</Word> <Word i={6}>it.</Word>
              </h1>
              <p className="mx-auto mt-6 max-w-[560px] text-[19px] leading-relaxed text-night-text sm:text-[22px]" data-rise style={{ "--i": 6 } as React.CSSProperties}>
                Live shopping, with the proof on camera.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3" data-rise style={{ "--i": 7 } as React.CSSProperties}>
                <Link href="#download" className="btn-primary h-13 px-7 text-[16px]">
                  Download the app
                </Link>
                <a href={company.appUrl} className="btn-dark h-13 px-6 text-[16px]">
                  <PlayIcon size={18} /> See a show
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[14px] font-medium text-night-text" data-rise style={{ "--i": 8 } as React.CSSProperties}>
                {[
                  { icon: CameraIcon, t: "Packed on camera" },
                  { icon: ClockIcon, t: "Nobody wins by sniping" },
                  { icon: ShieldIcon, t: "48 h to say it's wrong" },
                ].map((f) => (
                  <li key={f.t} className="inline-flex items-center gap-2">
                    <f.icon size={16} className="text-accent" /> {f.t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto mt-14 max-w-[1040px] sm:mt-20" data-rise style={{ "--i": 9 } as React.CSSProperties}>
              <div className="absolute -inset-x-10 -inset-y-6 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
              <p className="relative mb-3 text-center text-[12px] font-bold uppercase tracking-[0.14em] text-white/55">Try a lot. A demo, not a real auction.</p>
              <div className="relative animate-float [animation-duration:9s]">
                <ShowMock />
              </div>
            </div>
          </div>
        </section>

        <Marquee />

        <Suspense fallback={null}>
          <LiveNow />
        </Suspense>

        <Section
          eyebrow="Why it is different"
          title={<>Three promises on <em>every</em> lot.</>}
          lead="Live commerce only works if the buyer can trust what they cannot touch. So the proof is built into the show, not added afterwards."
        >
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="card card-hover grid gap-6 p-6 sm:p-8 lg:col-span-2 lg:grid-cols-[1fr_1.15fr] lg:items-center" data-reveal>
              <div>
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-input bg-accent-tint text-accent-text"><CameraIcon size={22} /></div>
                <h3 className="text-[26px] leading-tight">Packed on camera</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">Every order is filmed before it ships, from the lot on the table to the label on the box. The video sits on the order, and both sides can watch it.</p>
                <Link href="/how-it-works" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-accent-text">How packing works <ArrowRightIcon size={18} /></Link>
              </div>
              <PackingTimeline />
            </div>
            <div className="card card-hover flex flex-col p-6 sm:p-8" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-input bg-violet-tint text-violet"><ClockIcon size={22} /></div>
              <h3 className="text-[26px] leading-tight">Nobody wins by sniping</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">A bid in the last 15 seconds adds 30 more. The lot closes only when bidding stops.</p>
              <div className="mt-auto pt-8">
                <div className="flex items-end gap-1.5">
                  <span className="text-[56px] font-bold leading-none tracking-tighter text-violet tnum">+30</span>
                  <span className="pb-2 text-[16px] font-semibold text-muted">seconds</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface">
                  <div className="h-full w-[32%] rounded-full bg-violet" />
                </div>
                <div className="mt-1.5 flex justify-between text-[11px] font-semibold uppercase tracking-wider text-subtle">
                  <span>0:14 left</span>
                  <span className="text-violet">bid placed → 0:44</span>
                </div>
              </div>
            </div>
            <div className="card card-hover grid gap-6 p-6 sm:p-8 lg:col-span-3 lg:grid-cols-[1fr_1fr] lg:items-center" data-reveal>
              <div>
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-input bg-success-tint text-success-text"><ShieldIcon size={22} /></div>
                <h3 className="text-[26px] leading-tight">48 hours to say something is wrong</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">Raise it from the order. It is judged against the packing video, not an argument. If it is upheld, return shipping is on us and the refund goes back to the way you paid.</p>
                <Link href="/returns" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-accent-text">Read the returns policy <ArrowRightIcon size={18} /></Link>
              </div>
              <ol className="relative space-y-0 border-l border-border pl-6 text-[14.5px]">
                {[
                  { t: "Delivered", s: "Tue, 6:40 pm", c: "bg-ink" },
                  { t: "Dispute raised from the order", s: "14 h later, with photos", c: "bg-ink" },
                  { t: "Compared with packing video", s: "02:14, lot on the table", c: "bg-ink" },
                  { t: "Upheld, return label issued", s: "Refund to original payment", c: "bg-success" },
                ].map((e, i) => (
                  <li key={e.t} className="relative pb-5 last:pb-0">
                    <span className={`absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-white ${e.c}`} />
                    <p className={`font-semibold ${i === 3 ? "text-success-text" : "text-ink"}`}>{e.t}</p>
                    <p className="text-[13px] text-muted">{e.s}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>

        <section className="grain relative overflow-hidden bg-night py-16 text-white sm:py-24">
          <div className="container-page">
            <div className="max-w-2xl" data-reveal>
              <p className="eyebrow mb-3">Inside a show</p>
              <h2 className="display text-[32px] sm:text-[44px]">What the camera is <em>pointed at.</em></h2>
              <p className="mt-4 text-[17px] leading-relaxed text-night-text">Hover or tap a marker. Everything a buyer needs to see is shown to the lens before bidding opens.</p>
            </div>
            <div className="relative mt-10 overflow-hidden rounded-sheet ring-1 ring-white/10 shadow-dark-card" data-reveal="scale">
              <div className="relative aspect-[4/3] sm:aspect-[16/9]">
                <Image src="/images/hero-show.jpg" alt="A host holds a graded card up to the phone camera in a small studio lined with collectibles" fill sizes="(min-width: 1280px) 1120px, 100vw" className="object-cover" data-ken />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0)_50%,rgba(18,19,22,0.85))]" aria-hidden="true" />
              </div>
              {hotspots.map((h, i) => (
                <div key={h.t} className="group absolute" style={{ left: h.x, top: h.y }}>
                  <button
                    type="button"
                    className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-float ring-2 ring-accent transition-transform hover:scale-110 focus-visible:scale-110"
                    aria-label={`${h.t}: ${h.s}`}
                    aria-describedby={`hotspot-${i}`}
                  >
                    <span className="absolute inset-0 rounded-full bg-accent/40 animate-pulse-dot" aria-hidden="true" />
                    <span className="relative text-[13px] font-bold tnum">{i + 1}</span>
                  </button>
                  <div
                    id={`hotspot-${i}`}
                    role="tooltip"
                    className={`pointer-events-none absolute z-10 w-[220px] rounded-card bg-night-2 p-3.5 text-left opacity-0 shadow-dark-card ring-1 ring-white/10 transition-[opacity,transform] duration-300 group-hover:opacity-100 group-focus-within:opacity-100 ${h.side === "left" ? "right-12 top-0" : "left-12 top-0"} ${h.side === "left" ? "translate-x-2 group-hover:translate-x-0 group-focus-within:translate-x-0" : "-translate-x-2 group-hover:translate-x-0 group-focus-within:translate-x-0"}`}
                  >
                    <p className="text-[14px] font-bold">{h.t}</p>
                    <p className="mt-1 text-[13px] leading-snug text-night-text">{h.s}</p>
                  </div>
                </div>
              ))}
              <ol className="absolute inset-x-0 bottom-0 hidden gap-6 p-6 sm:flex sm:p-7" aria-hidden="true">
                {hotspots.map((h, i) => (
                  <li key={h.t} className="flex items-center gap-2 text-[13.5px] font-medium text-white/85">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-[11px] font-bold ring-1 ring-white/20 tnum">{i + 1}</span>
                    {h.t}
                  </li>
                ))}
              </ol>
            </div>
            <ol className="mt-5 grid gap-3 sm:hidden">
              {hotspots.map((h, i) => (
                <li key={h.t} className="flex items-start gap-3 rounded-card bg-white/6 p-4 ring-1 ring-white/10">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-[12px] font-bold tnum">{i + 1}</span>
                  <span><span className="block text-[15px] font-semibold">{h.t}</span><span className="text-[13.5px] text-night-text">{h.s}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Section tone="surface" eyebrow="How a show works" title={<>Four steps. <em>Twenty seconds</em> to understand it.</>}>
          <ol className="card relative overflow-hidden p-0 lg:grid lg:grid-cols-4" data-reveal>
            <div className="absolute inset-x-0 top-0 h-1 bg-surface" aria-hidden="true">
              <span className="block h-full w-[70%] rounded-r-full bg-[linear-gradient(90deg,#f4371f,#ff8b7a)] lg:w-[78%]" />
            </div>
            {steps.map((s, i) => (
              <li key={s.title} className="relative border-t border-hairline p-6 first:border-t-0 sm:p-7 lg:border-t-0 lg:border-l lg:first:border-l-0">
                <div className="flex items-center justify-between text-[12px] font-bold uppercase tracking-wider text-subtle">
                  <span>Step {i + 1}</span>
                  <span className="tnum normal-case tracking-normal">{s.at}</span>
                </div>
                <div className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-input bg-night text-white"><s.icon size={18} /></div>
                <h3 className="mt-4 text-[19px] leading-snug">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-ink hover:text-accent-text" data-reveal>
            Auctions, packing and returns, in detail <ArrowRightIcon size={18} />
          </Link>
        </Section>

        <section className="grain relative bg-night py-16 text-white sm:py-24">
          <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
              <p className="eyebrow mb-3">Packed on camera</p>
              <h2 className="display text-[32px] sm:text-[48px]">The box is the <em>receipt.</em></h2>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-night-text">Three moments between the hammer and your door, each one on video.</p>
              <ul className="mt-8 space-y-4">
                {[
                  { icon: CameraIcon, t: "Filmed from table to tape" },
                  { icon: TruckIcon, t: "Insured and tracked, link on WhatsApp" },
                  { icon: ShieldIcon, t: "48-hour window, judged on the footage" },
                ].map((x) => (
                  <li key={x.t} className="flex items-center gap-3 text-[15.5px] font-medium">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-input bg-white/8 text-accent ring-1 ring-white/10"><x.icon size={18} /></span>
                    {x.t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-5">
              {chapters.map((c, i) => (
                <figure key={c.tag} className="group relative overflow-hidden rounded-sheet bg-night-2 ring-1 ring-white/10 shadow-dark-card" data-reveal="scale" style={{ "--i": i } as React.CSSProperties}>
                  <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                    <Image src={c.img} alt={c.title} fill sizes="(min-width: 1024px) 620px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0)_20%,rgba(18,19,22,0.35)_60%,rgba(18,19,22,0.98))] max-sm:bg-[linear-gradient(180deg,rgba(18,19,22,0),rgba(18,19,22,0.6))]" />
                  </div>
                  <figcaption className="relative -mt-10 p-5 sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:p-7">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white ring-1 ring-white/15 backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {c.tag}
                    </span>
                    <h3 className="mt-3 text-[22px] leading-tight sm:text-[26px]">{c.title}</h3>
                    <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-night-text">{c.text}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {liveCategories.length > 0 && (
          <Section eyebrow="What sells here" title={<>{liveCategories.length === 1 ? "One category" : `${liveCategories.length === 2 ? "Two" : liveCategories.length} categories`} <em>live.</em>{upcomingCategories.length > 0 && <> {upcomingCategories.length === 1 ? "One" : upcomingCategories.length === 2 ? "Two" : upcomingCategories.length} next.</>}</>}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-[260px_260px]">
              {liveCategories.map((c, i) => (
                <Link
                  key={c.slug}
                  href={`/categories/${c.slug}`}
                  className={`group relative block overflow-hidden rounded-sheet bg-night text-white shadow-card card-hover ${i === 0 ? "aspect-[4/3] sm:aspect-auto sm:row-span-2 sm:min-h-[420px]" : "aspect-[4/3] sm:aspect-auto sm:min-h-[220px]"}`}
                  data-reveal="scale"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <Image src={c.image} alt="" fill sizes={i === 0 ? "(min-width: 1024px) 620px, 100vw" : "(min-width: 1024px) 480px, 100vw"} className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0)_35%,rgba(18,19,22,0.95))]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <span className="live-pill">Live</span>
                    <h3 className={`mt-3 leading-none ${i === 0 ? "text-[30px] sm:text-[36px]" : "text-[26px]"}`}>{c.name}</h3>
                    <p className="mt-2 max-w-md text-[14.5px] text-white/80">{c.examples.map((e, j) => (j === 0 ? e : e.toLowerCase())).join(", ")}.</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-white transition-transform group-hover:translate-x-0.5">
                      See how it runs <ArrowRightIcon size={16} />
                    </span>
                  </div>
                </Link>
              ))}
              {upcomingCategories.length > 0 && (
                <div className="relative overflow-hidden rounded-sheet bg-night text-white aspect-[4/3] sm:aspect-auto sm:min-h-[220px]" data-reveal="scale" style={{ "--i": liveCategories.length } as React.CSSProperties}>
                  <Image src={upcomingCategories[0].image} alt="" fill sizes="(min-width: 1024px) 480px, 100vw" className="object-cover opacity-35 grayscale-[60%]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0)_30%,rgba(18,19,22,0.95))]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                    <span className="inline-flex rounded-full bg-white/14 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Soon</span>
                    <h3 className="mt-3 text-[26px] leading-none">{upcomingCategories.map((c) => c.name).join(" · ")}</h3>
                    <p className="mt-2 text-[14.5px] text-white/75">Opening after {liveCategories.map((c) => c.name.toLowerCase()).join(" and ")} settle in.</p>
                  </div>
                </div>
              )}
            </div>
          </Section>
        )}

        <Section tone="surface" className="!py-12 sm:!py-16">
          <div className="grid overflow-hidden rounded-sheet shadow-card sm:grid-cols-2" data-reveal="scale">
            {[
              { href: "/sell", img: "/images/seller.jpg", kicker: "For sellers", title: "Have stock to sell?", text: "Consign it. You keep title until it sells, and every lot is packed on camera.", chips: ["Weekly settlement", "Insured in our custody", "Vendor portal"], cta: "For sellers" },
              { href: "/host", img: "/images/host.jpg", kicker: "For hosts", title: "Have an audience?", text: "Host a show. The stock, the packing and the shipping are not your problem.", chips: ["Run sheet ready", "Stock supplied", "Paid per show"], cta: "For hosts" },
            ].map((b) => (
              <Link key={b.href} href={b.href} className="group relative block min-h-[380px] overflow-hidden bg-night text-white sm:min-h-[440px]">
                <Image src={b.img} alt="" fill sizes="(min-width: 640px) 560px, 100vw" className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,19,22,0.1),rgba(18,19,22,0.9)_70%)] sm:bg-[linear-gradient(90deg,rgba(18,19,22,0.92),rgba(18,19,22,0.25))]" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-[#ff8b7a]">{b.kicker}</p>
                  <h3 className="mt-2.5 text-[28px] leading-tight sm:text-[32px]">{b.title}</h3>
                  <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-white/80">{b.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {b.chips.map((c) => (
                      <li key={c} className="rounded-full bg-white/12 px-2.5 py-1 text-[12.5px] font-medium ring-1 ring-white/10">{c}</li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-semibold text-ink transition-transform group-hover:translate-x-0.5">
                    {b.cta} <ArrowRightIcon size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Section>

        <section id="download" className="scroll-mt-20 bg-white py-16 sm:py-24">
          <div className="container-page">
            <div className="grain relative overflow-hidden rounded-sheet bg-night px-6 py-12 text-white sm:px-12 sm:py-16" data-reveal="scale">
              <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-violet/25 blur-3xl" aria-hidden="true" />
              <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
                <div>
                  <p className="eyebrow mb-3">Get the app</p>
                  <h2 className="display text-[32px] sm:text-[48px]">Reminders before a show. <em>Alerts</em> when you are outbid.</h2>
                  <p className="mt-5 max-w-md text-[17px] leading-relaxed text-night-text">
                    Shows also run in any browser at{" "}
                    <a href={company.appUrl} className="font-medium text-white underline decoration-accent/60 underline-offset-4">app.{company.domain}</a>. The app is the better way to never miss a lot.
                  </p>
                  <StoreBadges className="mt-8" />
                </div>
                <div className="relative mx-auto w-[260px] sm:w-[290px]" aria-hidden="true">
                  <div className="absolute -inset-8 rounded-full bg-accent/20 blur-3xl" />
                  <div className="relative aspect-[9/19] overflow-hidden rounded-[44px] bg-night-3 p-2 ring-1 ring-white/15 shadow-dark-card">
                    <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-night">
                      <Image src="/images/jewellery.jpg" alt="" fill sizes="290px" className="object-cover" />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.25),rgba(0,0,0,0)_30%,rgba(0,0,0,0.85))]" />
                      <div className="absolute left-3 top-4 flex items-center gap-2"><span className="live-pill">Live</span><span className="rounded-full bg-black/50 px-2 py-1 text-[10px] font-semibold text-white/90 backdrop-blur">2,318 watching</span></div>
                      <div className="absolute inset-x-3 bottom-3 rounded-card bg-white p-3 text-ink">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-subtle">Lot 4 · 22k gold bangle</p>
                        <div className="mt-1 flex items-end justify-between">
                          <p className="text-[22px] font-bold leading-none tracking-tight tnum">₹48,500</p>
                          <p className="text-[12px] font-bold text-accent-text tnum">0:12</p>
                        </div>
                        <div className="btn-primary mt-2.5 h-9 w-full text-[13px]">Bid ₹49,500</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyCta />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, description: site.description, inLanguage: "en-IN" }} />
    </>
  );
}
