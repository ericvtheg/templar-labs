// Emma picked version 20. Version 21 is that with the notes that came with it.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { versions } from "../src/content/pages.ts";
import { guestEvents, stay } from "../src/content/site.ts";
import { round8FaqItems } from "../src/content/site-round-8.ts";
import { round9FaqItems } from "../src/content/site-round-9.ts";
import { editions } from "../src/v10/editions.ts";

test("21 is 20 with exactly the changes Emma asked for", () => {
  assert.deepEqual(editions.v21, {
    ...editions.v20,
    names: "eric-first",
    hotelsIntro: "own-lines",
    addressLine: true,
    rsvpQuestion: true,
    petals: "round",
  });
});

test("the FAQ is 20's with the RSVP question after the one about the weather", () => {
  const weather = round8FaqItems.findIndex((item) => item.id === "weather");
  assert.deepEqual(round9FaqItems, [
    ...round8FaqItems.slice(0, weather + 1),
    {
      id: "rsvp",
      question: "How do I RSVP?",
      answer: [
        "Once formal invitations have been mailed, an RSVP option will become available on our wedding website. You’ll be able to submit your response directly through the site!",
      ],
    },
    ...round8FaqItems.slice(weather + 1),
  ]);
});

test("the sentence about the group rate is one of the two above the hotels", () => {
  assert.equal(stay.intro[1], "To book a room with the group rate you must use the links below.");
});

test("Botanica's address opens Google Maps at Botanica", () => {
  const wedding = guestEvents.find((event) => event.id === "wedding");
  assert.ok(wedding);
  assert.equal(wedding.venue.address, "701 Amidon St, Wichita, KS 67203");
  const map = new URL(wedding.venue.mapUrl);
  assert.equal(map.origin + map.pathname, "https://www.google.com/maps/search/");
  assert.equal(
    map.searchParams.get("query"),
    "Botanica, The Wichita Gardens, 701 Amidon St, Wichita, KS 67203",
  );
});

test("the versions of this round are listed together", () => {
  assert.deepEqual(
    versions.filter((version) => version.round === 9).map((version) => version.id),
    ["v21"],
  );
});

/** The lines of a drawing of the flower, without its comment. */
const drawing = (round: number) =>
  readFileSync(new URL(`../src/assets/round-${round}/cosmos.svg`, import.meta.url), "utf8")
    .replace(/<!--.*-->/, "")
    .split("\n");

test("the round petals are the only thing different about the flower in the FAQ", () => {
  const before = drawing(3);
  const after = drawing(9);
  assert.equal(after.length, before.length);
  const different = after.filter((line, index) => line !== before[index]);
  assert.equal(different.length, 1);
  assert.match(different[0] ?? "", /id="petal" d="[^l]*a3\.7 3\.7[^l]*"/);
});
