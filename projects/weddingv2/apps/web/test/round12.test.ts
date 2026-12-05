// Emma's note on 23 to 25, the date to book by, is versions 26 to 28.

import assert from "node:assert/strict";
import { test } from "node:test";
import { versions } from "../src/content/pages.ts";
import { stay } from "../src/content/site.ts";
import { editions } from "../src/v10/editions.ts";

test("26 to 28 are 23 to 25 with the date to book by, and nothing else", () => {
  assert.deepEqual(editions.v26, { ...editions.v23, bookBy: true });
  assert.deepEqual(editions.v27, { ...editions.v24, bookBy: true });
  assert.deepEqual(editions.v28, { ...editions.v25, bookBy: true });
});

test("the line is hers, word for word", () => {
  assert.equal(stay.bookBy, "Must book by 8/23/27");
});

test("the versions of this round are listed together", () => {
  assert.deepEqual(
    versions.filter((version) => version.round === 12).map((version) => version.id),
    ["v26", "v27", "v28"],
  );
});
