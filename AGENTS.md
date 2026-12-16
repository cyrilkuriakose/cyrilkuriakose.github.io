# AGENTS.md

Guidance for coding agents working in this repo. Read README.md first.

## Definition of done

`bash scripts/verify.sh` exits 0. It runs the build, `tsc`, lint, the CV checks
against the sibling `../cv` repo, and the Playwright suite. Do not claim a change
is finished on anything less.

## Rules

1. **One source of content.** Every visible string comes from `data/resume.tsx`.
   Do not hard-code facts in components. `app/layout.tsx` builds the metadata and
   JSON-LD from the same DATA.
2. **Shared fields live in two repos.** Contact, roles/dates, education, awards
   and certification names are also in `../cv/data/cv.json`. Change both;
   `node ../cv/scripts/check-sync.mjs` enforces it.
3. **The CV PDF is build output.** `public/Cyril_Kuriakose_CV.pdf` only ever
   changes through `make deploy` in `../cv`. `check-deploy` compares SHA-256.
4. **The social card is generated.** `public/og.png` must be pixel-identical to
   what `tests/visual/og-card.spec.ts` renders from DATA. After changing a card
   field, run `npm run og:update`. The card must stay under 300 KB.
5. **Colour goes through semantic roles** (`text-ink`, `text-signal`,
   `bg-brand-vivid`, `text-interactive`, ...), never raw ramp values in
   components. Amber (`brand-vivid`) is a fill on the light theme, never text;
   amber text on light uses `signal` (amber-700). Content on the deep navy panel
   must sit inside `.on-panel`, which re-declares the roles.
   `site.spec.ts` measures AA contrast on every visible text node in both themes.
6. **next/font variables are `--font-plex-sans` / `--font-plex-mono`.** Never
   name one `--font-sans`/`--font-mono`: Tailwind 4 generates those, and the clash
   makes a silent self-reference. The variable classes go on `<html>`.
7. **Reduced motion is guaranteed in CSS** (`.motion-reveal` in globals.css), not
   by the React hook. Keep it that way: SSR HTML must never be hidden.
8. **Static export only** (`output: "export"`). No route handlers, no server
   actions, no `app/sitemap.ts` (the sitemap is a static file in `public/`).
9. **No third-party trackers, analytics or external scripts.**

## Owner-approved content decisions (2026-12)

Full history and reasoning: `docs/BUILD-LOG-2026-12-16.md` in the private `cyrilkuriakose/cv` repo.


- The phone number (+91 97897 15715) is published on purpose, on the site and in the PDF.
- SLA compliance is stated as **97%**.
- Headline: "7+ years in Major Incident Management · 12+ years in IT operations".
- No "open to work" claim anywhere.
- The only social profile is LinkedIn (https://www.linkedin.com/in/cyril-kuriakose-75b86265/).
