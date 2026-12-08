export type LegalVersionMeta = { version: string; updated: string; summary: string };
export type LegalDocMeta = { slug: string; title: string; description: string; versions: LegalVersionMeta[]; latest: LegalVersionMeta };

function doc(slug: string, title: string, description: string, versions: LegalVersionMeta[]): LegalDocMeta {
  return { slug, title, description, versions, latest: versions[versions.length - 1] };
}

export const legalDocs: LegalDocMeta[] = [
  doc("privacy", "Privacy policy", "What AlphaVision collects, why, who it is shared with, how long it is kept, and how to delete it.", [
    { version: "v1", updated: "2026-12-09", summary: "First published version." },
  ]),
  doc("terms", "Terms of use", "The terms for watching shows, bidding, buying and selling on AlphaVision.", [
    { version: "v1", updated: "2026-12-09", summary: "First published version." },
  ]),
  doc("returns", "Returns and refunds policy", "The 48-hour window, what is judged against the packing video, and how refunds are paid.", [
    { version: "v1", updated: "2026-12-09", summary: "First published version." },
  ]),
  doc("shipping", "Shipping and delivery policy", "How orders are packed, insured, shipped and tracked across India.", [
    { version: "v1", updated: "2026-12-09", summary: "First published version." },
  ]),
  doc("fees", "Pricing, fees and taxes", "What buyers pay, what sellers and hosts are charged, and how GST is handled.", [
    { version: "v1", updated: "2026-12-09", summary: "First published version." },
  ]),
];

export function legalMeta(slug: string) {
  return legalDocs.find((d) => d.slug === slug);
}
