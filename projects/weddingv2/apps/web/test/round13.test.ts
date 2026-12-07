// The last booking link, for Home2 Suites, is versions 29 to 31.

import assert from "node:assert/strict";
import { test } from "node:test";
import { versions } from "../src/content/pages.ts";
import { stay } from "../src/content/site.ts";
import { round12Hotels } from "../src/content/site-round-12.ts";
import { editions } from "../src/v10/editions.ts";

const home2Link = "https://www.hilton.com/en/attend-my-event/eric-and-emma-wedding-block/";

test("29 to 31 are 26 to 28 with every hotel's link, and nothing else", () => {
  assert.deepEqual(editions.v29, { ...editions.v26, hotels: "all-linked" });
  assert.deepEqual(editions.v30, { ...editions.v27, hotels: "all-linked" });
  assert.deepEqual(editions.v31, { ...editions.v28, hotels: "all-linked" });
});

test("the hotels are 28's with the link for Home2 Suites", () => {
  assert.deepEqual(
    stay.hotels,
    round12Hotels.map((hotel) =>
      hotel.id === "home2-suites" ? { ...hotel, bookingUrl: home2Link } : hotel,
    ),
  );
  assert.ok(stay.hotels.every((hotel) => hotel.bookingUrl !== null));
});

test("the versions of this round are listed together", () => {
  assert.deepEqual(
    versions.filter((version) => version.round === 13).map((version) => version.id),
    ["v29", "v30", "v31"],
  );
});
