import Link from "next/link";
import { company, isPlaceholder } from "@/content/company";
import { LogoMark } from "./Logo";

const legal = [
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of use" },
  { href: "/returns", label: "Returns and refunds" },
  { href: "/shipping", label: "Shipping and delivery" },
  { href: "/fees", label: "Pricing, fees and taxes" },
  { href: "/delete-account", label: "Delete your account" },
  { href: "/support", label: "Support and grievances" },
];

const product = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/sell", label: "Sell on AlphaVision" },
  { href: "/host", label: "Host a show" },
  { href: "/about", label: "About" },
  { href: "/press", label: "Press kit" },
];

function Value({ value }: { value: string }) {
  if (isPlaceholder(value)) return <span className="placeholder-flag">{value}</span>;
  return <span>{value}</span>;
}

export function Footer() {
  const g = company.grievanceOfficer;
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark size={30} />
              <span className="text-[19px] font-bold tracking-tight">AlphaVision</span>
            </div>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
              Live shopping for India. Watch it opened, bid or buy it, and get it packed on camera before it ships.
            </p>
            <dl className="mt-6 grid gap-y-2 text-[14px] text-muted">
              <div className="grid grid-cols-[110px_1fr] gap-x-3">
                <dt className="font-medium text-ink">Operated by</dt>
                <dd><Value value={company.legalName} /></dd>
              </div>
              <div className="grid grid-cols-[110px_1fr] gap-x-3">
                <dt className="font-medium text-ink">Registered at</dt>
                <dd><Value value={company.registeredAddress} /></dd>
              </div>
              <div className="grid grid-cols-[110px_1fr] gap-x-3">
                <dt className="font-medium text-ink">GSTIN</dt>
                <dd><Value value={company.gstin} /></dd>
              </div>
              <div className="grid grid-cols-[110px_1fr] gap-x-3">
                <dt className="font-medium text-ink">CIN</dt>
                <dd><Value value={company.cin} /></dd>
              </div>
              <div className="grid grid-cols-[110px_1fr] gap-x-3">
                <dt className="font-medium text-ink">Grievance officer</dt>
                <dd>
                  <Value value={g.name} />, {g.designation} · <Value value={g.email} />
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="text-[13px] font-bold uppercase tracking-[0.12em] text-subtle">Product</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {product.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted transition-colors hover:text-ink">{l.label}</Link>
                </li>
              ))}
              <li>
                <a href={company.appUrl} className="text-muted transition-colors hover:text-ink">Open in the browser</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-[13px] font-bold uppercase tracking-[0.12em] text-subtle">Legal</h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted transition-colors hover:text-ink">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[13px] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 <Value value={company.legalName} />. All rights reserved.</p>
          <p>Made in India. Shows, bids and payments happen in the AlphaVision app, not on this site.</p>
        </div>
      </div>
    </footer>
  );
}
