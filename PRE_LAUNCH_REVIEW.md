# Alpha Movies — Pre-launch review

Reviewed on 2026-12-31. Scope: repo `wagmiiii/alphamovies` at commit `ae256fe`, plus live headers from `https://alphamovies-one.vercel.app`.
Nothing was fixed. Ranked by risk. Anything touching auth, payments or user data comes first.

Priority key: **P0** = fix before launch · **P1** = fix at launch · **P2** = likely to break later · **P3** = content/ops.

## Status (updated 2026-12-31)

Done:
- 2 (Decap pinned to 3.6.4 with SRI hash)
- 3 (editorial workflow added in `public/admin/config.yml`; branch protection still needs GitHub settings)
- 5 (price note now says to confirm payment terms on WhatsApp)
- 6 (privacy line in the booking form + `/privacy` page)
- 7 (`maxlength` on form fields, `min` today on date)
- 8 (security headers + CSP in `vercel.json`; admin has its own CSP for Decap)
- 10 (`decap-server` moved to devDependencies)
- 11 (CMS links checked for `http:`/`https:` before render)
- 14 (root Ezekiel photo untracked from Git)
- 15 (hero video `preload="metadata"`; team photo srcset skipped to keep the original photo)
- 18 (README price line updated)

Still open (needs owner action or a service):
- 1 (GitHub OAuth app + helper function)
- 4 (repo private or 2FA on GitHub)
- 9 (Astro 7 upgrade after launch)
- 12 (`vercel git connect` after branch protection)
- 13 (deploy from Git instead of local denylist)
- 16, 21 (after domain is bought)
- 17 (external media storage decision)
- 19, 20 (confirm contact details, years and client list)

---

## P0 — Auth, payments, user data

### 1. [Auth] Live CMS login is not set up
- **Where:** `public/admin/config.yml:9-15`, `README.md:37`
- **Why:** The GitHub backend has no `base_url` OAuth helper. Editors on `/admin` cannot log in, so the CMS is dead on production. When the helper is added, it becomes the only gate to the repo.
- **One-line fix:** Deploy a GitHub OAuth proxy that only allows repo collaborators, then add `base_url: https://<oauth-host>` to `backend` and keep the client secret in Vercel env vars.

### 2. [Auth] Admin page loads the CMS script from a CDN with a floating version
- **Where:** `public/admin/index.html:10`
- **Why:** `https://unpkg.com/decap-cms@^3.6.4/dist/decap-cms.js` accepts any later 3.x build. A bad or hijacked release runs in the admin page of anyone logged in to GitHub.
- **One-line fix:** Pin the exact version and add `integrity="sha384-..." crossorigin="anonymous"`, or self-host the bundle in `public/admin/`.

### 3. [Auth] CMS saves straight to `main`, with no review step and no branch protection
- **Where:** `public/admin/config.yml:11-12`
- **Why:** Any bad save or stolen collaborator token edits production content directly. Today it stops at GitHub because deploys are manual, but that changes if auto-deploy is connected.
- **One-line fix:** Add `publish_mode: editorial_workflow` to `public/admin/config.yml` and turn on branch protection for `main`.

### 4. [Auth] Repo is public and holds 131 MB of media; the GitHub account is the only key
- **Where:** GitHub `wagmiiii/alphamovies` (`private: false`, `size: 130821` KB)
- **Why:** Nothing secret is in the repo, but anyone with control of that GitHub account controls the CMS and the content. There is no second factor enforced by the project, and the public clone is heavy.
- **One-line fix:** Make the repo private (or turn on 2FA for the owner account) and restrict who is a collaborator.

### 5. [Payments] Price note promises "50% commitment and full payment"
- **Where:** `src/content/site.json:16`
- **Why:** Payments are Phase Two and never happen on the site. The line reads as a live payment term and is unclear. No payment or card code exists, so card data is not at risk.
- **One-line fix:** Replace with your real terms, e.g. "50% deposit locks the date, balance on delivery."

### 6. [User data] Booking form collects personal data with no privacy notice
- **Where:** `src/pages/book.astro:22-113`
- **Why:** The form asks for name, phone, date and venue. Nigerian data law needs a lawful basis and a notice. Users may not know the data goes to WhatsApp.
- **One-line fix:** Add one line plus a `/privacy` page under the submit button: what is collected, who receives it, and how to ask for deletion.

### 7. [User data] No field length limits and no minimum date
- **Where:** `src/pages/book.astro:33` (date), textareas in the form at `src/pages/book.astro:22`, link build at `src/pages/book.astro:209`
- **Why:** Very long notes can exceed WhatsApp URL limits, so the button fails silently. Past dates are accepted.
- **One-line fix:** Add `maxlength` to text fields and set `min` on the date input to today inside the inline script.

---

## P1 — Security / hack surface

### 8. No security headers
- **Where:** no `vercel.json` in repo; live headers (checked with `curl -I`) have only HSTS
- **Why:** No CSP, no `X-Frame-Options`/`frame-ancestors` (clickjacking), no `X-Content-Type-Options`, no `Referrer-Policy`, no `Permissions-Policy`. A single injected script would have no backstop.
- **One-line fix:** Add `vercel.json` with a `headers` block: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, then a CSP that allows unpkg (or the self-hosted CMS) and the inline scripts.

### 9. Known vulnerable build dependencies
- **Where:** `package.json:17,18,21,22`; `npm audit --omit=dev` reports 9 issues (1 critical, 5 high): `sharp` (libvips/heif), `zod`, `esbuild`
- **Why:** The site is static, so these are not reachable from the internet at runtime. They run at build time on the machine that processes media. `npm audit fix --force` would jump Astro 5 to 7 and break the build.
- **One-line fix:** Upgrade `sharp` to a patched version now; do the Astro 7 major upgrade after launch.

