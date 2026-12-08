# alphavision-web

Public website for AlphaVision, the live video shopping platform for India. This is the marketing and legal site only; shows, bids, payments and accounts live in the product at `app.alphavision.in`.

Built from the build brief dated 6 Dec 2026 (Mayur Lunawat, HTS Tech Solutions).

## Stack

- Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4
- DM Sans self-hosted from `@fontsource-variable/dm-sans`; no font CDN, no third-party scripts, no analytics in v1
- Legal pages are MDX in `content/legal/<doc>/<version>.mdx`, versioned and dated
- Everything else is typed objects in `content/`
- Hosted on Vercel

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
npm run lint
```

## Routes

| Wave | Route | Status |
| --- | --- | --- |
| 1 | `/privacy`, `/delete-account`, `/support`, `/terms` | built, placeholders flagged |
| 2 | `/`, `/how-it-works`, `/sell`, `/host`, `/returns`, `/shipping`, `/fees` | built |
| 3 | `/categories/[slug]`, `/about`, `/press` | built |

Older legal versions stay reachable at `/terms/v1`, `/privacy/v1` and so on. They are `noindex`.

## Placeholders that must be filled before launch

All in one file: `content/company.ts`. Anything still wrapped in square brackets, for example `[ENTITY NAME]`, renders with a yellow flag so it cannot be mistaken for real.

- Entity name, registered address, GSTIN, CIN
- Grievance officer name, email, postal address
- Support and press email
- App Store and Play Store URLs (`company.stores`). Until set, the badges render disabled.
- City of jurisdiction in `content/legal/terms/v1.mdx`
- Refund timeline in `content/legal/returns/v1.mdx`

Final legal wording needs a lawyer before launch. The returns page must match the product's own Policies screen word for word.

## Forms

The sell, host and delete-account forms POST to `/api/forms`, which validates, assigns a reference like `AV-DEL-XXXXXXXX`, and forwards the JSON to `FORM_WEBHOOK_URL` (a Google Apps Script web app writing to a Sheet is enough). With no webhook configured, submissions are logged server-side and still return a reference. There is a honeypot field and a per-IP limit.

## Live-now strip

`lib/live.ts` fetches `LIVE_API_URL` with a 3 second timeout and caches for a minute. If the API is unset or fails it falls back to `content/schedule.ts`. If that has no future show the strip renders nothing. The sample show in the schedule only appears when `NEXT_PUBLIC_SHOW_SAMPLE_SCHEDULE=1`.

## Categories

`content/categories.ts`. Only entries with `live: true` get a tile on the home page and a page under `/categories/`. Wellness and clothing are off.

## Interactive pieces

- `components/ShowMock.tsx`: the hero demo. A simulated show with a lot timer, bot bidders, a soft close that adds 30 s when a bid lands in the last 15 s, and a rolling chat. Pure React state, no library, labelled as a demo for screen readers.
- `components/SoftCloseDemo.tsx`: the single-rule version on the how-it-works page.
- `components/PackingTimeline.tsx`: the packing-video illustration with chapters and a timecode.
- `components/mocks.tsx`: vendor portal and run-sheet illustrations on the sell and host pages, labelled as sample figures.
- Scroll reveals use one `RevealObserver` and `data-reveal` attributes, no animation library. Reduced motion turns them off.

## Images

`public/images/` are AI-generated show stills used as stand-ins until real show photography arrives from the prototype package. Replace them in place; the components reference them by filename. Store badges in `public/badges/` are the official Apple and Google assets.

## Quality gates checked

- Lighthouse mobile: performance 100, best practices 100, SEO 100 on home, sell, delete-account. Accessibility is 100 on home and 97 on pages with the brand button on white: white text on the exact `#F4371F` button face is 3.9:1. The brief asks for the button copied exactly, so this was left as is for Mayur to decide (either accept, or use `#DC2F19` for the button face).
- Unknown category and legal version URLs return a real 404.
- Security headers set in `next.config.ts`.
