# Alpha Movies website

Booking and showcase site for Alpha Movies Ltd. Built with Astro. Deploys to Vercel.

## Confirmed details

- WhatsApp: +234 703 992 2663 (`2347039922663`)
- Base: Nigeria
- Prices: wedding from ₦250,000, corporate from ₦350,000, documentary by quote. Edit in `src/content/site.json` or the CMS.
- Privacy note page: `/privacy`
- Payments: Phase Two only (not built)
- Live site: https://alphamovies-one.vercel.app
- Repo: https://github.com/wagmiiii/alphamovies
- Note: `alphamovies.vercel.app` belongs to another Vercel project. When a custom domain is bought, update `site` in `astro.config.mjs`, `site_url` / `display_url` in `public/admin/config.yml`, and `email` in `src/content/site.json`.
- Admin panel: `/admin` (Decap CMS)

## Local setup

```bash
npm install
npm run dev        # site at http://localhost:4321
```

## Admin panel (browser CMS)

Local editing:

```bash
npm run cms        # terminal 1, starts decap-server on port 8081
npm run dev        # terminal 2
```

Open http://localhost:4321/admin/index.html and click **Login** (local mode needs no password). Changes save straight to `src/content/`.

Live editing on Vercel:

1. The repo is `wagmiiii/alphamovies` and `public/admin/config.yml` already points to it.
2. Not yet done: add a GitHub OAuth helper for Decap on Vercel (one small serverless function, or the `vercel-decap-cms-oauth` template) and set `base_url` in `config.yml` to that function URL.
3. Commit and push. Editors then log in at `https://alphamovies-one.vercel.app/admin` with GitHub.

## Media

- `public/media/work/` holds the compressed web clips and posters. Each is 720p, under about 12MB.
- `showreel/`, `bts/` and `raw_footage/` are source media. They are not part of the deployed site.

## Content files

- `src/content/work/*.json`: one file per work item. Edit in `/admin` or directly.
- `src/content/site.json`: contact details, pricing, package rows.
- `src/content/credentials.json`: company details, equipment, brands, press.

## Deploy to Vercel

```bash
npm i -g vercel
vercel --prod --yes
```

Framework preset: Astro. Build command: `npm run build`. Output: `dist`.
`.vercelignore` keeps source media (`raw_footage/`, `showreel/`, `bts/`, `ojude oba.mp4`) out of uploads. Patterns there must be anchored to the project root with `/` so they do not hide `public/media/clients/`.
Add the purchased domain in the Vercel dashboard under Project Settings > Domains.
