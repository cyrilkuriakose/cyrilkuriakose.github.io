import { test, expect, type Page } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA } from "../../data/resume";

/**
 * The social card: public/og.png, the image WhatsApp, LinkedIn and X show when
 * the URL is shared. It is a committed PNG, so nothing in the build would keep
 * it current on its own.
 *
 * This file is the card's single source. It renders the card from DATA with the
 * built site's stylesheet, tokens and fonts, and FAILS unless public/og.png is
 * pixel-identical to that render. Change a card field in DATA and this goes red
 * until the card is regenerated:
 *
 *   npm run og:update        (builds, then rewrites public/og.png)
 *
 * Card fields: DATA.name, DATA.title, DATA.focus, DATA.tagline, the metrics
 * named in CARD_METRICS, the current role DATA.work[0] (company + city), and the
 * portrait at /profile-640.jpg.
 */

const OG = join(process.cwd(), "public/og.png");
const HOST = "cyrilkuriakose.github.io";
const W = 1200;
const H = 630;
const UPDATE = process.env.OG_UPDATE === "1";
/** Three fit side by side at a legible size; the fourth lives on the site. */
const CARD_METRICS = ["incidents", "sla", "outage"] as const;

const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function cardHtml(head: string, htmlClass: string): string {
  const current = DATA.work[0];
  const city = current.location.split(",")[0];
  const metrics = CARD_METRICS.map((id) => {
    const m = DATA.metrics.find((x) => x.id === id);
    if (!m) throw new Error(`card metric "${id}" is not in DATA.metrics`);
    return `<div class="metric"><div class="value line">${esc(m.value)}</div><div class="label">${esc(m.label)}</div></div>`;
  }).join("");

  // .on-panel (globals.css) re-declares every role for the deep navy surface, so
  // the card uses the same light-on-navy roles as the site's case-study panel.
  return `<!doctype html>
<html class="${esc(htmlClass)}"><head><meta charset="utf-8">${head}<style>
  html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
  body { -webkit-font-smoothing: antialiased; }
  .card {
    position: relative; box-sizing: border-box; width: ${W}px; height: ${H}px;
    padding: 92px 0 0 80px; display: flex; flex-direction: column;
    background:
      radial-gradient(circle at 88% 18%, color-mix(in oklch, var(--brand-vivid) 16%, transparent), transparent 38%),
      var(--panel);
    border-bottom: 10px solid var(--brand-vivid);
  }
  .line { white-space: nowrap; overflow: hidden; }
  .text { width: 690px; }
  .eyebrow { font-family: var(--font-mono); font-size: 16px; font-weight: 500; letter-spacing: 0.1em;
    text-transform: uppercase; color: var(--signal); display: flex; align-items: center; gap: 12px; }
  .eyebrow::before { content: ""; width: 11px; height: 11px; background: var(--brand-vivid); flex: none; }
  .name { font-family: var(--font-display); font-size: 84px; font-weight: 600; color: var(--ink);
    letter-spacing: -0.025em; line-height: 1.05; margin-top: 18px; }
  .tagline { font-family: var(--font-display); font-size: 33px; font-weight: 500;
    letter-spacing: -0.01em; color: var(--display-accent); margin-top: 8px; }
  .metrics { display: flex; gap: 22px; margin-top: 42px; }
  .metric { width: 200px; border-left: 4px solid var(--brand-vivid); padding: 2px 0 2px 16px; }
  .value { font-family: var(--font-display); font-size: 44px; font-weight: 600; color: var(--ink); line-height: 1.1; }
  .label { font-family: var(--font-sans); font-size: 17px; line-height: 1.3; color: var(--ink-muted); margin-top: 4px; }
  .footer { position: absolute; left: 80px; bottom: 38px; width: 690px; display: flex;
    justify-content: space-between; font-family: var(--font-mono); font-size: 17px; color: var(--ink-muted); }
  .photo { position: absolute; right: 84px; top: 84px; width: 300px; height: 375px; }
  .photo img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 16px; }
  .photo::after { content: ""; position: absolute; inset: -14px;
    --c: var(--brand-vivid); --l: 38px; --t: 4px;
    background:
      linear-gradient(var(--c), var(--c)) top left / var(--l) var(--t),
      linear-gradient(var(--c), var(--c)) top left / var(--t) var(--l),
      linear-gradient(var(--c), var(--c)) top right / var(--l) var(--t),
      linear-gradient(var(--c), var(--c)) top right / var(--t) var(--l),
      linear-gradient(var(--c), var(--c)) bottom left / var(--l) var(--t),
      linear-gradient(var(--c), var(--c)) bottom left / var(--t) var(--l),
      linear-gradient(var(--c), var(--c)) bottom right / var(--l) var(--t),
      linear-gradient(var(--c), var(--c)) bottom right / var(--t) var(--l);
    background-repeat: no-repeat; }
  .site { position: absolute; right: 84px; bottom: 38px; width: 300px; text-align: center;
    font-family: var(--font-mono); font-size: 17px; color: var(--signal); }
</style></head>
<body><div class="card on-panel">
  <div class="text">
    <div class="eyebrow line">${esc(`${DATA.title} · ${DATA.focus}`)}</div>
    <div class="name line">${esc(DATA.name)}</div>
    <div class="tagline line">${esc(DATA.tagline)}</div>
    <div class="metrics">${metrics}</div>
  </div>
  <div class="footer"><span class="line">${esc(`${current.company} · ${city}`)}</span></div>
  <div class="photo"><img src="/profile-640.jpg" alt=""></div>
  <div class="site line">${HOST}</div>
</div></body></html>`;
}

