import type { Metadata } from "next";
import { site } from "@/content/site";

const ogImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "AlphaVision — Watch it opened. Then buy it." };

export function pageMeta({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: "website", locale: site.locale, images: [ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}
