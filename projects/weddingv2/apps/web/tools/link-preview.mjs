// Render the link-preview images that iMessage, Slack and others show for the site.
// usage (dev server running, or wrap with tools/with-server.mjs):
//   node tools/link-preview.mjs [--version v28] [--base http://127.0.0.1:5191]
// Writes public/og.png (Emma's homepage hero, 1440x756) and public/apple-touch-icon.png
// (the favicon as a full-bleed 180x180 square, since iOS rounds the corners itself).
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(here, "../public");
const args = process.argv.slice(2);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const base = option("--base") ?? "http://127.0.0.1:5191";
const version = option("--version") ?? "v28";

const browser = await chromium.launch();

// 1440x756 is the 1.91:1 shape link previews use, and at that width the hero
// keeps the names, the bouquet and the date in one frame.
const hero = await browser.newContext({
  viewport: { width: 1440, height: 756 },
  deviceScaleFactor: 1,
  reducedMotion: "reduce",
});
const page = await hero.newPage();
await page.goto(`${base}/${version}`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
// The version switcher is reviewer chrome, so it stays out of the preview.
await page.addStyleTag({ content: ".switcher { display: none !important; }" });
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(publicDir, "og.png") });
await hero.close();

const svg = readFileSync(path.join(publicDir, "favicon.svg"), "utf8");
const background = /<rect[^>]*fill="([^"]+)"/.exec(svg)?.[1] ?? "#F6EDE6";
const icon = await browser.newContext({ viewport: { width: 180, height: 180 } });
const iconPage = await icon.newPage();
await iconPage.setContent(
  `<body style="margin:0;background:${background}">${svg.replace("<svg ", '<svg width="180" height="180" ')}</body>`,
);
await iconPage.screenshot({ path: path.join(publicDir, "apple-touch-icon.png") });
await icon.close();

await browser.close();
console.log(`wrote public/og.png from /${version} and public/apple-touch-icon.png`);
