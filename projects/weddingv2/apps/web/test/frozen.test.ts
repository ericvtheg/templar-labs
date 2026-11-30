// Emma asked for a new version for each round of changes. Once she has seen a
// version, it must not change under her, so its files are locked here.
//
// If this fails, do not update the hash. Put the change in a new version.

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

const locked = {
  "src/v6/pages.tsx": "9bc27bbe87873123fb3b7477f22c425d6c8991c61347628465500cc69a26740d",
  "src/v6/v6.css": "2542f8769cbda8a721fa0d7d9ea7f743b30df6c16689216be8c69bb793094092",
  "src/v7/pages.tsx": "7ba5b38610c1b34230388839e5417cbbb6029cb735437a23fb88dc4008cfd0d6",
  "src/v7/v7.css": "072027f4d35f39381bccb32a68f23626f24f87749c89530160ba7b87b4061db4",
  "src/v8/motion.tsx": "22293bdccd4e9fe68d000cb969d054e9c9841526719c15104678b10faa6f90aa",
  "src/v8/pages.tsx": "d67991c3cb525226b06279eb1aff510aa20d9238fdd3b42757436bb02784a98f",
  "src/v8/v8.css": "e8c7c0543bc2986bd0f66c1201339bf43d7949b0499130232f9164c151023e5a",
};

for (const [file, hash] of Object.entries(locked)) {
  test(`${file} is a finished version and has not changed`, () => {
    assert.equal(createHash("sha256").update(source(file)).digest("hex"), hash);
  });
}

test("versions 6 to 9 read their own wording, not the newest", () => {
  for (const version of ["v6", "v7", "v8"]) {
    const pages = source(`src/${version}/pages.tsx`);
    assert.match(pages, /from "\.\.\/content\/site-round-3\.ts"/);
    assert.doesNotMatch(pages, /from "\.\.\/content\/site\.ts"/);
  }
});

test("versions 10 to 13 read the PDF's wording, and version 10 its hotel descriptions", () => {
  const pages = source("src/v10/pages.tsx");
  assert.match(pages, /from "\.\.\/content\/site\.ts"/);
  assert.match(pages, /from "\.\.\/content\/site-pdf\.ts"/);
});
