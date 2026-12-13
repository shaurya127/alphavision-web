import Link from "next/link";
import { company } from "@/content/company";
import { operatorRows } from "@/components/legal/Company";
import { Email } from "@/components/ui/Email";
import { liveCategories } from "@/content/categories";
import { LogoMark } from "@/components/layout/Logo";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { CameraIcon, ClockIcon, ShieldIcon } from "@/components/ui/icons";

const watch = [
  { href: "/how-it-works", label: "How it works" },
  ...liveCategories.map((c) => ({ href: `/categories/${c.slug}`, label: c.name })),
  { href: company.appUrl, label: "Open in the browser", external: true },
];

const work = [
  { href: "/sell", label: "Sell on ZipGrab" },
  { href: "/host", label: "Host a show" },
  { href: "/about", label: "About" },
  { href: "/press", label: "Press kit" },
  { href: "/support", label: "Support" },
];

const legal = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
  { href: "/returns", label: "Returns and refunds" },
  { href: "/shipping", label: "Shipping and delivery" },
  { href: "/fees", label: "Pricing, fees and taxes" },
  { href: "/delete-account", label: "Delete your account" },
  { href: "/support#grievance", label: "Grievance officer" },
];

const operator = operatorRows({ entity: "Entity", address: "Registered at" });

function Col({ title, links }: { title: string; links: { href: string; label: string; external?: boolean }[] }) {
  return (
    <div>
      <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/50">{title}</h2>
      <ul className="mt-4 space-y-0.5 text-[15px] sm:mt-5 sm:space-y-1">
        {links.map((l) =>
          l.external ? (
            <li key={l.href}>
              <a href={l.href} className="inline-block py-2 text-night-text transition-colors hover:text-white sm:py-1">{l.label}</a>
            </li>
          ) : (
            <li key={l.href}>
              <Link href={l.href} className="inline-block py-2 text-night-text transition-colors hover:text-white sm:py-1">{l.label}</Link>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}

export function Footer() {
  const g = company.grievanceOfficer;
  return (
    <footer className="grain relative overflow-hidden bg-night text-white">
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      <div className="container-page relative pt-16 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <LogoMark size={34} />
              <span className="text-[22px] font-bold tracking-tight">ZipGrab</span>
            </div>
            <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-night-text">
              Live shopping for India. Watch it opened, bid or buy it, and get it shipped insured to your door.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-[13px] font-medium">
              {[
                { icon: CameraIcon, t: "Shown on camera" },
                { icon: ClockIcon, t: "Soft close" },
                { icon: ShieldIcon, t: "48-hour returns" },
              ].map((c) => (
                <li key={c.t} className="inline-flex items-center gap-1.5 rounded-full bg-white/6 px-3 py-1.5 ring-1 ring-white/10 ring-inset">
                  <c.icon size={14} className="text-green-bright" /> {c.t}
                </li>
              ))}
            </ul>
            <StoreBadges className="mt-8" />
          </div>
          <Col title="Watch" links={watch} />
          <Col title="Work with us" links={work} />
          <div className="col-span-2 sm:col-span-1 lg:col-span-1"><Col title="Legal" links={legal} /></div>
        </div>

        <div className={`mt-14 grid gap-px overflow-hidden rounded-card bg-white/10 ring-1 ring-white/10 ${operator.length > 0 ? "md:grid-cols-2" : ""}`}>
          {operator.length > 0 && (
            <div className="bg-night-2/90 p-6 sm:p-7">
              <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/50">Operator</h2>
              <dl className="mt-4 grid grid-cols-[120px_1fr] gap-x-4 gap-y-2.5 text-[14px]">
                {operator.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="text-white/60">{k}</dt>
                    <dd className="text-white tnum">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <div className="bg-night-2/90 p-6 sm:p-7">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.14em] text-white/50">Grievance officer</h2>
            <dl className="mt-4 grid grid-cols-[120px_1fr] gap-x-4 gap-y-2.5 text-[14px]">
              {g.name && (
                <>
                  <dt className="text-white/60">Name</dt>
                  <dd className="text-white">{g.name}, {g.designation}</dd>
                </>
              )}
              <dt className="text-white/60">Email</dt>
              <dd className="text-white"><Email address={g.email} className="underline decoration-white/30 underline-offset-4 hover:decoration-white" /></dd>
              {g.address && (
                <>
                  <dt className="text-white/60">Address</dt>
                  <dd className="text-white">{g.address}</dd>
                </>
              )}
              <dt className="text-white/60">Response</dt>
              <dd className="text-night-text">Acknowledged within {g.acknowledgeWithin}, resolved within {g.resolveWithin}.</dd>
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 py-7 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {company.legalName ?? company.brand}. All rights reserved. Made in India.</p>
          <p>Shows, bids and payments happen in the ZipGrab app, not on this site.</p>
        </div>
      </div>
      <div className="pointer-events-none relative -mb-[3.5vw] select-none overflow-hidden text-center" aria-hidden="true">
        <span className="block whitespace-nowrap text-[18vw] font-bold leading-none tracking-tighter text-white/[0.04]">ZipGrab</span>
      </div>
    </footer>
  );
}
