# SONU — multidisciplinary creative portfolio

A responsive, art-directed portfolio for Abdullah (SONU), built with Next.js App Router, React, and TypeScript. The experience includes a keyboard-accessible mega menu, an editorial project index and feature carousel, six interactive capabilities, an experiments playground, original SONU Lab and Behind the Frame sections, and five journal articles. Project content is held in `lib/projects.ts`; the initial project pages and gallery art are explicitly marked as replaceable conceptual placeholders, not client work.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Replace portfolio content

- Edit project titles, categories, verified details, and slugs in `lib/projects.ts`.
- Replace conceptual artwork in `components/ProjectArtwork.tsx` with approved images or video.
- Add the approved hero showreel at `public/media/sonu-hero-showreel.mp4`. The site uses `public/images/sonu-hero-poster.webp` and `public/images/sonu-hero-mobile-poster.webp` as responsive poster/fallbacks.
- Custom SVG brand assets are in `public/images/sonu-logo.svg`, `sonu-logo-light.svg`, `sonu-monogram.svg`, and `favicon.svg`.
- Add a portrait at `public/images/sonu-profile.webp` and replace the labeled portrait placeholder in the identity collage.
- Add real profile URLs in `lib/site.ts` and a verified email through `NEXT_PUBLIC_CONTACT_EMAIL`.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin before launch. Sitemap, absolute canonical URLs, and structured URL fields are prepared from this value.
- Google Tag Manager is loaded through Next.js `Script` using `NEXT_PUBLIC_GTM_ID` (defaults to `GTM-T5V3BVW6`; set it to an empty value to disable the container). A no-script iframe fallback is included.
- Google Search Console verification uses the provided token in the root metadata.
- Vercel Web Analytics and Speed Insights are mounted in the root layout; enable the corresponding products for the deployed Vercel project.
- Five original, 1,200+ word design guides are published from `lib/journal.ts`; each includes contextual internal and external links, and article word counts and reading times are derived from the content. Review `/journal` plus the generated `/journal/[slug]` routes. These are general design essays, not fabricated personal project histories.

## Contact form delivery

The form validates in the browser and posts to `/api/contact`. It reports success only after an email provider confirms delivery. Copy `.env.example` to `.env.local` and configure these server-side values (or set them in your deployment environment):

```text
RESEND_API_KEY=...
CONTACT_TO_EMAIL=...
CONTACT_FROM_EMAIL=...
NEXT_PUBLIC_CONTACT_EMAIL=...
```

`CONTACT_FROM_EMAIL` must be a sender verified with Resend. Without these values the endpoint responds with a clear configuration error, and the UI does not claim the message was sent. The API uses a small honeypot field and server-side validation.

## Routes

- `/` — portfolio
- `/work/[slug]` — reusable, clearly labeled project-detail structures generated from `lib/projects.ts`
- `/journal` and `/journal/[slug]` — five authored 1,200+ word design guides and their article pages
- `/api/contact` — validated contact form endpoint
- `/sitemap.xml` and `/robots.txt` — prepared for `NEXT_PUBLIC_SITE_URL`

## Quality checks

```bash
npm run typecheck
npm run build
```
