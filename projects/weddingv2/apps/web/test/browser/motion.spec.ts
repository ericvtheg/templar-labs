// Emma wants each line drawn once and then still, and flowers that never move.

import { expect, type Locator, test } from "@playwright/test";
import { open } from "./open.ts";

// Every animation in the element, running or finished.
const animations = (element: Locator) =>
  element.evaluate((node) => node.getAnimations({ subtree: true }).length);

test("a squiggle draws once and then stays still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const { width = 1440 } = page.viewportSize() ?? {};
  await page.setViewportSize({ width, height: 260 });
  // The fonts change the height of the page, which would move the line out of view.
  await open(page, "/travel");
  const squiggle = page.locator(".travel__divider");
  await expect(squiggle).toHaveAttribute("data-state", "waiting");

  await squiggle.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 80));
  await expect(squiggle).toHaveAttribute("data-state", "drawing");
  await expect(squiggle).toHaveAttribute("data-state", "drawn", { timeout: 6000 });
  expect(await animations(squiggle)).toBe(0);
  const still = await squiggle.screenshot();
  await page.waitForTimeout(700);
  expect((await squiggle.screenshot()).equals(still)).toBe(true);

  // Scrolling away and back does not draw it again.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);
  await squiggle.scrollIntoViewIfNeeded();
  await expect(squiggle).toHaveAttribute("data-state", "drawn");
  expect(await animations(squiggle)).toBe(0);
});

test("squiggles keep their proportions on every page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["", "travel", "faq", "things-to-do"]) {
    await open(page, `/${route}`);
    const drawn = await page.locator(".squiggle:visible svg").evaluateAll((svgs) =>
      svgs.map((svg) => {
        const { a, d } = (svg as SVGSVGElement).getScreenCTM() ?? { a: 0, d: 1 };
        return { stretch: Math.abs(a / d - 1), width: svg.getBoundingClientRect().width };
      }),
    );
    expect(drawn.length).toBeGreaterThan(0);
    for (const { stretch, width } of drawn) {
      expect(stretch, "a squiggle is stretched").toBeLessThan(0.01);
      expect(width).toBeGreaterThan(20);
    }
  }
});

test("the squiggle between Friday and Saturday is midway between them", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/schedule");
  const space = await page.locator(".events .squiggle").evaluate((line) => {
    const box = line.getBoundingClientRect();
    const friday = line.previousElementSibling?.getBoundingClientRect();
    const saturday = line.nextElementSibling?.getBoundingClientRect();
    return { above: box.top - (friday?.bottom ?? 0), below: (saturday?.top ?? 0) - box.bottom };
  });
  expect(space.above).toBeGreaterThan(30);
  expect(Math.abs(space.above - space.below)).toBeLessThanOrEqual(1);
});

test("a line stands between Flight and Getting around, or lies between them on a phone", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/travel");
  const phone = testInfo.project.name === "mobile";
  await expect(page.locator(".columns__upright")).toBeVisible({ visible: !phone });
  await expect(page.locator(".columns__level")).toBeVisible({ visible: phone });
});

test("the tagline is written letter by letter in 1.4 seconds, once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  // Loading the pictures can take longer than the writing, so do not wait for them.
  await page.goto("/", { waitUntil: "commit" });
  const tagline = page.locator(".tagline");
  const pens = await tagline.evaluate((element) =>
    element
      .getAnimations({ subtree: true })
      .map((animation) => animation.effect?.getComputedTiming())
      .map((timing) => ({ start: Number(timing?.delay), end: Number(timing?.endTime) })),
  );
  const starts = pens.map(({ start }) => start);
  expect(starts.length).toBeGreaterThanOrEqual(15);
  expect(starts).toEqual(starts.toSorted((a, b) => a - b));
  expect(Math.max(...pens.map(({ end }) => end))).toBeCloseTo(1362.5, -1);

  await expect(tagline.locator("svg")).toHaveAttribute("data-state", "written", {
    timeout: 10_000,
  });
  await expect(tagline.locator("mask")).toHaveCount(0);
  expect(await animations(tagline)).toBe(0);
  await expect(tagline).toContainText("Meet us in Kansas?");
});

test("the flowers never move", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const [route, art] of [
    ["", ".hero__art"],
    ["faq", ".ground__art"],
    ["things-to-do", ".ground__art"],
  ] as const) {
    await open(page, `/${route}`);
    await expect(page.locator(art)).toBeVisible();
    expect(await animations(page.locator(art))).toBe(0);
  }
});

test("reduced motion shows the finished tagline and lines", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  await expect(page.locator(".tagline svg")).toHaveAttribute("data-state", "written");
  await open(page, "/travel");
  await expect(page.locator(".travel__divider")).toHaveAttribute("data-state", "drawn");
  expect(await animations(page.locator(".travel__divider"))).toBe(0);
});
