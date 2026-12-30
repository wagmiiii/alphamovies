# Alpha Movies website

Booking and showcase site for Alpha Movies Ltd. Built with Astro. Deploys to Vercel.

## Confirmed details

- WhatsApp: +234 701 810 9718 (`2347018109718`)
- Base: Nigeria
- Prices: TBD until the price list is confirmed
- Payments: Phase Two only (not built)
- Domain: to be purchased later. Update `site` in `astro.config.mjs`, `site_url` / `display_url` in `public/admin/config.yml`, and `email` in `src/content/site.json` when the domain is live.
- Admin panel: `/admin` (Decap CMS)

## Local setup

```bash
npm install
npm run dev        # site at http://localhost:4321
```

## Admin panel (browser CMS)

Local editing:

```bash
npm run cms        # terminal 1, starts decap-server on port 8088
npm run dev        # terminal 2
```

Open http://localhost:4321/admin/index.html and click **Login** (local mode needs no password). Changes save straight to `src/content/`.

Live editing on Vercel:

1. Push this folder to a GitHub repository.
2. Edit `public/admin/config.yml` and replace `YOUR_GITHUB_USER/alpha-movies` with the repo.
3. Add a GitHub OAuth helper for Decap on Vercel (one small serverless function, or the `vercel-decap-cms-oauth` template). Set `base_url` in `config.yml` to that function URL.
4. Commit and push. Editors log in at `https://your-domain/admin` with GitHub.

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
vercel
```

Framework preset: Astro. Build command: `npm run build`. Output: `dist`.
Add the purchased domain in the Vercel dashboard under Project Settings > Domains.
