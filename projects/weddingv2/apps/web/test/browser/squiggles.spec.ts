import { expect, test } from "@playwright/test";

for (const version of ["v8", "v9"]) {
  test(`${version}: looping squiggles draw once and stay still`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const width = page.viewportSize()?.width ?? 1440;
    await page.setViewportSize({ width, height: 260 });
    await page.goto(`/${version}/travel`);
    const divider = page.locator(".v8-divider");
    const path = divider.locator("svg path");
    await expect(path).toHaveCount(1);
    // Non-scaling strokes break normalized dash length when this SVG stretches.
    await expect(path).toHaveCSS("vector-effect", "none");
    await expect(divider).not.toHaveAttribute("data-in", "true");
    await expect(path).toHaveCSS("stroke-dashoffset", "1px");
    await divider.scrollIntoViewIfNeeded();
    await expect(divider).toHaveAttribute("data-in", "true");
    await expect
      .poll(() =>
        path.evaluate((node) => node.getAnimations().some((a) => a.playState === "running")),
      )
      .toBe(true);
    await expect(path).toHaveCSS("stroke-dashoffset", "0px");
    const state = () =>
      path.evaluate((node) => {
        const style = getComputedStyle(node);
        return {
          path: node.getAttribute("d"),
          transform: style.transform,
          dash: style.strokeDashoffset,
          running: node.getAnimations().filter((a) => a.playState === "running").length,
          iterations: node.getAnimations().map((a) => a.effect?.getTiming().iterations),
        };
      });
    const settled = await state();
    expect(settled.running).toBe(0);
    expect(settled.iterations.every((n) => n === 1)).toBe(true);
    expect(settled.path?.match(/C/g)?.length).toBeGreaterThanOrEqual(12);
    await page.waitForTimeout(600);
    expect(await state()).toEqual(settled);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(150);
    await divider.scrollIntoViewIfNeeded();
    expect(await state()).toEqual(settled);
  });

  test(`${version}: reduced motion shows complete still lines`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/${version}/travel`);
    const path = page.locator(".v8-divider svg path");
    await expect(path).toHaveCount(1);
    await expect(path).toHaveCSS("stroke-dashoffset", "0px");
    expect(await path.evaluate((node) => node.getAnimations().length)).toBe(0);
    await expect(path).toHaveCSS("animation-name", "none");
    const upright = page.locator(".v8-columns__upright");
    if ((page.viewportSize()?.width ?? 0) > 860) {
      await expect(upright).toBeVisible();
      await expect(upright.locator("svg")).toHaveAttribute("viewBox", "0 0 48 620");
      await expect(upright.locator("path")).toHaveCSS("stroke-dashoffset", "0px");
    }
  });
}
