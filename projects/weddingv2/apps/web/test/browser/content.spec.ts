import { expect, test } from "@playwright/test";

for (const version of ["v8", "v9"]) {
  test(`${version}: PDF information, navigation and layouts`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(message.text());
      }
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["", "schedule", "travel", "stay", "faq", "things-to-do"]) {
      await page.goto(`/${version}/${route}`);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("main")).toBeVisible();
      if (route === "" || route === "schedule") {
        await expect(
          page.getByText("There’s no pressure to attend", { exact: false }),
        ).toBeVisible();
        await expect(
          page.getByText("Botanica, The Wichita Gardens", { exact: true }),
        ).toBeVisible();
        await expect(page.locator("main")).not.toContainText("5:00 PM");
        await expect(page.locator("main")).not.toContainText("4:45 PM");
        await expect(page.locator("main")).not.toContainText("large parking lot");
      }
      if (route === "travel" || route === "stay") {
        await expect(page.getByRole("heading", { name: "Hotels", exact: true })).toBeVisible();
        await expect(page.locator(".v8-hotel__name")).toHaveText([
          "Ambassador Hotel Wichita, Autograph Collection",
          "Hotel At Old Town",
          "Home2 Suites by Hilton Wichita Downtown Delano",
        ]);
        await expect(page.locator(".v8-hotel__intro")).toHaveCount(3);
        const hotels = page.locator(".v7-hotel");
        await expect(hotels.nth(0).locator("ul > li")).toHaveText([
          "4 star hotel",
          "10 minute car ride to wedding venue",
          "Food & coffee options within walking distance",
          "Free airport shuttle",
          "Has a speakeasy bar in the basement",
          "Marriott Bonvoy Autograph Collection",
        ]);
        await expect(hotels.nth(1).locator("ul > li")).toHaveText([
          "3 star hotel",
          "10 minute car ride to wedding venue",
          "Food and bar options in walking distance",
          "More in the “nightlife” part of town",
          "Independent hotel in the historic Old Town nightlife part of town",
        ]);
        await expect(hotels.nth(2).locator("ul > li")).toHaveText([
          "3 star hotel",
          "6 minute car ride to wedding venue",
          "In the Delano district with food, coffee and breweries walking distance",
        ]);
        await expect(
          page.getByText("200 N Sycamore St, Wichita, KS 67203", { exact: true }),
        ).toBeVisible();
        await expect(page.locator(".v7-hotel__book")).toHaveCount(3);
        for (const book of await page.locator(".v7-hotel__book").all()) {
          await expect(book).toContainText(/coming soon/i);
          await expect(book.locator("a[href]")).toHaveCount(0);
        }
        const spacing = await page.locator(".v7-hotel__address").evaluateAll((addresses) =>
          addresses.map((address) => {
            const notes = address.nextElementSibling;
            if (!notes) {
              throw new Error("Missing hotel details list");
            }
            return notes.getBoundingClientRect().top - address.getBoundingClientRect().bottom;
          }),
        );
        expect(spacing).toHaveLength(3);
        for (const gap of spacing) {
          expect(
            gap,
            "The hotel details need breathing room below the address",
          ).toBeGreaterThanOrEqual(28);
        }
        const rects = await page.locator(".v7-hotel").evaluateAll((els) =>
          els.map((el) => {
            const { top, bottom } = el.getBoundingClientRect();
            return { top, bottom };
          }),
        );
        for (let i = 1; i < rects.length; i++) {
          expect(rects[i]?.top).toBeGreaterThan(rects[i - 1]?.bottom ?? 0);
        }
      }
      if (route === "faq") {
        const questions = page.locator(".v7-faq__item button");
        await expect(questions).toHaveCount(9);
        await expect(questions.first()).toHaveText("What is the dress code?");
        await page.getByRole("button", { name: "Is there an open bar?", exact: true }).click();
        await expect(page.getByText("Yes, girl!", { exact: true })).toBeVisible();
        await page
          .getByRole("button", { name: "Do I need a rental car in Wichita?", exact: true })
          .click();
        await expect(
          page.getByText(/Some downtown hotels offer a free airport shuttle/),
        ).toBeVisible();
      }
      if (route === "things-to-do") {
        await expect(page.locator(".v8-thing")).toHaveCount(4);
        await expect(page.getByText(/Our matron of honor, Kenzie/)).toBeVisible();
        await expect(page.locator(".v7-food > li")).toHaveCount(3);
      }
      const geometry = await page.evaluate(() => ({
        width: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(geometry.content, `${version}/${route}: horizontal overflow`).toBeLessThanOrEqual(
        geometry.width + 1,
      );
      // Trigger lazy images before checking that assets really loaded.
      for (const image of await page.locator("main img").all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth))
          .toBeGreaterThan(0);
      }
      await page.screenshot({
        path: testInfo.outputPath(`${route || "home"}.png`),
        fullPage: true,
      });
    }
    // Exercise the actual menu instead of checking deep links alone.
    if (testInfo.project.name === "mobile") {
      await page.getByRole("button", { name: "Menu", exact: true }).click();
    }
    await page.getByRole("link", { name: "Travel", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${version}/travel$`));
    expect(errors).toEqual([]);
  });
}
