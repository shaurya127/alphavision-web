export default function loader({ src, width }: { src: string; width: number; quality?: number }) {
  const m = src.match(/^\/images\/([^/]+)\.jpg$/);
  if (!m) return src;
  const sizes = [640, 960, 1280, 1920];
  const w = sizes.find((s) => s >= width) ?? 1920;
  return `/images/${m[1]}-${w}.webp`;
}
