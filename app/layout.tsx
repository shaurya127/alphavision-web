import type { Metadata, Viewport } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/dm-sans/wght-italic.css";
import "./globals.css";
import { site } from "@/content/site";
import { company } from "@/content/company";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  openGraph: { siteName: site.name, locale: site.locale, type: "website", images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#16181D",
  width: "device-width",
  initialScale: 1,
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon-512.png`,
  description: site.description,
  areaServed: "IN",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${site.url}/support`,
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  ],
  sameAs: [] as string[],
  ...(company.legalName ? { legalName: company.legalName } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className="h-full">
      <body className="flex min-h-full flex-col">
        <JsonLd data={organization} />
        {children}
      </body>
    </html>
  );
}
