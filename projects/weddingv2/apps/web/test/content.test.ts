import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { menu, pagePath, pages } from "../src/content/pages.ts";
import {
  couple,
  faq,
  guestEvents,
  home,
  registry,
  schedule,
  stay,
  thingsToDo,
  travel,
} from "../src/content/site.ts";

const project = new URL("../../../", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, project), "utf8");

test("the names, date and letter are as Emma has them", () => {
  assert.deepEqual(couple, { first: "Eric", second: "Emma", date: "September 25, 2027" });
  // The letter is a picture of these words, so a change here needs a new picture too.
  assert.deepEqual(home.letter, {
    greeting: "Dear family and friends,",
    paragraphs: [
      "We would be delighted for you to join us in Wichita, Kansas to celebrate our marriage together.",
      "Here you can find travel and accommodation information. Please reach out to us if you have any questions!",
    ],
  });
});

test("the typos in her Canva file stay fixed", () => {
  const text = JSON.stringify({ home, schedule, travel, stay, thingsToDo, faq });
  for (const typo of ["accomadation", "plently", "find grab", "options everyday"]) {
    assert.ok(!text.includes(typo), `"${typo}" is back`);
  }
});

test("content ids are unique", () => {
  const groups = [faq.items, stay.hotels, thingsToDo.activities, thingsToDo.food, schedule.events];
  for (const group of groups) {
    const ids = group.map((item) => item.id);
    assert.equal(new Set(ids).size, ids.length, `duplicate id in ${ids.join(", ")}`);
  }
});

test("guests see the welcome party and the wedding, not the rehearsal dinner", () => {
  assert.deepEqual(
    guestEvents.map(({ day, name, venueAnnounced }) => [day, name, venueAnnounced]),
    [
      ["Friday, September 24", "Welcome Party", false],
      ["Saturday, September 25", "Wedding Day", true],
    ],
  );
  // Leaving out the time of the wedding is intentional.
  assert.ok(guestEvents.every((event) => event.time === undefined));
});

test("every address opens Google Maps at that address", () => {
  for (const place of [...stay.hotels, ...guestEvents.map((event) => event.venue)]) {
    const map = new URL(place.mapUrl);
    assert.equal(map.origin + map.pathname, "https://www.google.com/maps/search/");
    assert.ok(map.searchParams.get("query")?.includes(place.address), place.name);
  }
});

test("each hotel's room block has the link the hotel sent", () => {
  assert.deepEqual(
    stay.hotels.map((hotel) => hotel.bookingUrl),
    [
      "https://www.marriott.com/event-reservations/reservation-link.mi?id=1792681341647&key=GRP&app=resvlink&_p=c11337dc9a027af9e40386",
      "https://bookings.travelclick.com/12558?groupID=5531299#/guestsandrooms",
      "https://www.hilton.com/en/attend-my-event/eric-and-emma-wedding-block/",
    ],
  );
});

test("the sentences above the hotels are the ones in the version Eric picked", () => {
  assert.deepEqual(stay.intro, [
    "Here are three hotel options we have reserved room blocks at.",
    "To book a room with the group rate you must use the links below.",
  ]);
});

test("the Registry page says “Coming soon!”", () => {
  assert.deepEqual(registry, { title: "Registry", note: "Coming soon!" });
});

test("every page has its own address, and the menu is in Emma's order", () => {
  assert.equal(new Set(pages.map((page) => pagePath(page.id))).size, pages.length);
  assert.deepEqual(menu.map(pagePath), [
    "/",
    "/schedule",
    "/travel",
    "/faq",
    "/things-to-do",
    "/registry",
  ]);
});

test("photos of Eric and Emma stay out of this public repository, and a deploy fetches them", () => {
  assert.ok(source(".gitignore").split("\n").includes("apps/web/src/assets/photos/"));
  const { photos } = JSON.parse(source("photos.json"));
  assert.deepEqual(Object.keys(photos), ["home.webp"]);
  assert.match(photos["home.webp"], /^[0-9a-f]{64}$/);
  // Without this, the site would go out with the letter alone.
  assert.match(
    JSON.parse(source("package.json")).scripts.deploy,
    /^node tools\/photos\.mjs pull && /,
  );
});
