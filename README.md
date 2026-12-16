# cyrilkuriakose.github.io

Cyril Kuriakose's portfolio: **https://cyrilkuriakose.github.io**

A one-page Next.js site exported as static HTML and deployed to GitHub Pages by
GitHub Actions on every push to `main`.

- **Content** is all in [`data/resume.tsx`](data/resume.tsx). Components only render it.
- **Theme:** navy and amber, light and dark (follows the system; toggle in the rail
  or dock). Tokens are in [`app/globals.css`](app/globals.css).
- **Type:** IBM Plex Sans and IBM Plex Mono via `next/font`.
- **CV PDF:** `public/Cyril_Kuriakose_CV.pdf` is **build output** of the private
  [`cyrilkuriakose/cv`](https://github.com/cyrilkuriakose/cv) repo. Never edit or
  replace it by hand; run `make deploy` in `../cv`.

## Commands

```bash
npm ci                 # once
npm run dev            # http://localhost:3000
npm run build          # static export into out/
bash scripts/verify.sh # build, tsc, lint, CV checks, browser tests
npm run og:update      # regenerate public/og.png from DATA
```

The browser tests use the installed Google Chrome (or `CHROME_PATH`); no
Playwright browser download is needed.

## Layout

```
app/                     layout (metadata, JSON-LD, fonts), page, icons, globals.css
components/sections/     hero, impact, experience, case study, skills, credentials, contact
components/chrome/       desktop rails, mobile dock, footer
data/resume.tsx          every word on the page
public/                  portrait (640/960/1280, jpg+webp), CV PDF, og.png, robots, sitemap, llms.txt
tests/visual/            og-card.spec.ts (social card), site.spec.ts (behaviour, a11y)
```

## Common changes

**Edit content:** change `data/resume.tsx`. If it is a shared field (contact, roles
and dates, education, awards, certification names), make the same change in
`../cv/data/cv.json`. `node ../cv/scripts/check-sync.mjs` fails until both agree.
If the change touches the name, title, focus, tagline, the three card metrics or
the current role, run `npm run og:update`.

**Social profiles** live in `DATA.contact.social` (currently LinkedIn). Each one
appears in the hero, rails, dock, contact section and JSON-LD `sameAs`, and must
also be in the CV's `basics.links` (check-sync enforces it). `icon` is a key of
`components/icons`.

**Swap the portrait:** replace `public/profile-{640,960,1280}.{jpg,webp}` (4:5
crop), keep `DATA.avatar.width`/`height` in step, and run `npm run og:update`.

## History

The build log (owner decisions, problems and fixes, verification) is kept in the
private CV repo: `cyrilkuriakose/cv`, file `docs/BUILD-LOG-2026-12-16.md`.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds and publishes `out/` to
Pages (Settings > Pages > Source: GitHub Actions).
