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

// Emma's notes on 17.
const linkedNotes = [
  updatedNotes[0]?.slice(0, -1) ?? [],
  updatedNotes[1] ?? [],
  [...(updatedNotes[2] ?? []), "Each suite has an in-room kitchen"],
];

const linkedVersions = [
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
];

/** Where each Book button goes. Home2's link arrived after 28. */
const bookingLinks = [
  "https://www.marriott.com/event-reservations/reservation-link.mi?id=1792681341647&key=GRP&app=resvlink&_p=c11337dc9a027af9e40386",
  "https://bookings.travelclick.com/12558?groupID=5531299#/guestsandrooms",
];
const allBookingLinks = [
  ...bookingLinks,
  "https://www.hilton.com/en/attend-my-event/eric-and-emma-wedding-block/",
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

for (const version of ["v10", "v11", "v12", "v13", "v14", "v15", "v16", "v17", ...linkedVersions]) {
  const updated = version !== "v10";
  const textOnly = !["v10", "v11"].includes(version);
  const linked = linkedVersions.includes(version);
  const latest = linked || ["v14", "v15", "v16", "v17"].includes(version);
  const grassInDressCode = version === "v17" || linked;
  const since21 = Number(version.slice(1)) >= 21;
  const since23 = Number(version.slice(1)) >= 23;
  const since26 = Number(version.slice(1)) >= 26;
  const since29 = Number(version.slice(1)) >= 29;
  const since32 = Number(version.slice(1)) >= 32;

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
        await expect(page.getByRole("heading", { level: 1 })).toHaveText(
          since21 ? "Eric & Emma" : "Emma & Eric",
        );
        // Emma asked for no photo placeholders.
        await expect(main).not.toContainText("goes here");
      }
      if (route === "travel" || route === "stay") {
        await expect(page.getByRole("heading", { name: "Hotels", exact: true })).toBeVisible();
        await expect(page.locator(".v10-hotel__name")).toHaveText([
          linked
            ? "Ambassador Hotel Wichita Autograph Collection - Marriott"
            : "Ambassador Hotel Wichita, Autograph Collection",
          "Hotel At Old Town",
          "Home2 Suites by Hilton Wichita Downtown Delano",
        ]);
        if (updated) {
          for (const [index, notes] of (linked ? linkedNotes : updatedNotes).entries()) {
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
        const bullets = {
          v15: "v15",
          v16: "v16",
          v19: "v15",
          v20: "v16",
          v21: "v16",
          v22: "v16",
          v23: "v16",
          v24: "v16",
          v25: "v16",
          v26: "v16",
          v27: "v16",
          v28: "v16",
          v29: "v16",
          v30: "v16",
          v31: "v16",
          v32: "v16",
          v33: "v16",
          v34: "v16",
          v35: "v16",
          v36: "v16",
          v37: "v16",
        }[version];
        await expect(page.locator(".v15-notes")).toHaveCount(bullets === "v15" ? 3 : 0);
        await expect(page.locator(".v16-notes")).toHaveCount(bullets === "v16" ? 3 : 0);
        // Every link is one the hotel sent. A hotel without one says it is coming.
        expect(
          await page
            .locator(".v7-hotel__book a")
            .evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
        ).toEqual(since29 ? allBookingLinks : linked ? bookingLinks : []);
        await expect(page.getByText("Booking link coming soon")).toHaveCount(
          since29 ? 0 : linked ? 1 : 3,
        );
        await expect(page.locator(".v26-book-by")).toHaveCount(since26 ? 3 : 0);
        await expect(page.locator(".v10-button")).toHaveText([/^Book/, /^Book/, /^Book/]);
        for (const gap of await hotelGaps(page)) {
          expect(gap).toBeGreaterThanOrEqual(updated ? 32 : 8);
        }
      }
      if (route === "faq") {
        expect(await leaves(page)).toBe(latest ? "lime" : "teal");
        const questions = page.locator(".v7-faq__item button");
        await expect(questions).toHaveCount(since32 ? 12 : since23 ? 11 : since21 ? 10 : 9);
        await expect(page.getByRole("button", { name: "How do I RSVP?" })).toHaveCount(
          since21 ? 1 : 0,
        );
        await expect(page.getByRole("button", { name: /parking/ })).toHaveCount(since23 ? 1 : 0);
        await expect(questions.first()).toHaveText("What is the dress code?");
        const ending = linked ? "accordingly." : "accordingly!";
        const grass = page.getByText(
          since23
            ? "on grass, and parts of the reception will be on cobblestone, so please plan your footwear accordingly."
            : `on grass so plan your shoes ${ending}`,
        );
        // From 32 on, every answer is closed until its question is clicked.
        await expect(page.locator(".v7-faq__answer")).toHaveCount(since32 ? 0 : 1);
        if (since32) {
          await questions.first().click();
          await expect(page.locator(".v7-faq__answer")).toHaveCount(1);
        }
        await expect(grass).toHaveCount(grassInDressCode ? 1 : 0);
        await page.getByRole("button", { name: /indoors? or outdoors/ }).click();
        await expect(page.locator(".v7-faq__answer")).toHaveCount(1);
        await expect(page.locator(".v7-faq__answer")).toContainText("move everything indoors.");
        await expect(grass).toHaveCount(grassInDressCode ? 0 : 1);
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

for (const version of ["v12", "v13", "v14", "v15", "v16", "v17", ...linkedVersions]) {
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
  for (let number = 1; number <= 37; number += 1) {
    await expect(page.locator(`a.index__card[href="/v${number}"]`)).toHaveCount(1);
  }
  await expect(page.locator('a[href="https://emmaand.ericventor.com"]')).toBeVisible();
});

test("the menu works in the newest version", async ({ page }, testInfo) => {
  await open(page, "/v35");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Menu", exact: true }).click();
  }
  await page.getByRole("link", { name: "Travel", exact: true }).click();
  await expect(page).toHaveURL(/\/v35\/travel$/);
});

for (const version of ["v18", "v21", "v22", "v23", "v26", "v29", "v32", "v35"]) {
  test(`${version}: each Book button opens its hotel's page in a new tab`, async ({
    page,
    context,
  }) => {
    // The hotels' sites are not part of this test, so nothing is sent to them.
    await context.route(/marriott\.com|travelclick\.com|hilton\.com/, (route) =>
      route.fulfill({ contentType: "text/html", body: "<title>hotel</title>" }),
    );
    const links = Number(version.slice(1)) >= 29 ? allBookingLinks : bookingLinks;
    for (const [index, url] of links.entries()) {
      await open(page, `/${version}/travel`);
      const opened = context.waitForEvent("page");
      await page.locator(".v10-hotel").nth(index).getByRole("link", { name: /^Book/ }).click();
      const tab = await opened;
      await tab.waitForURL(url);
      await expect(page).toHaveURL(new RegExp(`/${version}/travel$`));
      await tab.close();
    }
  });
}

test("18 to 31: the Book buttons with a link look like the ones without", async ({ page }) => {
  const looks = (version: string) =>
    open(page, `/${version}/travel`).then(() =>
      page.locator(".v10-button").evaluateAll((buttons) =>
        buttons.map((button) => {
          const { color, backgroundColor, fontSize, textDecorationLine } = getComputedStyle(button);
          const { width, height } = button.getBoundingClientRect();
          return { color, backgroundColor, fontSize, textDecorationLine, width, height };
        }),
      ),
    );
  const before = await looks("v17");
  for (const version of linkedVersions) {
    expect(await looks(version)).toEqual(before);
  }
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
