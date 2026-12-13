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

/**
 * The zipgrab wordmark. Drawn for dark backgrounds (white "zip", yellow "grab"),
 * so only place it on night surfaces.
 */
export function Wordmark({ height = 32, className = "", priority = false }: { height?: number; className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/zipgrab-wordmark.webp"
      alt="ZipGrab"
      width={Math.round(height * (431 / 120))}
      height={height}
      priority={priority}
      className={`block h-auto ${className}`}
    />
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center ${className}`} aria-label="ZipGrab home">
      <Wordmark height={32} priority className="w-[104px] sm:w-[115px]" />
    </Link>
  );
}
