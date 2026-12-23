// Emma's notes on version 13, which are versions 14 to 16, and the ones after, 17 to 37.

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

test("13 is written in 5.5 seconds, 14 to 17 in half of that, and 18 to 28 in half again", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  expect(await written(page, "v13")).toBeCloseTo(5450, -1);
  for (const version of ["v14", "v15", "v16", "v17"]) {
    expect(await written(page, version)).toBeCloseTo(2725, -1);
  }
  for (const version of [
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
    expect(await written(page, version)).toBeCloseTo(1362.5, -1);
  }
});

for (const version of [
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
      if (
        [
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
        ].includes(version)
      ) {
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
  ["v21", "v18"],
  ["v22", "v18"],
  ["v23", "v18"],
  ["v24", "v18"],
  ["v25", "v18"],
  ["v26", "v18"],
  ["v27", "v18"],
  ["v28", "v18"],
  ["v29", "v18"],
  ["v30", "v18"],
  ["v31", "v18"],
  ["v32", "v18"],
  ["v33", "v18"],
  ["v34", "v18"],
  ["v35", "v18"],
  ["v36", "v18"],
  ["v37", "v18"],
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

/** The lines of text in the element, as they are on screen. */
const linesOf = (page: Page, selector: string) =>
  page.locator(selector).evaluate((element) => {
    const lines: string[] = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let top = Number.NEGATIVE_INFINITY;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent ?? "";
      for (let at = 0; at < text.length; at += 1) {
        const range = document.createRange();
        range.setStart(node, at);
        range.setEnd(node, at + 1);
        const box = range.getBoundingClientRect();
        if (box.width > 0) {
          if (Math.abs(box.top - top) > 5) {
            lines.push("");
            top = box.top;
          }
          lines.push(`${lines.pop() ?? ""}${text[at]}`);
        }
      }
    }
    return lines.map((line) => line.trim());
  });

test("21: the sentence about the group rate starts on its own line at every width", async ({
  page,
}) => {
  const { width = 1440 } = page.viewportSize() ?? {};
  for (const size of width < 600 ? [320, 360, 390, 430] : [600, 768, 861, 1024, 1440, 1920]) {
    await page.setViewportSize({ width: size, height: 800 });
    await open(page, "/v21/travel");
    const lines = await linesOf(page, ".v7-stay__intro");
    const second = lines.findIndex((line) => line.startsWith("To book a room"));
    expect(lines.slice(0, second).join(" "), `at ${size}px`).toBe(
      "Here are three hotel options we have reserved room blocks at.",
    );
    expect(lines.slice(second).join(" "), `at ${size}px`).toBe(
      "To book a room with the group rate you must use the links below.",
    );
  }
});

for (const route of ["", "schedule"]) {
  test(`21/${route}: Botanica's address is a map link with the line the hotel addresses have`, async ({
    page,
    context,
  }) => {
    const line = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((link) => {
          const style = getComputedStyle(link);
          return [
            style.textDecorationLine,
            style.textDecorationColor,
            style.textDecorationThickness,
            Number.parseFloat(style.textUnderlineOffset) / Number.parseFloat(style.fontSize),
          ];
        });
    await open(page, "/v21/travel");
    const hotel = await line(".v7-hotel__address");
    expect(hotel[0]).toBe("underline");

    const address = page.getByRole("link", { name: "701 Amidon St, Wichita, KS 67203" });
    await open(page, `/v20/${route}`);
    await expect(address).toHaveCSS("text-decoration-line", "none");
    const before = await address.boundingBox();

    await open(page, `/v21/${route}`);
    const venue = await line(".v7-event__venue a");
    expect(venue.slice(0, 3)).toEqual(hotel.slice(0, 3));
    expect(Number(venue[3])).toBeCloseTo(Number(hotel[3]), 2);
    // The line changes nothing about where the address is.
    const after = await address.boundingBox();
    expect([after?.x, after?.width, after?.height]).toEqual([
      before?.x,
      before?.width,
      before?.height,
    ]);

    // Google is not part of this test, so nothing is sent to it.
    await context.route(/google\.com/, (request) =>
      request.fulfill({ contentType: "text/html", body: "<title>map</title>" }),
    );
    const opened = context.waitForEvent("page");
    await address.click();
    const tab = await opened;
    await tab.waitForURL(/google\.com\/maps\/search\/\?api=1&query=Botanica.*701%20Amidon/);
  });
}

test("21: the RSVP question comes after the weather, and opens its answer", async ({ page }) => {
  await open(page, "/v21/faq");
  const questions = await page.locator(".v7-faq__item button").allTextContents();
  const weather = questions.indexOf("What is the weather like in Kansas?");
  expect(questions.slice(weather, weather + 3)).toEqual([
    "What is the weather like in Kansas?",
    "How do I RSVP?",
    "Are kids allowed?",
  ]);
  await page.getByRole("button", { name: "How do I RSVP?", exact: true }).click();
  await expect(page.locator(".v7-faq__answer")).toHaveText([
    "Once formal invitations have been mailed, an RSVP option will become available on our wedding website. You’ll be able to submit your response directly through the site!",
  ]);
});

test("21: the flower beside the open question has round petals, where 20's has teeth", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const flower = async (version: string) => {
    await open(page, `/${version}/faq`);
    const element = page.locator(".v7-faq__flower").first();
    await expect(element).toHaveCSS("opacity", "1");
    const box = await element.boundingBox();
    return {
      image: await element.evaluate((el) => getComputedStyle(el).backgroundImage),
      size: await element.evaluate((el) => getComputedStyle(el).backgroundSize),
      box: [box?.x, box?.y, box?.width, box?.height],
    };
  };
  const before = await flower("v20");
  const after = await flower("v21");
  expect(after.image).not.toBe(before.image);
  expect(after.image).toMatch(/^url\(/);
  expect([after.size, after.box]).toEqual([before.size, before.box]);
});

const tabs = {
  "": "Emma & Eric · September 25, 2027",
  schedule: "The Schedule · Emma & Eric",
  travel: "Travel · Emma & Eric",
  stay: "Where to Stay · Emma & Eric",
  faq: "Frequently Asked Questions · Emma & Eric",
  "things-to-do": "Things to Do · Emma & Eric",
};

for (const [route, title] of Object.entries(tabs)) {
  test(`22/${route}: the browser tab says Eric & Emma, and 21's still says Emma & Eric`, async ({
    page,
  }) => {
    await open(page, `/v21/${route}`);
    await expect(page).toHaveTitle(title);
    await open(page, `/v22/${route}`);
    await expect(page).toHaveTitle(title.replace("Emma & Eric", "Eric & Emma"));
  });
}

test("22: the browser tab follows the menu and the version switcher", async ({
  page,
}, testInfo) => {
  await open(page, "/v22");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Menu", exact: true }).click();
  }
  await page.getByRole("link", { name: "Travel", exact: true }).click();
  await expect(page).toHaveTitle("Travel · Eric & Emma");
  // The same page component is on screen in both versions, so only the names change.
  const to = async (version: string) => {
    await page.evaluate((path) => {
      window.history.pushState({}, "", path);
      window.dispatchEvent(new PopStateEvent("popstate", { state: {} }));
    }, `/${version}/travel`);
  };
  await to("v21");
  await expect(page).toHaveTitle("Travel · Emma & Eric");
  await to("v22");
  await expect(page).toHaveTitle("Travel · Eric & Emma");
});

const groupRate = "To book a room with the group rate you must use the links below.";
const firstLines = {
  v23: "We’ve reserved room blocks at these hotels.",
  v24: "We’ve reserved room blocks at these hotels.",
  v25: "Here are three hotel options we have reserved room blocks at.",
};

test("23 to 25: the sentence about the group rate is bold and bigger than the one above it", async ({
  page,
}) => {
  const intro = (version: string) =>
    open(page, `/${version}/travel`).then(() =>
      page.locator(".v7-stay__intro > span").evaluateAll((lines) =>
        lines.map((line) => {
          const { fontWeight, fontSize, fontFamily } = getComputedStyle(line);
          return {
            text: line.textContent?.trim(),
            weight: fontWeight,
            size: Number.parseFloat(fontSize),
            font: fontFamily,
          };
        }),
      ),
    );
  const before = await intro("v22");
  expect(before.map(({ text }) => text)).toEqual([firstLines.v25, groupRate]);
  expect(before.map(({ weight }) => weight)).toEqual(["400", "400"]);
  const [first] = before;
  const hotelName = Number.parseFloat(
    await page
      .locator(".v10-hotel__name")
      .first()
      .evaluate((name) => getComputedStyle(name).fontSize),
  );
  // One size up in the site's own scale is a good deal more than one step in Canva's.
  expect(hotelName / (first?.size ?? 1)).toBeGreaterThan(1.2);

  for (const [version, size] of [
    ["v23", (first?.size ?? 0) * 1.15],
    ["v24", hotelName],
    ["v25", (first?.size ?? 0) * 1.15],
  ] as const) {
    const [line, rate] = await intro(version);
    expect(line).toEqual({ ...first, text: firstLines[version] });
    expect(rate?.text).toBe(groupRate);
    expect(rate?.weight).toBe("700");
    expect(rate?.font).toBe(first?.font);
    expect(rate?.size).toBeCloseTo(size, 1);
  }
});

for (const version of ["v23", "v24", "v25"] as const) {
  test(`${version}: each sentence above the hotels starts on its own line and fits, at every width`, async ({
    page,
  }) => {
    const { width = 1440 } = page.viewportSize() ?? {};
    for (const size of width < 600 ? [320, 360, 390, 430] : [600, 768, 861, 1024, 1440, 1920]) {
      await page.setViewportSize({ width: size, height: 800 });
      await open(page, `/${version}/travel`);
      const lines = await linesOf(page, ".v7-stay__intro");
      const second = lines.findIndex((line) => line.startsWith("To book a room"));
      expect(lines.slice(0, second).join(" "), `at ${size}px`).toBe(firstLines[version]);
      expect(lines.slice(second).join(" "), `at ${size}px`).toBe(groupRate);
      const right = await page.locator(".v7-stay__intro > span").evaluateAll((spans) =>
        Math.max(
          ...spans.map((span) => {
            const range = document.createRange();
            range.selectNodeContents(span);
            return range.getBoundingClientRect().right;
          }),
        ),
      );
      expect(right, `at ${size}px`).toBeLessThanOrEqual(size);
    }
  });

  test(`${version}: the new dress code answer, with its name in bold on a line of its own`, async ({
    page,
  }) => {
    await open(page, `/${version}/faq`);
    const lines = page.locator(".v7-faq__answer p");
    await expect(lines).toHaveText([
      "Elevated Cocktail Attire",
      "Dresses (mini, midi, or long), jumpsuits, suits, dress pants, and button-downs are all great options. Please no jeans!",
      "The ceremony will take place on grass, and parts of the reception will be on cobblestone, so please plan your footwear accordingly.",
    ]);
    await expect(lines.first().locator("strong")).toHaveText("Elevated Cocktail Attire");
    expect(
      await lines.evaluateAll((paragraphs) =>
        paragraphs.map((paragraph) => {
          const words = paragraph.firstElementChild ?? paragraph;
          return getComputedStyle(words).fontWeight;
        }),
      ),
    ).toEqual(["700", "400", "400"]);
    // One line, by itself.
    const heights = await lines.evaluateAll((paragraphs) =>
      paragraphs.map((paragraph) => [
        paragraph.getBoundingClientRect().height,
        Number.parseFloat(getComputedStyle(paragraph).lineHeight),
      ]),
    );
    expect(heights[0]?.[0]).toBeCloseTo(heights[0]?.[1] ?? 0, 0);
  });

  test(`${version}: parking is the last question, and the answer about plus ones is the shorter one`, async ({
    page,
  }) => {
    await open(page, `/${version}/faq`);
    const questions = await page.locator(".v7-faq__item button").allTextContents();
    expect(questions.slice(-2)).toEqual([
      "Do I need a rental car in Wichita?",
      "Is there parking at the wedding venue?",
    ]);
    await page.getByRole("button", { name: "Is there parking at the wedding venue?" }).click();
    await expect(page.locator(".v7-faq__answer")).toHaveText([
      "Yes! There is a large, free parking lot at the venue that will blow the mind of a Californian.",
    ]);
    await page.getByRole("button", { name: "Are plus ones allowed?" }).click();
    await expect(page.locator(".v7-faq__answer")).toHaveText([
      "If you have a plus one, they will be listed on your invitation.",
    ]);
  });
}

test("22 still has the FAQ and the sentences it had", async ({ page }) => {
  await open(page, "/v22/faq");
  await expect(page.locator(".v7-faq__item button")).toHaveCount(10);
  await expect(page.locator(".v7-faq__answer strong")).toHaveCount(0);
  await expect(page.locator(".v7-faq__answer")).toContainText("Cocktail/Semi-Formal.");
  await page.getByRole("button", { name: "Are plus ones allowed?" }).click();
  await expect(page.getByRole("region", { name: "Are plus ones allowed?" })).toContainText(
    "fill in their name.",
  );
  await open(page, "/v22/travel");
  await expect(page.locator(".v7-stay__intro")).not.toHaveAttribute("data-rate");
});

for (const [version, before] of [
  ["v26", "v23"],
  ["v27", "v24"],
  ["v28", "v25"],
] as const) {
  test(`${version}: "Must book by 8/23/27" is in small writing under each Book button, and the rest is ${before}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, `/${before}/travel`);
    await expect(page.locator(".v26-book-by")).toHaveCount(0);
    const earlier = await page.locator("main").innerText();

    await open(page, `/${version}/travel`);
    await expect(page.locator(".v26-book-by")).toHaveText([
      "Must book by 8/23/27",
      "Must book by 8/23/27",
      "Must book by 8/23/27",
    ]);
    const places = await page.locator(".v7-hotel__book").evaluateAll((books) =>
      books.map((book) => {
        const button = book.querySelector(".v10-button")?.getBoundingClientRect();
        const deadline = book.querySelector(".v26-book-by");
        const box = deadline?.getBoundingClientRect();
        const notes = book.closest(".v10-hotel")?.querySelector(".v10-hotel__notes");
        return {
          last: book.lastElementChild === deadline,
          below: (box?.top ?? 0) >= (button?.bottom ?? Number.POSITIVE_INFINITY),
          centered:
            Math.abs(
              (box?.left ?? 0) +
                (box?.width ?? 0) / 2 -
                (button?.left ?? 0) -
                (button?.width ?? 0) / 2,
            ) < 1,
          oneLine: Math.round(box?.height ?? 0) === Math.round(16 * 1.3),
          size: deadline ? getComputedStyle(deadline).fontSize : "",
          smaller:
            Number.parseFloat(deadline ? getComputedStyle(deadline).fontSize : "99") <
            Number.parseFloat(notes ? getComputedStyle(notes).fontSize : "0"),
        };
      }),
    );
    expect(places).toEqual(
      Array.from({ length: 3 }, () => ({
        last: true,
        below: true,
        centered: true,
        oneLine: true,
        size: "16px",
        smaller: true,
      })),
    );
    // Home2 Suites still has no link, so its "Booking link coming soon" comes first.
    await expect(page.locator(".v10-hotel").nth(2).locator(".v7-hotel__book")).toHaveText(
      /Booking link coming soon\s*Must book by 8\/23\/27$/,
    );
    const now = await page.locator("main").innerText();
    expect(now.replaceAll("\nMust book by 8/23/27", "")).toBe(earlier);
  });
}

for (const [version, before] of [
  ["v29", "v26"],
  ["v30", "v27"],
  ["v31", "v28"],
] as const) {
  test(`${version}: Home2 Suites' Book button goes to its Hilton group page, and the rest is ${before}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, `/${before}/travel`);
    const earlier = await page.locator("main").innerText();

    await open(page, `/${version}/travel`);
    const home2 = page.locator(".v10-hotel").nth(2);
    await expect(home2.getByRole("link", { name: /^Book/ })).toHaveAttribute(
      "href",
      "https://www.hilton.com/en/attend-my-event/eric-and-emma-wedding-block/",
    );
    await expect(home2.locator(".v7-hotel__book")).toHaveText(
      /^Book at Home2 Suites by Hilton Wichita Downtown Delano\s*Must book by 8\/23\/27$/,
    );
    await expect(page.getByText("Booking link coming soon")).toHaveCount(0);
    const now = await page.locator("main").innerText();
    expect(now).toBe(earlier.replace("\nBooking link coming soon", ""));
  });
}

