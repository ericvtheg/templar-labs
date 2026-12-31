import { existsSync } from "node:fs";
import process from "node:process";
import { expect, type Page, test } from "@playwright/test";
import { open, routes, widths } from "./open.ts";

const titles: Record<string, string> = {
  "": "Eric & Emma · September 25, 2027",
  schedule: "The Schedule · Eric & Emma",
  travel: "Travel · Eric & Emma",
  stay: "Where to Stay · Eric & Emma",
  faq: "Frequently Asked Questions · Eric & Emma",
  "things-to-do": "Things to Do · Eric & Emma",
  registry: "Registry · Eric & Emma",
};

for (const route of routes) {
  test(`/${route}: loads, names its tab, shows its pictures and never scrolls sideways`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, `/${route}`);
    await expect(page).toHaveTitle(titles[route] ?? "");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

    for (const image of await page.locator("main img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
    }
    for (const width of widths(page)) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `at ${width}px`).toBeLessThanOrEqual(1);
    }
    expect(errors).toEqual([]);
  });
}

// The photo is not in git, so a build on a machine without it shows the letter alone.
// The live site always has it.
const hasPhoto =
  // biome-ignore lint/style/noProcessEnv: Acceptance may target the deployed site.
  // biome-ignore lint/complexity/useLiteralKeys: Keep index-signature access compatible with strict TypeScript.
  Boolean(process.env["WEDDING_BASE_URL"]) ||
  existsSync(new URL("../../src/assets/photos/home.webp", import.meta.url));

test("the homepage has the photo beside the letter, or above it on a phone", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/");
  const photo = page.getByRole("img", { name: /^Eric and Emma smiling/ });
  const letter = page.locator(".letter__text img");
  await expect(letter).toBeVisible();
  if (!hasPhoto) {
    await expect(photo).toHaveCount(0);
    await expect(page.locator(".letter--alone")).toHaveCount(1);
    return;
  }

  for (const width of widths(page)) {
    await page.setViewportSize({ width, height: 800 });
    const picture = await photo.boundingBox();
    const words = await letter.boundingBox();
    if (!(picture && words)) {
      throw new Error("The photo or the letter is not on the page");
    }
    // Its own shape, never cropped or stretched by the page.
    expect(picture.width / picture.height, `at ${width}px`).toBeCloseTo(4 / 5, 2);
    if (width > 860) {
      expect(picture.x + picture.width, `at ${width}px`).toBeLessThan(words.x);
    } else {
      expect(picture.y + picture.height, `at ${width}px`).toBeLessThan(words.y);
      expect(picture.width).toBeLessThanOrEqual(520);
      expect(Math.abs(picture.x + picture.width / 2 - width / 2)).toBeLessThanOrEqual(1);
    }
  }
});

test("the homepage and the Schedule have both days", async ({ page }) => {
  for (const route of ["", "schedule"]) {
    await open(page, `/${route}`);
    const [friday, saturday] = [page.locator(".event").first(), page.locator(".event").last()];
    await expect(friday).toContainText("Welcome Party");
    await expect(friday).toContainText("There’s no pressure to attend");
    await expect(saturday.locator(".event__line")).toHaveText([
      "Wedding Day",
      "Ceremony & Reception",
      "Botanica, The Wichita Gardens",
      "701 Amidon St, Wichita, KS 67203",
    ]);
    await expect(page.locator(".event")).toHaveCount(2);
  }
  await open(page, "/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Eric & Emma");
});

