// Emma's notes on version 17, and the first two booking links, are versions 18 to 20.

import assert from "node:assert/strict";
import { test } from "node:test";
import { versions } from "../src/content/pages.ts";
import type { Hotel } from "../src/content/site.ts";
import { round7FaqItems, round7Hotels } from "../src/content/site-round-7.ts";
import { round8FaqItems } from "../src/content/site-round-8.ts";
import { round12Hotels } from "../src/content/site-round-12.ts";
import { editions } from "../src/v10/editions.ts";

test("18 is 17 with exactly the changes Emma asked for", () => {
  assert.deepEqual(editions.v18, {
    ...editions.v17,
    hotels: "linked",
    penSpeed: 4,
    grassNote: "dress-code-period",
  });
});

test("19 and 20 are 18 with bullet points and nothing else", () => {
  assert.deepEqual(editions.v19, { ...editions.v18, hotelBullets: "lined-up" });
  assert.deepEqual(editions.v20, { ...editions.v18, hotelBullets: "centered" });
});

test("the hotels are 17's with the new name, the two description changes and the links", () => {
  const changes: Record<string, (hotel: Hotel) => Partial<Hotel>> = {
    "ambassador-hotel": ({ notes }) => ({
      name: ["Ambassador Hotel Wichita Autograph Collection - Marriott"],
      notes: notes.filter((note) => note !== "Marriott Bonvoy Autograph Collection"),
      bookingUrl:
        "https://www.marriott.com/event-reservations/reservation-link.mi?id=1792681341647&key=GRP&app=resvlink&_p=c11337dc9a027af9e40386",
    }),
    "hotel-at-old-town": () => ({
      bookingUrl: "https://bookings.travelclick.com/12558?groupID=5531299#/guestsandrooms",
    }),
    "home2-suites": ({ notes }) => ({ notes: [...notes, "Each suite has an in-room kitchen"] }),
  };
  const before: readonly Hotel[] = round7Hotels;
  // 18 to 28 have them as round12Hotels; Home2's link came later.
  assert.deepEqual(
    round12Hotels,
    before.map((hotel) => ({ ...hotel, ...changes[hotel.id]?.(hotel) })),
  );
  assert.deepEqual(
    round12Hotels.map(({ notes }) => notes.length),
    [5, 5, 4],
  );
});

test("the sentence about grass ends in a period, and nothing else in the FAQ changed", () => {
  const changed = round7FaqItems.map((item) => ({
    ...item,
    answer: item.answer.map((text) =>
      text.replace("plan your shoes accordingly!", "plan your shoes accordingly."),
    ),
  }));
  assert.deepEqual(round8FaqItems, changed);
  assert.ok(round8FaqItems[0].answer[0].endsWith("so plan your shoes accordingly."));
});

test("the versions of this round are listed together", () => {
  assert.deepEqual(
    versions.filter((version) => version.round === 8).map((version) => version.id),
    ["v18", "v19", "v20"],
  );
});