// Emma's notes on 29 to 31 are versions 32 to 34.
for (const [version, before] of [
  ["v32", "v29"],
  ["v33", "v30"],
  ["v34", "v31"],
] as const) {
  test(`${version}: the homepage and schedule have her new wording, and the rest is ${before}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["", "/schedule"]) {
      await open(page, `/${before}${route}`);
      const earlier = await page.locator("main").innerText();
      await open(page, `/${version}${route}`);
      const wedding = page.locator(".v7-event").last();
      await expect(wedding.locator(".v7-event__line").nth(0)).toHaveText("Wedding Day");
      await expect(wedding.locator(".v7-event__line").nth(1)).toHaveText("Ceremony & Reception");
      const now = await page.locator("main").innerText();
      const expected = earlier
        .replace("The Wedding", "Wedding Day\n\nCeremony & Reception")
        .replace(
          "information but reach out to us if you have any questions about getting to Kansas!",
          "information. Please reach out to us if you have any questions!",
        );
      expect(now).toBe(expected);
    }
    // The letter is a picture of her handwriting: the new one, not the old.
    const letter = page.locator(".v7-letter__text img");
    await open(page, `/${before}`);
    const old = await letter.getAttribute("src");
    await open(page, `/${version}`);
    expect(old).toBeTruthy();
    await expect(letter).not.toHaveAttribute("src", old ?? "");
    await expect
      .poll(() => letter.evaluate((image) => (image as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  });

  test(`${version}: Getting around says by car without plenty, and the rest is ${before}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, `/${before}/travel`);
    const earlier = await page.locator("main").innerText();
    await open(page, `/${version}/travel`);
    const now = await page.locator("main").innerText();
    expect(now).toBe(
      earlier
        .replace("get around with a car.", "get around by car.")
        .replace("there are plenty of food,", "there are food,"),
    );
  });

  test(`${version}: the FAQ is in her order, closed, with her pictures under the dress code`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, `/${version}/faq`);
    const questions = page.locator(".v7-faq__item button");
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
    // Nothing is open until a question is clicked.
    await expect(page.locator(".v7-faq__answer")).toHaveCount(0);
    await expect(questions.first()).toHaveAttribute("aria-expanded", "false");

    await questions.first().click();
    const answer = page.locator(".v7-faq__answer");
    await expect(answer.locator("p").last()).toHaveText(
      "Wear whatever you feel most comfortable in but if you need some examples of ideas here are some below!",
    );
    const pictures = answer.locator(".v32-examples img");
    await expect(pictures).toHaveCount(2);
    for (const picture of await pictures.all()) {
      await picture.scrollIntoViewIfNeeded();
      await expect
        .poll(() => picture.evaluate((image) => (image as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
      expect(await picture.getAttribute("alt")).toMatch(/^Examples of outfits/);
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);

    // One answer is open at a time; the one closing lingers while it folds away.
    await page.getByRole("button", { name: "Are kids invited?" }).click();
    await expect(page.getByRole("region", { name: "Are kids invited?" })).toHaveText(
      "No. Only children in our immediate family will be attending.",
    );
    await page.getByRole("button", { name: "Are there hotel room blocks?" }).click();
    await expect(page.getByRole("region", { name: "Are there hotel room blocks?" })).toHaveText(
      "Yes! We’ve reserved room blocks at three hotels. Go to the travel tab and book through those links.",
    );
  });

  test(`${version}: the Registry tab opens a page that says it is coming soon`, async ({
    page,
  }, testInfo) => {
    await open(page, `/${version}`);
    if (testInfo.project.name === "mobile") {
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
    await page.getByRole("link", { name: "Registry", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${version}/registry$`));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Registry");
    await expect(page.locator("main")).toHaveText(/^Registry\s*Coming soon$/);
    await expect(page).toHaveTitle("Registry · Eric & Emma");
  });
}

test("31 and before have no Registry, and their switcher link from one opens the homepage", async ({
  page,
}) => {
  await open(page, "/v31");
  await expect(page.getByRole("link", { name: "Registry" })).toHaveCount(0);
  await page.goto("/v31/registry");
  await expect(page.locator(".v4")).toHaveCount(0);
  await open(page, "/v32/registry");
  await expect(page.locator('.switcher a[aria-label^="Version 31:"]')).toHaveAttribute(
    "href",
    "/v31",
  );
  await expect(page.locator('.switcher a[aria-label^="Version 33:"]')).toHaveAttribute(
    "href",
    "/v33/registry",
  );
});

// The note on 32 to 34, "Coming soon!", is versions 35 to 37.
for (const [version, before] of [
  ["v35", "v32"],
  ["v36", "v33"],
  ["v37", "v34"],
] as const) {
  test(`${version}: the Registry page says “Coming soon!”, and the rest is ${before}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["", "/schedule", "/travel", "/faq", "/things-to-do"]) {
      await open(page, `/${before}${route}`);
      const earlier = await page.locator("main").innerText();
      await open(page, `/${version}${route}`);
      expect(await page.locator("main").innerText()).toBe(earlier);
    }
    await open(page, `/${before}/registry`);
    await expect(page.locator("main")).toHaveText(/^Registry\s*Coming soon$/);
    await open(page, `/${version}/registry`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Registry");
    await expect(page.locator("main")).toHaveText(/^Registry\s*Coming soon!$/);
    await expect(page).toHaveTitle("Registry · Eric & Emma");
    await expect(
      page.locator(`.switcher a[aria-label^="Version ${before.slice(1)}:"]`),
    ).toHaveAttribute("href", `/${before}/registry`);
  });
}
