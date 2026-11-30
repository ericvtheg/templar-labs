import { expect, type Page, test } from "@playwright/test";

const routes = ["", "schedule", "travel", "stay", "faq", "things-to-do"];

const updatedNotes = [
  [
    "4 star hotel",
    "10 minute car ride to wedding venue",
    "Food & coffee options within walking distance",
    "Free airport shuttle",
    "Has a speakeasy bar in the basement",
    "Marriott Bonvoy Autograph Collection",
  ],
  [
    "3 star hotel",
    "10 minute car ride to wedding venue",
    "Food and bar options in walking distance",
    "More in the “nightlife” part of town",
    "Independent hotel in the historic Old Town nightlife part of town",
  ],
  [
    "3 star hotel",
    "6 minute car ride to wedding venue",
    "In the Delano district with food, coffee and breweries walking distance",
  ],
];

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("main")).toBeVisible();
}

/** The color most of the leaves in the FAQ drawing have, read from its pixels. */
function leaves(page: Page) {
  return page
    .locator(".v8-sway img")
    .first()
    .evaluate(async (node) => {
      const image = node as HTMLImageElement;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) {
        throw new Error("The browser cannot draw the image");
      }
      context.drawImage(image, 0, 0);
      const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
      let teal = 0;
      let lime = 0;
      for (let at = 0; at < data.length; at += 4) {
        const [red = 0, green = 0, blue = 0, alpha = 0] = data.subarray(at, at + 4);
        if (alpha > 150) {
          teal += Number(red < 60 && green > 60);
          lime += Number(red > 120 && red < 190 && green > 160 && blue < 90);
        }
      }
      return teal > 100 * lime ? "teal" : lime > 100 * teal ? "lime" : `${teal} teal, ${lime} lime`;
    });
}

/** The space under each hotel's address, before its description. */
function hotelGaps(page: Page) {
  return page.locator(".v10-hotel").evaluateAll((hotels) =>
    hotels.map((hotel) => {
      const address = hotel.querySelector(".v7-hotel__address");
      const notes = hotel.querySelector(".v10-hotel__notes");
      if (!(address && notes)) {
        throw new Error("A hotel is missing its address or its description");
      }
      return notes.getBoundingClientRect().top - address.getBoundingClientRect().bottom;
    }),
  );
}

