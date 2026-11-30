// Emma's notes on version 13, which are versions 14 and 15.

import { expect, type Page, test } from "@playwright/test";

const open = async (page: Page, path: string) => {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("main")).toBeVisible();
};

/** When the pen that writes the tagline lifts for the last time, in milliseconds. */
const written = (page: Page) =>
  page
    .locator(".v10-written")
    .evaluate((tagline) =>
      Math.max(
        ...tagline
          .getAnimations({ subtree: true })
          .map((animation) => Number(animation.effect?.getComputedTiming().endTime)),
      ),
    );

test("13 is written in 5.5 seconds, and 14 and 15 in half of that", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await open(page, "/v13");
  expect(await written(page)).toBeCloseTo(5450, -1);
  for (const version of ["v14", "v15"]) {
    await open(page, `/${version}`);
    expect(await written(page)).toBeCloseTo(2725, -1);
  }
});

for (const version of ["v14", "v15"]) {
  test(`${version}: the flowers on the homepage do not move, but the others still do`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, `/${version}`);
    const bouquet = page.locator(".v7-hero__art");
    await expect(bouquet).toBeVisible();
    expect(await bouquet.evaluate((art) => art.getAnimations({ subtree: true }).length)).toBe(0);
    await expect(page.locator(".v8-sway, .v8-bloom")).toHaveCount(0);

    for (const route of ["faq", "things-to-do"]) {
      await open(page, `/${version}/${route}`);
      await expect(page.locator(".v8-sway__moving")).toHaveCSS("animation-name", "v8-sway");
    }
  });

  for (const route of ["", "schedule"]) {
    test(`${version}/${route}: one squiggle stands midway between Friday and Saturday`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await open(page, `/${version}/${route}`);
      const squiggle = page.locator(".v7-events .v10-squiggle");
      await expect(squiggle).toHaveCount(1);
      await expect(squiggle).toHaveAttribute("data-line", "flourish");
      await squiggle.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollBy(0, 200));
      await expect(squiggle).toHaveAttribute("data-state", "drawn", { timeout: 6000 });
      expect(await squiggle.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);

      const space = await squiggle.evaluate((line) => {
        const box = line.getBoundingClientRect();
        const friday = line.previousElementSibling?.getBoundingClientRect();
        const saturday = line.nextElementSibling?.getBoundingClientRect();
        return {
          above: box.top - (friday?.bottom ?? 0),
          below: (saturday?.top ?? 0) - box.bottom,
        };
      });
      expect(space.above).toBeGreaterThan(30);
      expect(Math.abs(space.above - space.below)).toBeLessThanOrEqual(1);
    });
  }
}

test("15: every line under every hotel has a bullet, and the bullets line up", async ({ page }) => {
  const { width = 1440 } = page.viewportSize() ?? {};
  for (const size of width < 600 ? [320, 390] : [768, 1440]) {
    await page.setViewportSize({ width: size, height: 800 });
    await open(page, "/v15/travel");
    const lines = await page.locator(".v15-notes > li").evaluateAll((items) =>
      items.map((item) => {
        const dot = getComputedStyle(item, "::before");
        const range = document.createRange();
        range.selectNodeContents(item);
        return {
          dot: `${dot.width} ${dot.height} ${dot.backgroundColor === dot.color}`,
          left: Math.round(item.getBoundingClientRect().left),
          fits: range.getBoundingClientRect().right <= document.documentElement.clientWidth,
        };
      }),
    );
    expect(lines).toHaveLength(14);
    expect(new Set(lines.map(({ left }) => left)).size).toBe(1);
    expect(lines.every(({ dot, fits, left }) => dot === "5px 5px true" && fits && left >= 0)).toBe(
      true,
    );
  }
});