/** Render the card with the BUILT site's CSS and fonts, served by the harness. */
async function renderCard(page: Page): Promise<Buffer> {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.setViewportSize({ width: W, height: H });
  const res = await page.goto("/", { waitUntil: "load" });
  expect(res?.status(), "the site must be served").toBe(200);

  // The site's stylesheets carry the tokens and next/font's @font-face rules; the
  // font-variable classes live on <html> (see app/layout.tsx for why).
  const { head, htmlClass } = await page.evaluate(() => ({
    head: Array.from(document.head.querySelectorAll('link[rel="stylesheet"], style'))
      .map((el) => el.outerHTML)
      .join(""),
    htmlClass: Array.from(document.documentElement.classList)
      .filter((c) => c !== "dark" && c !== "light")
      .join(" "),
  }));
  expect(head, "the built page must link a stylesheet").toContain("stylesheet");

  // Same origin as the site, so its relative CSS, font and image URLs resolve.
  await page.route("**/__og-card", (route) =>
    route.fulfill({ contentType: "text/html", body: cardHtml(head, htmlClass) }),
  );
  await page.goto("/__og-card", { waitUntil: "load" });

  // A card rendered in a fallback face would still be a valid PNG; refuse it.
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    const root = getComputedStyle(document.documentElement);
    return ["--font-plex-sans", "--font-plex-mono"].map((v) => {
      const family = root.getPropertyValue(v).split(",")[0].trim().replace(/['"]/g, "");
      const loaded = Array.from(document.fonts).some(
        (f) => f.family.replace(/['"]/g, "") === family && f.status === "loaded",
      );
      return { v, family, loaded };
    });
  });
  for (const f of fonts) expect(f.loaded, `${f.v} (${f.family || "unset"}) must load`).toBe(true);

  const photo = await page.evaluate(() => {
    const img = document.querySelector<HTMLImageElement>(".photo img")!;
    return img.complete && img.naturalWidth > 0;
  });
  expect(photo, "the portrait must load on the card").toBe(true);

  // A longer title or company must not be silently clipped off the card, and a
  // label must not wrap past two lines into the footer.
  const problems = await page.evaluate(() => [
    ...Array.from(document.querySelectorAll<HTMLElement>(".line"))
      .filter((el) => el.scrollWidth > el.clientWidth)
      .map((el) => `clipped: ${el.textContent}`),
    ...Array.from(document.querySelectorAll<HTMLElement>(".label"))
      .filter((el) => el.getBoundingClientRect().height > 2 * 17 * 1.3 + 1)
      .map((el) => `more than two lines: ${el.textContent}`),
  ]);
  expect(problems, problems.join(" | ")).toEqual([]);

  return page.screenshot({ scale: "css", animations: "disabled" });
}

test("public/og.png is exactly the card DATA renders today", async ({ page }) => {
  expect(DATA.work[0].end, "the card reads the current role from work[0]").toBe("Present");

  const fresh = await renderCard(page);
  expect(fresh.readUInt32BE(16), "rendered width").toBe(W);
  expect(fresh.readUInt32BE(20), "rendered height").toBe(H);
  // WhatsApp is widely reported (not documented) to drop a preview image over
  // about 300 KB.
  expect(fresh.length, "og.png must stay under ~300 KB or WhatsApp may drop it").toBeLessThan(300_000);

  if (UPDATE) writeFileSync(OG, fresh);
  const committed = readFileSync(OG);

  // Decode both PNGs in the browser and count differing pixels, so a PNG encoder
  // change cannot fail this while the pixels are identical.
  const diff = await page.evaluate(
    async ([a, b]) => {
      const load = async (b64: string) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const ctx = c.getContext("2d")!;
        ctx.drawImage(img, 0, 0);
        return ctx.getImageData(0, 0, c.width, c.height);
      };
      const [x, y] = await Promise.all([load(a), load(b)]);
      if (x.width !== y.width || x.height !== y.height) return -1;
      let n = 0;
      for (let i = 0; i < x.data.length; i += 4) {
        if (
          x.data[i] !== y.data[i] ||
          x.data[i + 1] !== y.data[i + 1] ||
          x.data[i + 2] !== y.data[i + 2] ||
          x.data[i + 3] !== y.data[i + 3]
        )
          n++;
      }
      return n;
    },
    [fresh.toString("base64"), committed.toString("base64")] as const,
  );

  expect(
    diff,
    "public/og.png is stale: it differs from the card DATA renders now " +
      `(${diff === -1 ? "size mismatch" : `${diff} pixels`}). Regenerate: npm run og:update`,
  ).toBe(0);
});
