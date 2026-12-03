# SONU — multidisciplinary creative portfolio

A responsive, art-directed portfolio for Abdullah (SONU), built with Next.js App Router, React, and TypeScript. The experience includes a keyboard-accessible mega menu, an editorial project index and feature carousel, six interactive capabilities, an experiments playground, original SONU Lab and Behind the Frame sections, and twelve published journal articles. Project content lives in `lib/projects.ts`; the case studies are presented as self-initiated design concepts, not client commissions or documented commercial results.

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
- Add an authentic portrait at `public/images/sonu-profile.webp` when Abdullah wants a personal photo in the identity collage; the current artwork is an abstract brand card rather than a fabricated portrait.
- Add real profile URLs in `lib/site.ts` and a verified email through `NEXT_PUBLIC_CONTACT_EMAIL`.
- The canonical production origin defaults to `https://sonu-designer.vercel.app` (the supplied domain). Set `NEXT_PUBLIC_SITE_URL` to override it. The sitemap, robots file, canonical URLs, and structured data use this normalized origin.
- Google Tag Manager is loaded through Next.js `Script` using `NEXT_PUBLIC_GTM_ID` (defaults to `GTM-T5V3BVW6`; set it to an empty value to disable the container). A no-script iframe fallback is included.
- Google Search Console verification uses the provided token in the root metadata.
- Vercel Web Analytics and Speed Insights are mounted in the root layout; enable the corresponding products for the deployed Vercel project.
- Twelve original, 1,200+ word design guides are published from `lib/journal.ts`, `lib/journal-additions.ts`, and `lib/journal-growth-articles.ts`; each includes search metadata, structured takeaways, a responsive table, and contextual internal and external links. Two newer guides also include original responsive SVG process diagrams. Article word counts and reading times are derived from the content. These are general design guides, not fabricated personal project histories.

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
- `/work/[slug]` — self-initiated design concepts generated from `lib/projects.ts` and explicitly distinguished from client work
- `/journal` and `/journal/[slug]` — twelve authored 1,200+ word design guides and their article pages
- `/api/contact` — validated contact form endpoint
- `/sitemap.xml` and `/robots.txt` — generated from the confirmed HTTPS production origin, project pages, and published articles
- `/manifest.webmanifest` — compact app name, theme color, and brand icon metadata

## Quality checks

```bash
npm run typecheck
npm run build
```
