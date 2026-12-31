// Screenshot every page at the review sizes. Start the dev server first, or wrap this
// with tools/with-server.mjs.
// usage: node tools/shots.mjs [--page faq] [--size mobile] [--base http://127.0.0.1:5191] [--out dir]
// Output: projects/weddingv2/scratch/shots/<page>-<size>.png
/* oxlint-disable no-await-in-loop -- the shots run in order on one page */
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);

const base = option("--base") ?? "http://127.0.0.1:5191";
const out = option("--out") ?? path.resolve(here, "../../../scratch/shots");
const sizes = {
  desktop: { width: 1440, height: 900 },
  laptop: { width: 1366, height: 768 },
  mobile: { width: 390, height: 844 },
};
const pages = {
  home: "",
  schedule: "schedule",
  travel: "travel",
  things: "things-to-do",
  faq: "faq",
  registry: "registry",
};

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();

for (const [sizeName, viewport] of Object.entries(sizes)) {
  if (option("--size") && option("--size") !== sizeName) {
    continue;
  }
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: sizeName === "mobile" ? 2 : 1,
    isMobile: sizeName === "mobile",
    hasTouch: sizeName === "mobile",
    // The lines are drawn as they scroll into view. This shows them finished.
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => console.error(`  page error: ${error.message}`));

  for (const [name, slug] of Object.entries(pages)) {
    if (option("--page") && option("--page") !== name) {
      continue;
    }
    await page.goto(`${base}/${slug}`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(out, `${name}-${sizeName}.png`), fullPage: true });
    console.log(`${name} ${sizeName}`);
  }
  await context.close();
}

await browser.close();