for (const version of ["v10", "v11", "v12", "v13", "v14", "v15", "v16", "v17"]) {
  const updated = version !== "v10";
  const textOnly = ["v12", "v13", "v14", "v15", "v16", "v17"].includes(version);
  const latest = ["v14", "v15", "v16", "v17"].includes(version);

  test(`${version}: Emma's PDF and notes, on every page`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.emulateMedia({ reducedMotion: "reduce" });

    for (const route of routes) {
      await open(page, `/${version}/${route}`);
      const main = page.locator("main");

      if (route === "" || route === "schedule") {
        await expect(main).toContainText("There’s no pressure to attend");
        await expect(main).toContainText("Botanica, The Wichita Gardens");
        await expect(main).not.toContainText("5:00 PM");
        await expect(main).not.toContainText("parking lot");
        await expect(page.locator(".v7-events .v10-squiggle")).toHaveCount(latest ? 1 : 0);
      }
      if (route === "") {
        // Emma asked for no photo placeholders.
        await expect(main).not.toContainText("goes here");
      }
      if (route === "travel" || route === "stay") {
        await expect(page.getByRole("heading", { name: "Hotels", exact: true })).toBeVisible();
        await expect(page.locator(".v10-hotel__name")).toHaveText([
          "Ambassador Hotel Wichita, Autograph Collection",
          "Hotel At Old Town",
          "Home2 Suites by Hilton Wichita Downtown Delano",
        ]);
        if (updated) {
          for (const [index, notes] of updatedNotes.entries()) {
            await expect(page.locator(".v10-hotel").nth(index).locator("ul > li")).toHaveText(
              notes,
            );
          }
        } else {
          await expect(main).toContainText("Has a fun speakeasy bar in the basement");
        }
        await expect(page.locator(".v10-hotel__intro")).toHaveText([
          "If you want a luxury boutique hotel in the heart of Downtown:",
          "If you want to be near nightlife & the historic Old Town:",
          latest
            ? "If you want ease and accessibility in the Delano District:"
            : "For the traveler who wants ease and accessibility in the Delano District:",
        ]);
        await expect(page.locator(".v15-notes")).toHaveCount(version === "v15" ? 3 : 0);
        await expect(page.locator(".v16-notes")).toHaveCount(version === "v16" ? 3 : 0);
        // No booking links exist yet, so none may be invented.
        await expect(page.locator(".v7-hotel__book a[href]")).toHaveCount(0);
        await expect(page.locator(".v10-button")).toHaveText([/^Book/, /^Book/, /^Book/]);
        for (const gap of await hotelGaps(page)) {
          expect(gap).toBeGreaterThanOrEqual(updated ? 32 : 8);
        }
      }
      if (route === "faq") {
        expect(await leaves(page)).toBe(latest ? "lime" : "teal");
        const questions = page.locator(".v7-faq__item button");
        await expect(questions).toHaveCount(9);
        await expect(questions.first()).toHaveText("What is the dress code?");
        const grass = page.getByText("on grass so plan your shoes accordingly!");
        await expect(page.locator(".v7-faq__answer")).toHaveCount(1);
        await expect(grass).toHaveCount(version === "v17" ? 1 : 0);
        await page.getByRole("button", { name: /indoor or outdoors/ }).click();
        await expect(page.locator(".v7-faq__answer")).toHaveCount(1);
        await expect(page.locator(".v7-faq__answer")).toContainText("move everything indoors.");
        await expect(grass).toHaveCount(version === "v17" ? 0 : 1);
        await page.getByRole("button", { name: "Is there an open bar?", exact: true }).click();
        await expect(page.getByText("Yes, girl!", { exact: true })).toBeVisible();
      }
      if (route === "things-to-do") {
        await expect(page.locator(".v8-thing")).toHaveCount(4);
        await expect(page.locator(".v7-food > li")).toHaveCount(3);
        await expect(page.locator(".v8-thing img")).toHaveCount(textOnly ? 0 : 3);
      }

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${version}/${route} scrolls sideways`).toBeLessThanOrEqual(1);

      for (const image of await page.locator("main img").all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth))
          .toBeGreaterThan(0);
      }
    }
    expect(errors).toEqual([]);
  });

  test(`${version}: each hotel's introduction is on one line`, async ({ page }) => {
    const { width = 1440 } = page.viewportSize() ?? {};
    for (const size of width < 600 ? [320, 360, 390, 430] : [768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width: size, height: 800 });
      await open(page, `/${version}/travel`);
      const lines = await page.locator(".v10-hotel__intro").evaluateAll((intros) =>
        intros.map((intro) => {
          const range = document.createRange();
          range.selectNodeContents(intro);
          const { left, right } = range.getBoundingClientRect();
          return {
            count: range.getClientRects().length,
            fits: left >= 0 && right <= document.documentElement.clientWidth,
          };
        }),
      );
      expect(lines, `at ${size}px`).toEqual(
        Array.from({ length: 3 }, () => ({ count: 1, fits: true })),
      );
    }
  });
}

for (const version of ["v12", "v13", "v14", "v15", "v16", "v17"]) {
  for (const route of ["faq", "things-to-do"]) {
    test(`${version}/${route}: the flowers are at the bottom of the page`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await open(page, `/${version}/${route}`);
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      const place = () =>
        page.locator(".v10-ground__art").evaluate((art) => {
          const box = art.getBoundingClientRect();
          return {
            left: box.left,
            below: document.documentElement.scrollHeight - window.scrollY - box.bottom,
          };
        });
      await expect.poll(async () => Math.abs((await place()).below)).toBeLessThanOrEqual(1);
      // The drawing is cut off on the left, so it has to start outside the window.
      expect((await place()).left).toBeLessThan(0);
    });
  }
}

test("every version and the first website can be opened from the list", async ({ page }) => {
  await open(page, "/");
  for (let number = 1; number <= 17; number += 1) {
    await expect(page.locator(`a.index__card[href="/v${number}"]`)).toHaveCount(1);
  }
  await expect(page.locator('a[href="https://emmaand.ericventor.com"]')).toBeVisible();
});

test("the menu works in the newest version", async ({ page }, testInfo) => {
  await open(page, "/v17");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Menu", exact: true }).click();
  }
  await page.getByRole("link", { name: "Travel", exact: true }).click();
  await expect(page).toHaveURL(/\/v17\/travel$/);
});

test("v8 and v9 are as Emma last saw them", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const version of ["v8", "v9"]) {
    await open(page, `/${version}/travel`);
    await expect(page.locator("main")).toContainText("Hilton Garden Inn");
    await expect(page.locator("main")).not.toContainText("Home2 Suites");
    await expect(page.locator(".v8-squiggle > span")).not.toHaveCount(0);
    await open(page, `/${version}/schedule`);
    await expect(page.locator("main")).toContainText("5:00 PM - 10:30 PM");
  }
});
