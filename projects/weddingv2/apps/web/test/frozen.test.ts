// Emma asked for a new version for each round of changes. Once she has seen a
// version, it must not change under her, so its files are locked here.
//
// If this fails, do not update the hash. Put the change in a new version.

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { editions } from "../src/v10/editions.ts";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

const locked = {
  "src/content/site-pdf.ts": "397a13f715180af80476ba3ad872b246d11a23c67cf9557e1bcaef81d5f161a1",
  "src/content/site-round-6.ts": "887180c7170bd4729bfb150319e8bee46ad7410698839564526eefea835ec4cf",
  "src/content/site-round-7.ts": "2440b316193dd694b00c71117db5d6ee35397040c9d58bba588286a6628aa1a9",
  "src/content/site-round-8.ts": "232c8284c024a7250b6241cfca2369d20264680e2437dee571915ec853a5d09b",
  "src/content/site-round-9.ts": "97768a5bfaee1524766e02e4524eb11159132984e65b79e05f75bf54544efeb1",
  "src/content/site-round-12.ts":
    "81d689493ae97a7240115590bdcecaed5aa5e0511dc1c5c326861c4d6486d651",
  "src/content/site-round-13.ts":
    "46296a749f463beb70af390e17082464f06f86f74fd96f755d191053fac4d918",
  "src/content/site-round-14.ts":
    "1a8c99d91955ae115e8c629a0862593c5b8a4bc0f59f20ba688f23f2bdc9aa60",
  "src/v10/v14.css": "71f5a5ae0702266c5ba6484d24a1dff32cc5f5afde842473a14d19db4d896909",
  "src/v10/squiggles.json": "2e580d5a4e1e7f2fd3a1a336538f332e26ead7fdf023fd53fcd7de49236a1841",
  "src/v10/tagline.json": "d68f2b3377cb011c5d2c8be8c879ff965c4bdfda5817b7b493b79ee2b5064a5b",
  "src/v10/v23.css": "c66a5ec9bd8179f8f091536ad0aa938e2a705b4682f5139df95267389097bd88",
  "src/v10/v21.css": "fb7400235ba4b9eed2dafae920c70857f1895d73fa2561a0d13f3167df35bd55",
  "src/v10/v18.css": "983e31255a9dbc304d1dfd5e6df88591de200ec14028e1f907094bab94bd1ed6",
  "src/v10/v10.css": "3526fb970a7de2cf2cafb8421f57d4e94df5d065e22cca71baeeb6b38d9e8de1",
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

test("what versions 10 to 34 have does not change", () => {
  const v10 = {
    squiggle: "loops",
    hotels: "pdf",
    delanoIntro: "pdf",
    roomyHotels: false,
    hotelBullets: "none",
    tagline: "wipe",
    penSpeed: 1,
    bouquet: "swaying",
    otherFlowers: "swaying",
    flowers: "beside",
    faqLeaves: "teal",
    thingPhotos: true,
    scheduleSquiggle: false,
    grassNote: "indoor-or-outdoors",
    names: "emma-first",
    hotelsIntro: "run-on",
    addressLine: false,
    rsvpQuestion: false,
    petals: "toothed",
    tabNames: "emma-first",
    faqOn22: false,
    groupRateLine: "plain",
    hotelsFirstLine: "three-options",
    bookBy: false,
    letterEnd: "getting-to-kansas",
    saturday: "the-wedding",
    gettingAround: "with-a-car",
    faqOn31: false,
    registry: false,
    comingSoon: "plain",
  };
  const v11 = { ...v10, squiggle: "brush", hotels: "updated", roomyHotels: true };
  const v12 = { ...v11, tagline: "pen", flowers: "bottom", thingPhotos: false };
  const v13 = { ...v12, squiggle: "flourish" };
  const v14 = {
    ...v13,
    delanoIntro: "updated",
    penSpeed: 2,
    bouquet: "still",
    faqLeaves: "lime",
    scheduleSquiggle: true,
  };
  const v15 = { ...v14, hotelBullets: "lined-up" };
  const v16 = { ...v14, hotelBullets: "centered" };
  const v17 = { ...v14, otherFlowers: "still", grassNote: "dress-code" };
  const v18 = { ...v17, hotels: "linked", penSpeed: 4, grassNote: "dress-code-period" };
  const v19 = { ...v18, hotelBullets: "lined-up" };
  const v20 = { ...v18, hotelBullets: "centered" };
  const v21 = {
    ...v20,
    names: "eric-first",
    hotelsIntro: "own-lines",
    addressLine: true,
    rsvpQuestion: true,
    petals: "round",
  };
  const v22 = { ...v21, tabNames: "eric-first" };
  const v23 = {
    ...v22,
    faqOn22: true,
    groupRateLine: "bold-up-a-size",
    hotelsFirstLine: "these-hotels",
  };
  const v24 = { ...v23, groupRateLine: "bold-hotel-name-size" };
  const v25 = { ...v23, hotelsFirstLine: "three-options" };
  const [v26, v27, v28] = [v23, v24, v25].map((edition) => ({ ...edition, bookBy: true }));
  const [v29, v30, v31] = [v26, v27, v28].map((edition) => ({ ...edition, hotels: "all-linked" }));
  const [v32, v33, v34] = [v29, v30, v31].map((edition) => ({
    ...edition,
    letterEnd: "any-questions",
    saturday: "wedding-day",
    gettingAround: "by-car",
    faqOn31: true,
    registry: true,
  }));
  const { v10: ten, v11: eleven, v12: twelve, v13: thirteen, ...later } = editions;
  assert.deepEqual([ten, eleven, twelve, thirteen], [v10, v11, v12, v13]);
  assert.deepEqual([later.v14, later.v15, later.v16, later.v17], [v14, v15, v16, v17]);
  assert.deepEqual([later.v18, later.v19, later.v20, later.v21], [v18, v19, v20, v21]);
  assert.deepEqual([later.v22, later.v23, later.v24, later.v25], [v22, v23, v24, v25]);
  assert.deepEqual([later.v26, later.v27, later.v28], [v26, v27, v28]);
  assert.deepEqual([later.v29, later.v30, later.v31], [v29, v30, v31]);
  assert.deepEqual([later.v32, later.v33, later.v34], [v32, v33, v34]);
});

test("versions 10 and up read the PDF's wording, and version 10 its hotel descriptions", () => {
  const pages = source("src/v10/pages.tsx");
  assert.match(pages, /from "\.\.\/content\/site\.ts"/);
  assert.match(pages, /from "\.\.\/content\/site-pdf\.ts"/);
});
