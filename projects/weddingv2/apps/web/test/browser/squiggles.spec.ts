import { expect, test } from "@playwright/test";

// Animated insets retain percentage units; reduced-motion insets use pixels.
const fullyRevealed = /^inset\(0px(?: 0(?:px|%)){0,3}\)$/;

for (const version of ["v8", "v9"]) {
  test(`${version}: brush waves reveal once and stay still`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const width = page.viewportSize()?.width ?? 1440;
    await page.setViewportSize({ width, height: 260 });
    await page.goto(`/${version}/travel`);
    const divider = page.locator(".v8-divider");
    const wave = divider.locator("svg");
    const ink = wave.locator("path");
    await expect(ink).toHaveCount(1);
    // A filled, tapered brush silhouette, not a thin stroked line with loops.
    await expect(ink).toHaveAttribute("d", /Z$/);
    await expect(ink).not.toHaveCSS("fill", "none");
    await expect(ink).toHaveCSS("stroke", "none");
    await expect(divider).not.toHaveAttribute("data-in", "true");
    await expect(wave).toHaveCSS("clip-path", "inset(0px 100% 0px 0px)");
    await divider.scrollIntoViewIfNeeded();
    await expect(divider).toHaveAttribute("data-in", "true");
    await expect
      .poll(() =>
        wave.evaluate((node) => node.getAnimations().some((a) => a.playState === "running")),
      )
      .toBe(true);
    await expect(wave).toHaveCSS("clip-path", fullyRevealed);
    const state = () =>
      wave.evaluate((node) => {
        const style = getComputedStyle(node);
        return {
          path: node.querySelector("path")?.getAttribute("d"),
          transform: style.transform,
          clip: style.clipPath,
          running: node.getAnimations().filter((a) => a.playState === "running").length,
          iterations: node.getAnimations().map((a) => a.effect?.getTiming().iterations),
        };
      });
    const settled = await state();
    expect(settled.running).toBe(0);
    expect(settled.iterations).toEqual([1]);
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
    const wave = page.locator(".v8-divider svg");
    await expect(wave.locator("path")).toHaveCount(1);
    await expect(wave).toHaveCSS("clip-path", fullyRevealed);
    expect(await wave.evaluate((node) => node.getAnimations().length)).toBe(0);
    await expect(wave).toHaveCSS("animation-name", "none");
    const upright = page.locator(".v8-columns__upright");
    if ((page.viewportSize()?.width ?? 0) > 860) {
      await expect(upright).toBeVisible();
      await expect(upright.locator("svg")).toHaveAttribute("viewBox", "0 0 48 620");
      await expect(upright.locator("svg")).toHaveCSS("clip-path", fullyRevealed);
    }
  });
}
