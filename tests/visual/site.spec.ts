import { test, expect, type Page } from "@playwright/test";
import { DATA } from "../../data/resume";

/**
 * Behavioural checks on the BUILT static export (served from out/ by the
 * Playwright webServer). Every check renders with reduced motion so content is
 * visible without scrolling. The CSS in globals.css guarantees that, and one
 * test below holds it to that.
 */

type Theme = "light" | "dark";
const SECTIONS = ["hero", "impact", "experience", "case-study", "skills", "credentials", "contact"];

async function open(page: Page, theme: Theme, width = 1280, height = 900) {
  // next-themes reads localStorage "theme" before first paint.
  await page.addInitScript((t) => window.localStorage.setItem("theme", t as string), theme);
  await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
  await page.setViewportSize({ width, height });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const res = await page.goto("/", { waitUntil: "networkidle" });
  expect(res?.status()).toBe(200);
  await page.evaluate(() => document.fonts.ready);
  return errors;
}

test("sections render in order, with no console errors, in both themes", async ({ page }) => {
  for (const theme of ["light", "dark"] as const) {
    const errors = await open(page, theme);
    expect(await page.evaluate(() => document.documentElement.classList.contains("dark"))).toBe(theme === "dark");
    const ids = await page.evaluate(() => Array.from(document.querySelectorAll("section[id]")).map((s) => s.id));
    expect(ids).toEqual(SECTIONS);
    await expect(page.locator("h1")).toHaveText(DATA.name);
    expect(await page.locator("h1").count()).toBe(1);
    expect(errors, errors.join("\n")).toEqual([]);
  }
});

test("no horizontal overflow at phone, tablet and desktop widths", async ({ page }) => {
  for (const theme of ["light", "dark"] as const) {
    for (const width of [360, 390, 768, 1024, 1280, 1440]) {
      await open(page, theme, width);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(over, `${theme} @ ${width}px overflows by ${over}px`).toBeLessThanOrEqual(0);
    }
  }
});

test("every visible text node meets WCAG AA contrast, in both themes", async ({ page }) => {
  for (const theme of ["light", "dark"] as const) {
    await open(page, theme);
    // Open the disclosures so their text is measured too.
    for (const b of await page.locator("button[aria-expanded=false]").all()) await b.click();

    const failures = await page.evaluate(() => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 1;
      const ctx = cv.getContext("2d", { willReadFrequently: true })!;
      /** Any CSS colour (oklch, color-mix, ...) -> sRGB bytes + alpha, via the canvas. */
      const rgba = (css: string): [number, number, number, number] => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = "#000";
        ctx.fillStyle = css;
        ctx.fillRect(0, 0, 1, 1);
        const d = ctx.getImageData(0, 0, 1, 1).data;
        return [d[0], d[1], d[2], d[3] / 255];
      };
      const over = (top: number[], bottom: number[]) =>
        [0, 1, 2].map((i) => top[i] * top[3] + bottom[i] * (1 - top[3])).concat(1);
      const lum = (c: number[]) => {
        const [r, g, b] = c.slice(0, 3).map((v) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      /** Composite the background stack from the element up to the root. */
      const backdrop = (el: Element | null): number[] => {
        const layers: number[][] = [];
        for (let n = el; n; n = n.parentElement) {
          const c = rgba(getComputedStyle(n).backgroundColor);
          if (c[3] > 0) layers.push(c);
          if (c[3] >= 1) break;
        }
        let acc: number[] = rgba(getComputedStyle(document.body).backgroundColor);
        if (acc[3] < 1) acc = [255, 255, 255, 1];
        for (const l of layers.reverse()) acc = over(l, acc);
        return acc;
      };

      const out: string[] = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const seen = new Set<Element>();
      for (let t = walker.nextNode(); t; t = walker.nextNode()) {
        const el = t.parentElement;
        if (!el || seen.has(el) || !t.textContent?.trim()) continue;
        seen.add(el);
        if (el.closest("script, style, .sr-only, [hidden], [aria-hidden=true]")) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden") continue;
        const fg = over(rgba(cs.color), backdrop(el));
        const bg = backdrop(el);
        const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
        const ratio = (a + 0.05) / (b + 0.05);
        const size = parseFloat(cs.fontSize);
        const large = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700);
        const need = large ? 3 : 4.5;
        if (ratio < need) out.push(`${ratio.toFixed(2)} < ${need}: "${t.textContent.trim().slice(0, 50)}"`);
      }
      return out;
    });
    expect(failures, `${theme}:\n${failures.join("\n")}`).toEqual([]);
  }
});

