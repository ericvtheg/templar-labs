// The note on 32 to 34: "Coming soon!" on the Registry page. That is versions 35 to
// 37, since Emma has not picked one of 32 to 34.

import assert from "node:assert/strict";
import { test } from "node:test";
import { versions } from "../src/content/pages.ts";
import { registry } from "../src/content/site.ts";
import { editions } from "../src/v10/editions.ts";

test("35 to 37 are 32 to 34 with the exclamation point, and nothing else", () => {
  assert.deepEqual(editions.v35, { ...editions.v32, comingSoon: "exclaimed" });
  assert.deepEqual(editions.v36, { ...editions.v33, comingSoon: "exclaimed" });
  assert.deepEqual(editions.v37, { ...editions.v34, comingSoon: "exclaimed" });
});

test("the Registry page says “Coming soon!”", () => {
  assert.deepEqual(registry, { title: "Registry", note: "Coming soon!" });
});

test("the versions of this round are listed together", () => {
  assert.deepEqual(
    versions.filter((version) => version.round === 15).map((version) => version.id),
    ["v35", "v36", "v37"],
  );
});
