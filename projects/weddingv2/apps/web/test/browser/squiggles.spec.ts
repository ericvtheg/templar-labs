import { expect, type Locator, test } from "@playwright/test";

// Every animation in the element, running or finished.
const animations = (element: Locator) =>
  element.evaluate((node) => node.getAnimations({ subtree: true }).length);

const lines = {
  v10: "loops",
  v11: "brush",
  v12: "brush",
  v13: "flourish",
  v14: "flourish",
  v15: "flourish",
  v16: "flourish",
  v17: "flourish",
  v18: "flourish",
  v19: "flourish",
  v20: "flourish",
  v21: "flourish",
  v22: "flourish",
  v23: "flourish",
  v24: "flourish",
  v25: "flourish",
  v26: "flourish",
  v27: "flourish",
  v28: "flourish",
  v29: "flourish",
  v30: "flourish",
  v31: "flourish",
  v32: "flourish",
  v33: "flourish",
  v34: "flourish",
  v35: "flourish",
  v36: "flourish",
  v37: "flourish",
};

for (const [version, line] of Object.entries(lines)) {
  test(`${version}: a ${line} squiggle draws once and then stays still`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const { width = 1440 } = page.viewportSize() ?? {};
    await page.setViewportSize({ width, height: 260 });
    await page.goto(`/${version}/travel`);
    const squiggle = page.locator(".v8-divider");
    await expect(squiggle).toHaveAttribute("data-line", line);
    // The fonts change the height of the page, which would move the line out of view.
    await page.evaluate(() => document.fonts.ready);
    await expect(squiggle).toHaveAttribute("data-state", "waiting");

    await squiggle.scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 80));
    await expect(squiggle).toHaveAttribute("data-state", "drawing");
    await expect(squiggle).toHaveAttribute("data-state", "drawn", { timeout: 6000 });

    // Nothing is left that could move: no animation, and no mask over the ink.
    expect(await animations(squiggle)).toBe(0);
    await expect(squiggle.locator("mask")).toHaveCount(0);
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

  test(`${version}: squiggles keep their proportions on every page`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["travel", "faq", "things-to-do"]) {
      await page.goto(`/${version}/${route}`);
      await page.evaluate(() => document.fonts.ready);
      const drawn = await page.locator(".v10-squiggle:visible svg").evaluateAll((svgs) =>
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
}

test("the upright line stands between Flight and Getting around on a computer", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const version of Object.keys(lines)) {
    await page.goto(`/${version}/travel`);
    const box = await page.locator(".v8-columns__upright svg").boundingBox();
    expect(box?.height).toBeGreaterThan(200);
    await expect(page.locator(".v8-columns__upright svg")).toHaveCSS("visibility", "visible");
  }
});

for (const version of [
  "v12",
  "v13",
  "v14",
  "v15",
  "v16",
  "v17",
  "v18",
  "v19",
  "v20",
  "v21",
  "v22",
  "v23",
  "v24",
  "v25",
  "v26",
  "v27",
  "v28",
  "v29",
  "v30",
  "v31",
  "v32",
  "v33",
  "v34",
  "v35",
  "v36",
  "v37",
]) {
  test(`${version}: the tagline is written letter by letter, once`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    // Loading the pictures can take longer than the writing, so do not wait for them.
    await page.goto(`/${version}`, { waitUntil: "commit" });
    const tagline = page.locator(".v10-written");
    const svg = tagline.locator("svg");
    await expect(svg).toHaveAttribute("data-state", "writing");
    // Pens run one after another, so at any moment most letters are still to come.
    const starts = await tagline
      .locator(".v10-written__pen")
      .evaluateAll((pens) =>
        pens.map((pen) => Number.parseFloat(getComputedStyle(pen).animationDelay)),
      );
    expect(starts.length).toBeGreaterThanOrEqual(15);
    expect(starts).toEqual(starts.toSorted((a, b) => a - b));
    expect(new Set(starts).size).toBe(starts.length);

    await expect(svg).toHaveAttribute("data-state", "written", { timeout: 10_000 });
    await expect(tagline.locator("mask")).toHaveCount(0);
    expect(await animations(tagline)).toBe(0);
    await expect(tagline).toContainText("Meet us in Kansas?");
  });

  test(`${version}: reduced motion shows the finished tagline and lines`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/${version}`);
    await expect(page.locator(".v10-written svg")).toHaveAttribute("data-state", "written");
    await page.goto(`/${version}/travel`);
    await expect(page.locator(".v8-divider")).toHaveAttribute("data-state", "drawn");
    expect(await animations(page.locator(".v8-divider"))).toBe(0);
  });
}
