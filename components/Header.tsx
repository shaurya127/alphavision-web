"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { MenuIcon, XIcon } from "./icons";

const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/sell", label: "Sell" },
  { href: "/host", label: "Host" },
  { href: "/support", label: "Support" },
];

export function Header({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const text = dark ? "text-night-text hover:text-white" : "text-muted hover:text-ink";

  return (
    <header className={`sticky top-0 z-40 ${dark ? "bg-night/80" : "bg-white/85"} backdrop-blur-md`}>
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Logo dark={dark} />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-[15px] font-medium transition-colors ${pathname === n.href ? (dark ? "text-white" : "text-ink") : text}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/#download" className="btn-primary hidden h-10 px-4 text-[14px] sm:inline-flex">
            Download the app
          </Link>
          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden ${dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-surface"}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <XIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>
      <div
        id="mobile-nav"
        hidden={!open}
        className={`md:hidden ${dark ? "bg-night text-white" : "bg-white text-ink"} border-t ${dark ? "border-white/10" : "border-hairline"}`}
      >
        <nav className="container-page flex flex-col py-3" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="py-3 text-[17px] font-medium" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/#download" className="btn-primary mt-2 mb-3 h-12" onClick={() => setOpen(false)}>
            Download the app
          </Link>
        </nav>
      </div>
    </header>
  );
}
