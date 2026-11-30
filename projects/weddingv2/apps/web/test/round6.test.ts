// Emma's notes on version 13 are versions 14 to 16. Nothing before them changes.

import assert from "node:assert/strict";
import { test } from "node:test";
import { versions } from "../src/content/pages.ts";
import { guestEvents, stay } from "../src/content/site.ts";
import { pdfDelanoIntro } from "../src/content/site-pdf.ts";
import { editions } from "../src/v10/editions.ts";

test("14 is 13 with exactly the changes Emma asked for", () => {
  assert.deepEqual(editions.v14, {
    ...editions.v13,
    bouquet: "still",
    penSpeed: 2,
    delanoIntro: "updated",
    faqLeaves: "lime",
    scheduleSquiggle: true,
  });
});

test("15 and 16 are 14 with bullet points and nothing else", () => {
  assert.deepEqual(editions.v15, { ...editions.v14, hotelBullets: "lined-up" });
  assert.deepEqual(editions.v16, { ...editions.v14, hotelBullets: "centered" });
});

test("the line above the Home2 Suites is Emma's new one, and the old one is kept for 10 to 13", () => {
  const delano = stay.hotels.find((hotel) => hotel.id === "home2-suites");
  assert.equal(delano?.intro, "If you want ease and accessibility in the Delano District:");
  assert.equal(
    pdfDelanoIntro,
    "For the traveler who wants ease and accessibility in the Delano District:",
  );
});

test("the schedule has two days, so one squiggle goes between them", () => {
  assert.deepEqual(
    guestEvents.map((event) => event.day),
    ["Friday, September 24", "Saturday, September 25"],
  );
});

test("the versions of this round are listed together", () => {
  assert.deepEqual(
    versions.filter((version) => version.round === 6).map((version) => version.id),
    ["v14", "v15", "v16"],
  );
});
