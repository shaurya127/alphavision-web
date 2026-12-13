"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { company } from "@/content/company";
import { PlayIcon } from "@/components/ui/icons";

export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // Hide once the download section or the footer is on screen, so the bar never covers them.
    const ends = [document.getElementById("download"), document.querySelector("footer")].filter((el): el is HTMLElement => el !== null);
    const onScroll = () => {
      const covered = ends.some((el) => el.getBoundingClientRect().top < window.innerHeight);
      setShow(window.scrollY > 640 && !covered);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 px-4 pb-[max(12px,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-[120%]"}`}
      aria-hidden={!show}
    >
      <div className="mx-auto flex max-w-md items-center gap-2 rounded-full bg-night/90 p-1.5 shadow-float ring-1 ring-white/10 backdrop-blur-md">
        <Link href="/#download" className="btn-primary h-11 flex-1 text-[15px]" tabIndex={show ? 0 : -1}>
          Download the app
        </Link>
        <a href={company.appUrl} className="btn-dark h-11 px-4 text-[15px]" tabIndex={show ? 0 : -1}>
          <PlayIcon size={16} /> Watch
        </a>
      </div>
    </div>
  );
}