test("reduced motion: every section is visible without scrolling", async ({ page }) => {
  await open(page, "light");
  const hidden = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>(".motion-reveal"))
      .filter((el) => getComputedStyle(el).opacity !== "1")
      .map((el) => el.textContent?.slice(0, 40)),
  );
  expect(hidden).toEqual([]);
});

test("contact links: email, phone, WhatsApp and the CV all work", async ({ page, request }) => {
  await open(page, "light");
  const digits = DATA.contact.tel.replace(/\D/g, "");
  await expect(page.locator(`a[href="mailto:${DATA.contact.email}"]`).first()).toBeAttached();
  await expect(page.locator(`a[href="tel:${DATA.contact.tel}"]`).first()).toBeAttached();
  await expect(page.locator(`a[href^="https://wa.me/${digits}?text="]`).first()).toBeAttached();
  await expect(page.getByText(DATA.contact.telDisplay).first()).toBeVisible();

  const cv = page.locator(`a[href="${DATA.resumeUrl}"]`);
  expect(await cv.count()).toBeGreaterThanOrEqual(2);
  const res = await request.get(DATA.resumeUrl);
  expect(res.status()).toBe(200);
  const body = await res.body();
  expect(body.subarray(0, 5).toString()).toBe("%PDF-");

  // Every external link opens safely.
  const unsafe = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLAnchorElement>('a[target="_blank"]'))
      .filter((a) => a.origin !== location.origin && !/noopener/.test(a.rel))
      .map((a) => a.href),
  );
  expect(unsafe).toEqual([]);
});

test("the portrait loads, at a sensible size for the viewport", async ({ page }) => {
  await open(page, "light", 390, 844);
  const img = page.locator("img[data-portrait]");
  await expect(img).toBeVisible();
  const { ok, src, alt } = await img.evaluate((i: HTMLImageElement) => ({
    ok: i.complete && i.naturalWidth > 0,
    src: i.currentSrc,
    alt: i.alt,
  }));
  expect(ok).toBe(true);
  expect(alt).toBe(DATA.avatar.alt);
  expect(src, "a phone should not download the 1280px file").not.toContain("1280");
});

test("the long-role disclosure is a real, keyboard-operable button", async ({ page }) => {
  await open(page, "light");
  const btn = page.locator("#experience button[aria-expanded]").first();
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  const panel = page.locator(`#${await btn.getAttribute("aria-controls")}`);
  await expect(panel).toBeHidden();
  await btn.focus();
  await page.keyboard.press("Enter");
  await expect(btn).toHaveAttribute("aria-expanded", "true");
  await expect(panel).toBeVisible();
});

test("metadata and structured data match DATA", async ({ page }) => {
  await open(page, "light");
  await expect(page).toHaveTitle(new RegExp(`^${DATA.name} \\| ${DATA.title}`));
  const meta = (sel: string) => page.locator(sel).first().getAttribute("content");
  expect(await meta('meta[name="description"]')).toBe(DATA.description);
  expect(await meta('meta[property="og:image"]')).toMatch(/^https:\/\/cyrilkuriakose\.github\.io\/og\.png\?v=[0-9a-f]{8}$/);
  expect(await meta('meta[name="twitter:card"]')).toBe("summary_large_image");
  expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe("https://cyrilkuriakose.github.io/");

  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
  expect(ld["@type"]).toBe("Person");
  expect(ld.name).toBe(DATA.name);
  expect(ld.jobTitle).toBe(DATA.title);
  expect(ld.worksFor.name).toBe(DATA.work[0].company);
  expect(ld.telephone).toBe(DATA.contact.tel);
});

test("static files are served", async ({ request }) => {
  for (const [path, type] of [
    ["/og.png", "image/png"],
    ["/robots.txt", "text/plain"],
    ["/sitemap.xml", "xml"],
    ["/llms.txt", "text/plain"],
    ["/favicon.ico", "image"],
    ["/icon.svg", "image/svg"],
    ["/apple-icon.png", "image/png"],
  ] as const) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"], path).toContain(type);
  }
});
