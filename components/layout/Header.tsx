"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/layout/Logo";
import { MenuIcon, XIcon } from "@/components/ui/icons";

const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/sell", label: "Sell" },
  { href: "/host", label: "Host" },
  { href: "/support", label: "Support" },
];

export function Header({ dark = false, overlay = false, chip }: { dark?: boolean; overlay?: boolean; chip?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const glass = dark
    ? "border-white/10 bg-night/90 text-white shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
    : "border-hairline bg-white/95 text-ink shadow-[0_18px_50px_rgba(18,19,22,0.10)]";
  const text = dark ? "text-white/75 hover:text-white hover:bg-white/8" : "text-muted hover:text-ink hover:bg-surface";
  const active = dark ? "bg-white/10 text-white" : "bg-surface text-ink";

  return (
    <header className={`${overlay ? "fixed" : "sticky"} inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4`}>
      {open && <div className="fixed inset-0 -z-10 bg-night/50 backdrop-blur-[2px] md:hidden" aria-hidden="true" onClick={() => setOpen(false)} />}
      <div
        className={`container-page relative rounded-[32px] border backdrop-blur-xl transition-[border-radius,box-shadow,height] duration-300 ${glass} ${open ? "rounded-[26px]" : ""}`}
      >
        <div className={`flex items-center justify-between gap-4 pl-5 pr-2.5 transition-[height] duration-300 ${scrolled && !open ? "h-14" : "h-16"}`}>
          <Logo dark={dark} />
          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors ${pathname === n.href ? active : text}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            {chip}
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
        <div id="mobile-nav" hidden={!open} className={`md:hidden border-t ${dark ? "border-white/10" : "border-hairline"}`}>
          <nav className="flex flex-col px-5 py-3" aria-label="Mobile">
            {nav.map((n, i) => (
              <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined} className={`animate-pop py-3.5 text-[20px] font-semibold ${pathname === n.href ? (dark ? "text-purple-bright" : "text-accent-text") : ""}`} style={{ animationDelay: `${i * 40}ms` }} onClick={() => setOpen(false)}>
                {n.label}
              </Link>
            ))}
            <Link href="/#download" className="btn-primary mt-3 mb-2 h-12" onClick={() => setOpen(false)}>
              Download the app
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
