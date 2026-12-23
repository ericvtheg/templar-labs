// Emma's notes on 22 are versions 23 to 25.

import assert from "node:assert/strict";
import { test } from "node:test";
import { versions } from "../src/content/pages.ts";
import { stay } from "../src/content/site.ts";
import { round9FaqItems, round9StayIntro } from "../src/content/site-round-9.ts";
import { round13FaqItems } from "../src/content/site-round-13.ts";
import { editions } from "../src/v10/editions.ts";

test("23 is 22 with exactly the changes Emma asked for", () => {
  assert.deepEqual(editions.v23, {
    ...editions.v22,
    faqOn22: true,
    groupRateLine: "bold-up-a-size",
    hotelsFirstLine: "these-hotels",
  });
});

test("24 and 25 are 23 with one thing different", () => {
  assert.deepEqual(editions.v24, { ...editions.v23, groupRateLine: "bold-hotel-name-size" });
  assert.deepEqual(editions.v25, { ...editions.v23, hotelsFirstLine: "three-options" });
});

test("the two sentences above the hotels are the ones in her note", () => {
  assert.deepEqual(stay.intro, [
    "We’ve reserved room blocks at these hotels.",
    "To book a room with the group rate you must use the links below.",
  ]);
  assert.deepEqual(round9StayIntro, [
    "Here are three hotel options we have reserved room blocks at.",
    stay.intro[1],
  ]);
});

test("the FAQ is 22's with the new dress code, the shorter plus-one answer, and parking last", () => {
  const changed = round9FaqItems.map((item) => {
    if (item.id === "dress-code") {
      return {
        ...item,
        boldFirstLine: true,
        answer: [
          "Elevated Cocktail Attire",
          "Dresses (mini, midi, or long), jumpsuits, suits, dress pants, and button-downs are all great options. Please no jeans!",
          "The ceremony will take place on grass, and parts of the reception will be on cobblestone, so please plan your footwear accordingly.",
        ],
      };
    }
    if (item.id === "plus-ones") {
      return {
        ...item,
        answer: ["If you have a plus one, they will be listed on your invitation."],
      };
    }
    return item;
  });
  // Versions 23 to 31 have this FAQ. Emma's notes on 29 to 31 changed it (round14.test.ts).
  assert.deepEqual(round13FaqItems, [
    ...changed,
    {
      id: "parking",
      question: "Is there parking at the wedding venue?",
      answer: [
        "Yes! There is a large, free parking lot at the venue that will blow the mind of a Californian.",
      ],
    },
  ]);
});

test("the versions of this round are listed together", () => {
  assert.deepEqual(
    versions.filter((version) => version.round === 11).map((version) => version.id),
    ["v23", "v24", "v25"],
  );
});