### 10. Local CMS server is in production dependencies
- **Where:** `package.json:18` (`decap-server` in `dependencies`)
- **Why:** It is a local proxy that writes files and is not needed for the static build. Keeping it out of production installs removes an unused package.
- **One-line fix:** Move `decap-server` to `devDependencies`.

### 11. CMS-entered links are rendered as raw `href`
- **Where:** `src/pages/about.astro:69-71` and `site.instagram` / `site.youtube` from `src/content/site.json`
- **Why:** Astro escapes HTML but does not block `javascript:` URLs. A typo or bad CMS edit creates a link that runs script on click.
- **One-line fix:** Validate each URL in the page frontmatter (`new URL(v)` and require `http:` or `https:`) before rendering it.

---

## P2 — Likely to break in production (already-done work)

### 12. Deploys run from one laptop, not from Git
- **Where:** `README.md` deploy section (`vercel --prod --yes`); repo is not connected to Vercel
- **Why:** The live site can drift from GitHub. CMS edits never go live until someone deploys by hand. Lose that laptop or login and nobody can deploy.
- **One-line fix:** Run `vercel git connect` after item 1 is done so pushes deploy.

### 13. `.vercelignore` is a manual denylist of source media
- **Where:** `.vercelignore:1-20`
- **Why:** About 20 GB of raw media is ignored by path. One new top-level raw folder, not listed there, is uploaded to Vercel and can fail the deploy. It can also drift from `.gitignore`.
- **One-line fix:** Deploy from Git (respects `.gitignore`), or add a pre-deploy check that fails on new large untracked folders.

### 14. Source photo is tracked in Git even though `.gitignore` lists it
- **Where:** `alpha_team_member_ezekiel.jpg` (2 MB); listed in `.gitignore`, still in `git ls-files`
- **Why:** Ignore rules do not untrack files already committed. It lives in the public repo for no reason.
- **One-line fix:** `git rm --cached alpha_team_member_ezekiel.jpg` (keeps the local file).

### 15. Large media shipped as-is, and the team photo has no responsive sizes
- **Where:** `public/` is 131 MB; clips up to 12 MB; hero video 5.2 MB with `preload="auto"` in `src/pages/index.astro`; team photo 4000x6000, 2 MB at `src/pages/about.astro:61`
- **Why:** Mobile users wait on big files. Very large images can be slow or memory-heavy to decode on low-end phones.
- **One-line fix:** Add a smaller `srcset` copy for the team photo (keep the original file as is) and set the hero video to `preload="metadata"`.

### 16. Domain is hard-coded to the Vercel URL — RESOLVED
- **Where:** `astro.config.mjs:6`, `public/admin/config.yml:14-15`, `README.md`
- **Why:** Canonical, OG tags and the sitemap pointed to `alphamovies-one.vercel.app`. When the real domain is bought, these break and the OAuth callback must match the new site URL.
- **Status:** Updated to `https://www.alphamovies.ng` on 2026-12-31. The OAuth callback URL step is still open.

### 17. CMS uploads land inside the Git repo
- **Where:** `public/admin/config.yml:17-18` (`media_folder: public/media/uploads`)
- **Why:** Every image an editor adds is committed as a binary to a public repo and grows clone and deploy size.
- **One-line fix:** Point Decap media at external storage (Vercel Blob, S3 or Cloudinary) or limit editors to small images.

### 18. README is stale
- **Where:** `README.md:9` (says prices TBD) and `README.md:37` (says OAuth not done)
- **Why:** The next person to deploy or hand over the site reads wrong steps.
- **One-line fix:** Update README on launch.

---

## P3 — Content / ops left to do (low risk)

### 19. Contact details conflict between rate cards and site
- **Where:** `src/content/site.json:8-12`
- **Why:** Site shows +234 701 810 9718, @alpha.movies_, hello@alphamovies.ng. Rate cards list +234 813 545 5365, @alphamovies, alphamoviesproduction@gmail.com. Wrong details on a live site lose bookings, and the email domain may not exist.
- **One-line fix:** Confirm one set and set it in `site.json` (or through the CMS).

### 20. Unconfirmed years and client/brand list
- **Where:** `src/content/work/*.json` (`year`), `src/content/credentials.json` (`clients`, `brands`, `press`)
- **Why:** Claims on a live company site that are not confirmed can damage trust or a client relationship.
- **One-line fix:** Confirm each value with the owner before launch.

### 21. `robots.txt` has no sitemap line
- **Where:** `public/robots.txt`
- **Why:** Search engines find the sitemap slower.
- **One-line fix:** Add `Sitemap: https://<final-domain>/sitemap-index.xml` after item 16.

---

## Checked and safe — no action needed

- No server routes, API, database or payment code. Booking is a client-side `wa.me` link. Nothing is stored.
- No XSS sinks: no `innerHTML`, `set:html` or `eval` in `src`. The brief preview and lightbox use `textContent`.
- Every `target="_blank"` link has `rel="noopener"`, and the booking form uses `window.open(..., 'noopener')`.
- No secrets in the repo or its history (searched `git log -p`). `.env.local` is gitignored and holds only a local Vercel OIDC token. `.vercel/` is gitignored.
- `/admin` has `noindex` plus a `robots.txt` disallow. The config file is public by design and contains only the repo name.
- HSTS is on in production (`strict-transport-security: max-age=63072000`).
- `local_backend: true` at `public/admin/config.yml:7` only activates on localhost, so it is not a live risk.
