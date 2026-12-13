import Image from "next/image";
import Link from "next/link";

/** The "z" app mark on its navy tile. Decorative: callers carry the label. */
export function LogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/brand/zipgrab-mark.png"
      alt=""
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

const wordmarks = {
  // white "zip", yellow "grab": for night surfaces
  dark: { src: "/brand/zipgrab-wordmark.webp", ratio: 431 / 120 },
  // navy "zip", gold "grab": for white and light surfaces
  light: { src: "/brand/zipgrab-wordmark-light.webp", ratio: 443 / 120 },
};

/** The zipgrab wordmark. `onDark` picks the version drawn for the surface behind it. */
export function Wordmark({ height = 32, onDark = true, className = "", priority = false }: { height?: number; onDark?: boolean; className?: string; priority?: boolean }) {
  const w = wordmarks[onDark ? "dark" : "light"];
  return (
    <Image
      src={w.src}
      alt="ZipGrab"
      width={Math.round(height * w.ratio)}
      height={height}
      priority={priority}
      className={`block h-auto ${className}`}
    />
  );
}

export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center ${className}`} aria-label="ZipGrab home">
      <Wordmark height={32} onDark={dark} priority className="w-[104px] sm:w-[115px]" />
    </Link>
  );
}
