// Emma's notes on versions 14 to 16 are version 17.

import assert from "node:assert/strict";
import { test } from "node:test";
import { round6FaqItems } from "../src/content/site-round-6.ts";
import { round7FaqItems } from "../src/content/site-round-7.ts";
import { editions } from "../src/v10/editions.ts";

const grass = " The ceremony will be on grass so plan your shoes accordingly!";

test("17 is 14 with exactly the changes Emma asked for", () => {
  assert.deepEqual(editions.v17, {
    ...editions.v14,
    otherFlowers: "still",
    grassNote: "dress-code",
  });
});

test("the sentence about grass moved to the end of the dress code, and nothing else changed", () => {
  const moved = round6FaqItems.map((item) => {
    const [first = "", ...rest] = item.answer;
    if (item.id === "dress-code") {
      return { ...item, answer: [first + grass, ...rest] };
    }
    if (item.id === "indoor-or-outdoors") {
      assert.ok(first.endsWith(grass));
      return { ...item, answer: [first.slice(0, -grass.length), ...rest] };
    }
    return item;
  });
  assert.deepEqual(round7FaqItems, moved);
  assert.equal(JSON.stringify(round7FaqItems).split("grass").length - 1, 1);
});
