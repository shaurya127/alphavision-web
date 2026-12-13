# zipgrab-web

Public website for ZipGrab, the live video shopping platform for India: marketing pages, category pages and the versioned legal documents. Shows, bids, payments and accounts live in the product at `app.zipgrab.in`, not here.

Built from the build brief dated 6 Dec 2026 (Mayur Lunawat, HTS Tech Solutions).

## Stack

- Next.js 16 App Router, TypeScript, Tailwind CSS v4, MDX for legal documents
- DM Sans self-hosted from `@fontsource-variable/dm-sans`. No font CDN, no third-party script, no analytics.
- Images are pre-rendered WebP at four widths (`npm run images`) and served by a custom loader, so no image service is needed.
- Every animation is CSS: load sequences, scroll-driven reveals (`animation-timeline: view()`), and looping demos. All of it respects `prefers-reduced-motion`.
- Deployed as a Cloudflare Worker through OpenNext.

## Commands

```bash
npm install
npm run dev       # http://localhost:3000
npm run lint
npm run images    # regenerate public/images/*-{640,960,1280,1920}.webp from the JPEGs
npm run preview   # OpenNext build + local Workers runtime
npm run deploy    # OpenNext build + deploy to Cloudflare (token in ~/.config/codebrix-cf/token)
```

## Layout

```
app/                 routes; one folder per page, route handlers under app/api
app/styles/          tokens.css (design tokens), utilities.css, base.css (resets + motion), components.css
components/
  layout/            Header, Footer, Section, StickyCta, LiveChip, Logo
  demos/             the animated product illustrations (show, soft close, packing, dispute, lot journey, run sheet, portal)
  ui/                small shared pieces: icons, Faq, Stepper, StoreBadges, CopyButton, Email, JsonLd, Marquee
  forms/             LeadForm (sell, host, delete-account)
  legal/             LegalPage shell for the MDX documents
content/             every word and number on the site, as typed objects; legal/ holds the MDX by document and version
lib/                 seo (page metadata), live (live-now status), forms (validation), image-loader
public/              images, store badges, press logos
scripts/             images.mjs (WebP variants), cf.sh (Cloudflare token wrapper)
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | home |
| `/how-it-works`, `/sell`, `/host`, `/support`, `/about`, `/press` | marketing |
| `/categories/[slug]` | one page per live category (`content/categories.ts`) |
| `/delete-account` | account deletion request, works without login |
| `/terms`, `/privacy`, `/returns`, `/shipping`, `/fees` | latest version of each legal document |
| `/terms/v1` and so on | older versions, kept reachable, `noindex` |

## SEO

- Per-page title, description, canonical, Open Graph and Twitter tags come from `pageMeta` in `lib/seo.ts`.
- `app/opengraph-image.jpg` (1200×630) is the share image for every page. Replace it when the headline changes.
- `app/sitemap.ts`, `app/robots.ts` and `app/manifest.ts` are generated from `content/`.
- JSON-LD: Organization (layout), WebSite (home), FAQPage (how-it-works, support).
- `NEXT_PUBLIC_SITE_URL` in `.env.production` is the public origin used for canonicals, the sitemap and share images. It is the workers.dev URL until `zipgrab.in` is attached; change it then. Any `*.workers.dev` host also sends `X-Robots-Tag: noindex`, so the temporary URL is never indexed.

## Environment

See `.env.example`. Form submissions POST to `FORM_WEBHOOK_URL` when set; the live strip reads `LIVE_API_URL` when set and otherwise falls back to `content/schedule.ts`.

## Company details still to fill before launch

All in `content/company.ts`. A value left `null` is hidden from the site entirely; filling it in shows it in the footer, support, about and legal pages:

- legal entity name, GSTIN, CIN, registered address
- grievance officer name and postal address (email is hello@zipgrab.com)
- App Store and Play Store URLs (`stores`), which also switch the store badges on

