---
name: alpha-movies
description: Use for any work on the Alpha Movies Ltd website (alphamovies.ng). Holds the project map, build and deploy checks, hard fact and DNS rules, brand taste, and what must never be committed.
---

# Alpha Movies website

Static Astro site for Alpha Movies Ltd. Repo `wagmiiii/alphamovies`, Vercel project `alphamovies`, live at `https://www.alphamovies.ng`.

## Hard rules

- Use facts from the owner or the site only. Never invent a city, year, client, address, award or number.
- City is Kano, Nigeria. The team serves all Nigeria.
- Do not change the go54 name servers (`nsa.whogohost.com`, `nsb.whogohost.com`).
- Do not edit the `@` SPF TXT record without a clear ask from the owner.
- Do not change DNS, production data, or do a hard-to-undo action without a clear ask.
- Answers come first. Change code only when asked.
- The site has no analytics, and `/privacy` says so. Do not add a tracker without an ask and a privacy text update.
- Never commit: `skills-lock.json` edits from installs, `brag-output-*/`, `alphamovies-website-launch-cover.png/.jpg`, `.agents/skills/hyperframes*/` (unless the owner asks). Stage only the files of the change.
- Use the owner's personal skill (`owner-working-style`) for answer style and planning.

## Project map

- Pages (only 5): `src/pages/index.astro`, `work.astro`, `about.astro`, `book.astro`, `privacy.astro`.
- Work films show in a lightbox on `/work`. There are no per-film pages yet.
- `src/content/site.json` is the source of truth for brand, phone, emails, socials, prices, package items. Read it; do not copy prices into docs or replies.
- `src/content/credentials.json` holds clients, brands, team, equipment. The edit tool may fail on it; edit it with Python in the terminal.
- `src/content/work/*.json` holds the work items (16). `public/admin/config.yml` is the Decap CMS config.
- `src/layouts/BaseLayout.astro` holds head meta, canonical link, icon links, Organization and WebSite JSON-LD. It reads `site.email` and `site.phoneDisplay`.
- `src/components/Footer.astro` and the pages read `site.email` (main) and `site.bookingEmail` (Book page).
- `vercel.json` has CSP headers (`img-src 'self' data: blob: https:`, `connect-src 'self'`). New external scripts or frames need a CSP change.
- Icons: `public/favicon.ico`, `favicon-96x96.png`, `favicon-192x192.png`, `apple-touch-icon.png`, `favicon.svg`. PNG and ICO exist because Google does not use SVG for search results.
- SEO: `robots.txt`, sitemap via integration, Bing verification meta, IndexNow key file `public/e2583e3b9e33bde57dbd289bbd0e0b2c.txt`, script `scripts/indexnow.mjs`.
- Email: `hello@alphamovies.ng` is the main address. `bookings@alphamovies.ng` sits on the Book page. `info@` and `enquiry@` exist but are not shown on the site. All are set up in the owner's mail service.
- Media: `public/media/site/hero-loop.mp4` (~5.1 MB), `public/media/work/*.mp4` (~121 MB total), `public/images/team-ezekiel.jpg` (2 MB), `founder.png` (1.7 MB). They are heavy; do not add more weight without a reason.
- Untracked cover files in the repo root are final outputs. Do not commit or delete them.

## Build, deploy, check

1. `npm run build` — must pass (5 pages). Check the changed text in `dist/` with grep.
2. Local preview: `npm run preview -- --port 4321` as BACKGROUND. Kill it by PID, not `pkill -f`.
3. Commit style: short imperative subject; 1–2 sentence body that says why; end with:
   `🤖 Generated with Freebuff` then `Co-Authored-By: Freebuff <noreply@freebuff.com>`
4. Push to `main` only when the owner asked to go to prod. Vercel goes live in about 10 s. Wait about 25 s before the live check.
5. Live check: the sandbox resolver is stale, so always use
   `curl -s --resolve www.alphamovies.ng:443:216.198.79.1 https://www.alphamovies.ng/<path>`
   Confirm the change in the real HTML. A build or local pass is not a live pass. Say what you saw.
6. After a prod deploy, run `npm run indexnow`. Status 200 or 202 is good.

## Brand taste

- Look: near-black background, gold accents, cream text, film grain and mono labels. Motion: glitch text on headings, reveal on scroll, lightbox films. Keep it cinematic and restrained.
- Voice: short, confident, plain. "Stories in motion." No hype words, no fake awards, no AI filler.
- Covers and images: vertical when asked, natural and real, no AI look, no online icon or play badge drawn in.
- Design should not read as a template. Use the existing styles and tokens before adding new ones.
- Ask the owner before large redesigns. Small, clear improvements fit the existing style.

## Deferred followups (do not start until the owner picks)

One page per film (with VideoObject and a video sitemap), price guide page, service pages, testimonials and reviews, analytics (owner must pick a tool), removing "TBD" on About, "book a shoot like this" buttons on film pages, media weight cuts, YouTube tie-in, blog and case studies, domain email (done).

Owner-only items: Google Business Profile, directory profiles (TrustAm, Celevend, Takooka, Janatribe, Clutch), Search Console and Bing data, DNS edits at go54, launch video music.
