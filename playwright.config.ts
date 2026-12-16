import { defineConfig, devices } from "@playwright/test";

/**
 * Browser: CHROME_PATH if set, otherwise the installed Google Chrome
 * (channel "chrome"). No Playwright-managed browser download is needed.
 *
 * The harness serves the static export in out/, so run `npm run build` first
 * (scripts/verify.sh does).
 */
const executablePath = process.env.CHROME_PATH;

export default defineConfig({
  testDir: "./tests/visual",
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: {
    ...devices["Desktop Chrome"],
    ...(executablePath ? { launchOptions: { executablePath } } : { channel: "chrome" }),
    baseURL: "http://127.0.0.1:8099",
  },
  webServer: {
    // reuseExistingServer stays false: a stale out/ from another run would
    // otherwise be tested instead of the current build.
    command: "python3 -m http.server 8099 --directory out",
    url: "http://127.0.0.1:8099",
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
