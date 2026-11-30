// Eric's yes to the question about the browser tab is version 22.

import assert from "node:assert/strict";
import { test } from "node:test";
import { versions } from "../src/content/pages.ts";
import { editions } from "../src/v10/editions.ts";

test("22 is 21 with Eric first in the browser tab, and nothing else", () => {
  assert.deepEqual(editions.v22, { ...editions.v21, tabNames: "eric-first" });
});

test("the version of this round is listed on its own", () => {
  assert.deepEqual(
    versions.filter((version) => version.round === 10).map((version) => version.id),
    ["v22"],
  );
});