test("the menu opens every page", async ({ page }, testInfo) => {
  await open(page, "/");
  const phone = testInfo.project.name === "mobile";
  for (const [name, path] of [
    ["Schedule", "/schedule"],
    ["Travel", "/travel"],
    ["FAQ", "/faq"],
    ["Things to Do", "/things-to-do"],
    ["Registry", "/registry"],
    ["Home", "/"],
  ] as const) {
    if (phone) {
      await page.getByRole("button", { name: "Menu", exact: true }).click();
    }
    const links = page.getByRole("navigation", { name: "Main" }).getByRole("link");
    await expect(links).toHaveText([
      "Home",
      "Schedule",
      "Travel",
      "FAQ",
      "Things to Do",
      "Registry",
    ]);
    await links.filter({ hasText: new RegExp(`^${name}$`) }).click();
    await expect(page).toHaveURL((url) => url.pathname === path);
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
});

test("links to the 37 review versions open the same page of the site", async ({ page }) => {
  for (const [old, now] of [
    ["/v37", "/"],
    ["/v1/", "/"],
    ["/v35/travel", "/travel"],
    ["/v22/stay", "/stay"],
    ["/v3/things-to-do", "/things-to-do"],
    ["/v36/registry", "/registry"],
  ] as const) {
    await open(page, old);
    await expect(page).toHaveURL((url) => url.pathname === now);
    await expect(page).toHaveTitle(titles[now.slice(1)] ?? "");
  }
  // The pill that switched between them is gone.
  await expect(page.getByRole("navigation", { name: "Design versions" })).toHaveCount(0);
});

test("an address that does not exist says so, and leads home", async ({ page }) => {
  for (const path of ["/nowhere", "/v37/nowhere", "/old/travel"]) {
    await open(page, path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Lost in the garden");
  }
  await page.getByRole("link", { name: "Back to the homepage" }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/");
});

test("Travel has the three hotels, each with its notes, link and date to book by", async ({
  page,
}) => {
  await open(page, "/travel");
  await expect(page.locator(".hotel__name")).toHaveText([
    "Ambassador Hotel Wichita Autograph Collection - Marriott",
    "Hotel At Old Town",
    "Home2 Suites by Hilton Wichita Downtown Delano",
  ]);
  for (const [index, count] of [5, 5, 4].entries()) {
    const hotel = page.locator(".hotel").nth(index);
    await expect(hotel.locator(".hotel__notes > li")).toHaveCount(count);
    await expect(hotel.locator(".hotel__book")).toHaveText(/^Book at .*Must book by 8\/23\/27$/);
  }
});

test("each Book button and address opens in a new tab", async ({ page, context }) => {
  // The other sites are not part of this test, so nothing is sent to them.
  await context.route(/marriott\.com|travelclick\.com|hilton\.com|google\.com/, (route) =>
    route.fulfill({ contentType: "text/html", body: "<title>elsewhere</title>" }),
  );
  await open(page, "/travel");
  const links = page.locator(".hotel__address, .button");
  await expect(links).toHaveCount(6);
  for (const link of await links.all()) {
    const opened = context.waitForEvent("page");
    await link.click();
    const tab = await opened;
    await tab.waitForURL((await link.getAttribute("href")) ?? "");
    await tab.close();
  }
  await expect(page).toHaveURL(/\/travel$/);
});

test("/stay opens Travel at the hotels", async ({ page }) => {
  await open(page, "/stay");
  await expect
    .poll(() => page.locator(".stay").evaluate((el) => Math.abs(el.getBoundingClientRect().top)))
    .toBeLessThan(120);
});

/** The lines of text in each element, and whether they fit the window. */
const measure = (page: Page, selector: string) =>
  page.locator(selector).evaluateAll((elements) =>
    elements.map((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const { left, right } = range.getBoundingClientRect();
      return {
        lines: new Set([...range.getClientRects()].map((box) => Math.round(box.top))).size,
        fits: left >= 0 && right <= document.documentElement.clientWidth,
      };
    }),
  );

test("each hotel's introduction is on one line, and nothing above the hotels is cut off", async ({
  page,
}) => {
  await open(page, "/travel");
  for (const width of widths(page)) {
    await page.setViewportSize({ width, height: 800 });
    expect(await measure(page, ".hotel__intro"), `at ${width}px`).toEqual(
      Array.from({ length: 3 }, () => ({ lines: 1, fits: true })),
    );
    const sentences = await measure(page, ".stay__intro > span");
    expect(
      sentences.every(({ fits }) => fits),
      `at ${width}px`,
    ).toBe(true);
    // The second sentence starts on its own line.
    const [first, second] = await page
      .locator(".stay__intro > span")
      .evaluateAll((spans) => spans.map((span) => span.getBoundingClientRect()));
    expect(second?.top).toBeGreaterThanOrEqual(first?.bottom ?? Number.POSITIVE_INFINITY);
  }
});

test("the FAQ is in Emma's order, closed, and opens one answer at a time", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "/faq");
  const questions = page.locator(".faq__item button");
  await expect(questions).toHaveText([
    "What is the dress code?",
    "How do I RSVP?",
    "Are plus ones allowed?",
    "Are kids invited?",
    "Is the wedding indoors or outdoors?",
    "What is the weather like in Kansas?",
    "How do I get to Wichita, Kansas?",
    "Are there hotel room blocks?",
    "Do I need a rental car in Wichita?",
    "Is there parking at the wedding venue?",
    "What is Wichita like? Is this going to be in the middle of nowhere?",
    "Is there an open bar?",
  ]);
  const answers = page.locator(".faq__answer");
  await expect(answers).toHaveCount(0);

  await questions.first().click();
  await expect(answers.locator("strong")).toHaveText(["Elevated Cocktail Attire"]);
  const pictures = answers.getByRole("img", { name: /^Examples of outfits/ });
  await expect(pictures).toHaveCount(2);
  for (const picture of await pictures.all()) {
    await expect
      .poll(() => picture.evaluate((image) => (image as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }

  await page.getByRole("button", { name: "Is there an open bar?" }).click();
  await expect(answers).toHaveCount(1);
  await expect(answers).toHaveText("Yes, girl!");
  await page.getByRole("button", { name: "Is there an open bar?" }).click();
  await expect(answers).toHaveCount(0);
});

test("Things to Do has the activities and the food", async ({ page }) => {
  await open(page, "/things-to-do");
  await expect(page.locator(".thing h2")).toHaveText([
    "Shop at Dead Center Vintage",
    "Go for a walk at Chisholm Creek Park",
    "Shop at Watermark Books",
    "Visit Cowtown",
  ]);
  await expect(page.locator(".food > li")).toHaveCount(3);
});

for (const route of ["faq", "things-to-do"]) {
  test(`/${route}: the flowers grow out of the bottom left corner`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, `/${route}`);
    const art = page.locator(".ground__art");
    await art.locator("img").evaluate((image) => (image as HTMLImageElement).decode());
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const place = () =>
      art.evaluate((element) => {
        const box = element.getBoundingClientRect();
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
