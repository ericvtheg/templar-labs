// Emma's notes on 29 to 31 are versions 32 to 34. She has not picked one of 29 to 31,
// so each gets them.

import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { pageById, versions } from "../src/content/pages.ts";
import {
  dressCodeExamples,
  faq,
  guestEvents,
  home,
  registry,
  travel,
} from "../src/content/site.ts";
import {
  round13FaqItems,
  round13GettingAround,
  round13Letter,
} from "../src/content/site-round-13.ts";
import { round14RegistryNote } from "../src/content/site-round-14.ts";
import { editions } from "../src/v10/editions.ts";

const notes = {
  letterEnd: "any-questions",
  saturday: "wedding-day",
  gettingAround: "by-car",
  faqOn31: true,
  registry: true,
};

test("32 to 34 are 29 to 31 with her notes, and nothing else", () => {
  assert.deepEqual(editions.v32, { ...editions.v29, ...notes });
  assert.deepEqual(editions.v33, { ...editions.v30, ...notes });
  assert.deepEqual(editions.v34, { ...editions.v31, ...notes });
});

test("the letter on the homepage ends with her new wording", () => {
  assert.deepEqual(home.letter, {
    ...round13Letter,
    paragraphs: [
      round13Letter.paragraphs[0],
      "Here you can find travel and accommodation information. Please reach out to us if you have any questions!",
    ],
  });
  // The handwriting of it, set in her font.
  assert.ok(existsSync(new URL("../src/assets/round-14/letter.webp", import.meta.url)));
});

test("Saturday is Wedding Day, then Ceremony & Reception", () => {
  const wedding = guestEvents.find((event) => event.id === "wedding");
  assert.equal(wedding?.day, "Saturday, September 25");
  assert.equal(wedding?.name, "Wedding Day");
  assert.equal(wedding?.subtitle, "Ceremony & Reception");
});

test("Getting around says by car, and plenty is gone", () => {
  const around = travel.sections.find((section) => section.id === "getting-around");
  assert.deepEqual(around?.paragraphs, [
    "Wichita is easiest to get around by car. But, depending on where you stay, it is possible to do the weekend without a rental car.",
    round13GettingAround[1],
    "If you stay at any of the hotels below, there are food, coffee shops & bars within walking distance.",
  ]);
  assert.ok(around?.paragraphs.every((line) => !line.includes("plenty")));
});

test("the FAQ is in her order", () => {
  assert.deepEqual(
    faq.items.map((item) => item.question),
    [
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
    ],
  );
});

test("only the answers she changed are different, and the one she added is hers", () => {
  const before = new Map<string, readonly string[]>(
    round13FaqItems.map((item) => [item.id, item.answer]),
  );
  const changed = faq.items.filter(
    (item) => JSON.stringify(before.get(item.id)) !== JSON.stringify(item.answer),
  );
  assert.deepEqual(
    changed.map((item) => [item.id, item.answer]),
    [
      [
        "dress-code",
        [
          ...(before.get("dress-code") ?? []),
          "Wear whatever you feel most comfortable in but if you need some examples of ideas here are some below!",
        ],
      ],
      ["kids", ["No. Only children in our immediate family will be attending."]],
      [
        "room-blocks",
        [
          "Yes! We’ve reserved room blocks at three hotels. Go to the travel tab and book through those links.",
        ],
      ],
    ],
  );
});

test("her two pictures of outfits follow the dress code answer", () => {
  const withExamples = faq.items.filter((item) => "examples" in item).map((item) => item.id);
  assert.deepEqual(withExamples, ["dress-code"]);
  assert.equal(dressCodeExamples.length, 2);
  for (const picture of dressCodeExamples) {
    assert.ok(existsSync(new URL(`../src/assets/round-14/${picture.file}`, import.meta.url)));
    assert.ok(picture.alt.length > 0);
  }
});

test("the Registry page says it is coming soon", () => {
  assert.equal(pageById("registry").label, "Registry");
  // Versions 32 to 34 say it without the "!" that 35 and up add (round15.test.ts).
  assert.equal(registry.title, "Registry");
  assert.equal(round14RegistryNote, "Coming soon");
});

test("the versions of this round are listed together", () => {
  assert.deepEqual(
    versions.filter((version) => version.round === 14).map((version) => version.id),
    ["v32", "v33", "v34"],
  );
});
