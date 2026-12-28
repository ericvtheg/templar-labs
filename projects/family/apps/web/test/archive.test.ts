import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import {
  clippingIds,
  clippings,
  gallery,
  type Id,
  ids,
  person,
  pictures,
  relatives,
  searchPeople,
  sources,
} from "../src/archive.ts";
import { edition } from "../src/edition.ts";

test("Each published person has a source and consistent, acyclic family links", () => {
  const visited = new Set<Id>();
  function walk(id: Id, path: Id[]) {
    assert.ok(!path.includes(id), `Cycle in ${[...path, id]}`);
    if (visited.has(id)) {
      return;
    }
    const p = person(id);
    assert.ok(p.evidence.length && p.story.length);
    for (const source of p.evidence) {
      assert.match(sources[source].url, /^https:\/\//);
    }
    for (const part of p.transcription ?? []) {
      if (typeof part !== "string") {
        assert.ok(p.evidence.includes(part.source));
      }
    }
    for (const key of p.scans) {
      assert.ok(p.evidence.includes(clippings[key].source));
    }
    if (p.partner) {
      assert.equal(person(p.partner as Id).partner, id);
    }
    for (const parent of p.parents) {
      assert.ok(ids.includes(parent as Id));
      assert.ok(relatives(parent as Id).some((r) => r.id === id && r.role === "Child"));
      walk(parent as Id, [...path, id]);
    }
    visited.add(id);
  }

  for (const id of ids) {
    walk(id, []);
  }
  assert.equal(relatives("manuel").find((r) => r.id === "delphine")?.role, "Index match");
  assert.equal(relatives("carole").find((r) => r.id === "manuel")?.role, "Sibling");
  assert.deepEqual(person("bengt").parents, ["johan", "svea"]);
  assert.deepEqual(person("joseph").parents, ["manuel-elder", "sylvia"]);
  assert.equal(relatives("joseph").find((r) => r.id === "manuel")?.role, "Child");
  assert.equal(relatives("joseph").find((r) => r.id === "manuel-elder")?.role, "Parent");
  assert.deepEqual(person("johan").parents, ["helmer", "augustsdotter"]);
  assert.deepEqual(person("helmer").parents, ["jonas", "beata"]);
  assert.deepEqual(person("augustsdotter").parents, ["august", "kristina"]);
  assert.deepEqual(person("beata").parents, ["andreas", "maja"]);
  assert.deepEqual(person("svea").parents, ["gustaf", "malmqvist"]);
  assert.deepEqual(person("gustaf").parents, ["anders", "katrina"]);
  assert.deepEqual(
    relatives("svea")
      .filter((r) => r.role === "Sibling")
      .map((r) => r.id),
    ["sven", "matilda", "karl"],
  );
});

test("Search accepts names, occupations, Swedish diacritics and place names", () => {
  assert.deepEqual(searchPeople("  Fasth GRÄSTORP  "), ["bengt"]);
  assert.deepEqual(searchPeople("Grastorp"), ["bengt"]);
  assert.deepEqual(searchPeople("Villy Fast Vanersborg"), ["bengt"]);
  for (const [query, id] of [
    ["Svea Stockman", "svea"],
    ["Johan Algot", "johan"],
  ] as const) {
    assert.ok(searchPeople(query).includes("bengt"));
    assert.ok(searchPeople(query).includes(id));
  }
  assert.ok(searchPeople("Malmqvist Sylte").includes("malmqvist"));
  assert.ok(searchPeople("Gustaf Gardhem").includes("gustaf"));
  assert.ok(searchPeople("Portugal").includes("joseph"));
  assert.ok(searchPeople("retirees").includes("ethel"));
  assert.deepEqual(searchPeople("no_such_entry"), []);
  assert.deepEqual(searchPeople(""), ids);
});

test("The public images contain only cited items and the approved portrait crop", () => {
  const images = new URL("../public/images/", import.meta.url);
  const expected = ["bengt.jpg", ...[...gallery, ...clippingIds].map((id) => `${id}.webp`)];
  assert.deepEqual(readdirSync(images).toSorted(), expected.toSorted());
  const file = readFileSync(new URL("bengt.jpg", images));
  assert.equal(
    createHash("sha256").update(file).digest("hex"),
    "2bf4884510d9d8cf3428613334f27d45863f82f4a9accbaedd6464efb600cc29",
  );
  for (const key of gallery) {
    assert.ok(pictures[key].url.startsWith("https://www.loc.gov/"));
  }
});

test("The reading edition includes all stories, open questions and archival sources", () => {
  const html = edition();
  assert.ok(html.includes("possible paternal relatives"));
  for (const id of ids) {
    const p = person(id);
    assert.ok(html.includes(p.name));
    if (p.question) {
      assert.ok(html.includes(p.question));
    }
    for (const key of p.evidence) {
      assert.ok(html.includes(sources[key].url));
    }
  }
});
