// Emma's notes on version 13, which are versions 14 to 16, and the ones after, 17 to 20.

import { expect, type Page, test } from "@playwright/test";

const open = async (page: Page, path: string) => {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("main")).toBeVisible();
};

/** When the pen that writes the tagline lifts for the last time, in milliseconds. */
const written = async (page: Page, version: string) => {
  // Loading the pictures can take longer than the writing, so do not wait for them.
  await page.goto(`/${version}`, { waitUntil: "commit" });
  return page
    .locator(".v10-written")
    .evaluate((tagline) =>
      Math.max(
        ...tagline
          .getAnimations({ subtree: true })
          .map((animation) => Number(animation.effect?.getComputedTiming().endTime)),
      ),
    );
};

test("13 is written in 5.5 seconds, 14 to 17 in half of that, and 18 to 20 in half again", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  expect(await written(page, "v13")).toBeCloseTo(5450, -1);
  for (const version of ["v14", "v15", "v16", "v17"]) {
    expect(await written(page, version)).toBeCloseTo(2725, -1);
  }
  for (const version of ["v18", "v19", "v20"]) {
    expect(await written(page, version)).toBeCloseTo(1362.5, -1);
  }
});

for (const version of ["v14", "v15", "v16", "v17", "v18", "v19", "v20"]) {
  test(`${version}: the flowers on the homepage do not move`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page, `/${version}`);
    const bouquet = page.locator(".v7-hero__art");
    await expect(bouquet).toBeVisible();
    expect(await bouquet.evaluate((art) => art.getAnimations({ subtree: true }).length)).toBe(0);
    await expect(page.locator(".v8-sway, .v8-bloom")).toHaveCount(0);

    for (const route of ["faq", "things-to-do"]) {
      await open(page, `/${version}/${route}`);
      const art = page.locator(".v10-ground__art");
      await expect(art).toBeVisible();
      const moving = await art.evaluate((el) => el.getAnimations({ subtree: true }).length);
      if (["v17", "v18", "v19", "v20"].includes(version)) {
        expect(moving).toBe(0);
        await expect(page.locator(".v8-sway__moving, .v8-grow")).toHaveCount(0);
      } else {
        expect(moving).toBeGreaterThan(0);
      }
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

for (const version of ["v15", "v19"]) {
  test(`${version}: every line under every hotel has a bullet, and they line up`, async ({
    page,
  }) => {
    const { width = 1440 } = page.viewportSize() ?? {};
    for (const size of width < 600 ? [320, 390] : [768, 1440]) {
      await page.setViewportSize({ width: size, height: 800 });
      await open(page, `/${version}/travel`);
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
      expect(
        lines.every(({ dot, fits, left }) => dot === "5px 5px true" && fits && left >= 0),
      ).toBe(true);
    }
  });
}

for (const [version, without] of [
  ["v16", "v14"],
  ["v20", "v18"],
] as const) {
  test(`${version}: the lines under each hotel break as in ${without}, with a bullet in front`, async ({
    page,
  }) => {
    const lines = (id: string) =>
      open(page, `/${id}/travel`).then(() =>
        page.locator(".v10-hotel__notes > li").evaluateAll((items) =>
          items.map((item) => {
            const range = document.createRange();
            range.selectNodeContents(item);
            return {
              height: item.getBoundingClientRect().height,
              fits: range.getBoundingClientRect().right <= document.documentElement.clientWidth,
              dot: getComputedStyle(item, "::before").width,
              align: getComputedStyle(item).textAlign,
            };
          }),
        ),
      );
    const plain = await lines(without);
    expect(plain).toHaveLength(14);
    expect(await lines(version)).toEqual(plain.map((line) => ({ ...line, dot: "5px" })));
  });
}

test("17: the flowers on the FAQ and Things to Do are where they are in 14", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of ["faq", "things-to-do"]) {
    const boxes = [];
    for (const version of ["v14", "v17"]) {
      await open(page, `/${version}/${route}`);
      await page.evaluate(() =>
        Promise.all([...document.images].map((image) => image.decode().catch(() => undefined))),
      );
      const box = await page.locator(".v10-ground__art").boundingBox();
      boxes.push([box?.x, box?.width, box?.height]);
    }
    expect(boxes[1]).toEqual(boxes[0]);
  }
});
