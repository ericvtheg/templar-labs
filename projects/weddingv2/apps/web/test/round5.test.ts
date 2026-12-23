// The four-page Save the Dates PDF, and Emma's notes on it, are versions 10 and up.
// These are transcriptions, not fixtures that require publishing the private PDF.

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { couple, guestEvents, home, stay, thingsToDo, travel } from "../src/content/site.ts";
import { round6FaqItems } from "../src/content/site-round-6.ts";
import { round7Hotels } from "../src/content/site-round-7.ts";
import { round9StayIntro } from "../src/content/site-round-9.ts";
import {
  round13GettingAround,
  round13Letter,
  round13WeddingName,
} from "../src/content/site-round-13.ts";

const root = new URL("..", import.meta.url);
const source = (path: string) => readFileSync(new URL(path, root), "utf8");

test("PDF page 1: the names, date and letter stay faithful to Emma's design", () => {
  assert.equal(couple.first, "Emma");
  assert.equal(couple.second, "Eric");
  assert.equal(couple.date, "September 25, 2027");
  assert.equal(couple.dateIso, "2027-09-25");
  assert.equal(home.tagline, "Meet us in Kansas?");
  // Versions 10 to 31. Emma reworded its end on 29 to 31 (round14.test.ts).
  assert.deepEqual(
    { tagline: home.tagline, letter: round13Letter },
    {
      tagline: "Meet us in Kansas?",
      letter: {
        greeting: "Dear family and friends,",
        paragraphs: [
          "We would be delighted for you to join us in Wichita, Kansas to celebrate our marriage together.",
          "Here you can find travel and accommodation information but reach out to us if you have any questions about getting to Kansas!",
        ],
      },
    },
  );
});

test("PDF page 1: the welcome party uses the new paragraph and the wedding has no time or parking note", () => {
  assert.deepEqual(
    guestEvents.map((event) => event.id),
    ["welcome-party", "wedding"],
  );
  const [welcome, wedding] = guestEvents;
  assert.ok(welcome);
  assert.ok(wedding);
  assert.equal(welcome.day, "Friday, September 24");
  assert.equal(welcome.name, "Welcome Party");
  assert.equal(
    welcome.details,
    "We’ll have more information about the location and time closer to the date. There’s no pressure to attend, but if you are in town Friday evening, we’d love to see you at a welcome party and say hello before the big day!",
  );
  assert.equal(welcome.venueAnnounced, false);
  assert.equal(welcome.time, undefined);
  assert.deepEqual(welcome.notes, []);
  assert.equal(wedding.day, "Saturday, September 25");
  // Versions 10 to 31. Emma renamed it on 29 to 31 (round14.test.ts).
  assert.equal(round13WeddingName, "The Wedding");
  assert.equal(wedding.time, undefined);
  assert.deepEqual(wedding.notes, []);
  assert.equal(wedding.venueNote, undefined);
  assert.equal(wedding.venueAnnounced, true);
  assert.equal(wedding.venue.name, "Botanica, The Wichita Gardens");
  assert.equal(wedding.venue.address, "701 Amidon St, Wichita, KS 67203");
});

test("PDF page 2: flight and rideshare paragraphs match the PDF", () => {
  // Versions 10 to 31 have these lines about getting around. Emma changed two of them
  // on 29 to 31 (round14.test.ts).
  const [flight, around] = travel.sections;
  assert.deepEqual(
    {
      title: travel.title,
      sections: [flight, { ...around, paragraphs: round13GettingAround }],
    },
    {
      title: "Travel",
      sections: [
        {
          id: "flight",
          label: "Flight",
          paragraphs: [
            "Fly into Wichita Dwight D. Eisenhower National Airport - ICT.",
            "The airport is just 10 minutes away from Downtown Wichita. There are no direct flights from California but plenty of options daily with layovers.",
          ],
        },
        {
          id: "getting-around",
          label: "Getting around",
          paragraphs: [
            "Wichita is easiest to get around with a car. But, depending on where you stay, it is possible to do the weekend without a rental car.",
            "Uber and Lyft are available, although there are fewer drivers than you may be used to in a bigger city. If you plan to use rideshare for the wedding, we recommend allowing extra time to request your ride.",
            "If you stay at any of the hotels below, there are plenty of food, coffee shops & bars within walking distance.",
          ],
        },
      ],
    },
  );
});

test("Hotels preserves the PDF structure and Eric's latest exact descriptions", () => {
  assert.equal(stay.title, "Hotels");
  // Versions 10 to 22 have the PDF's two sentences, and 25 the first of them.
  assert.deepEqual(round9StayIntro, [
    "Here are three hotel options we have reserved room blocks at.",
    "To book a room with the group rate you must use the links below.",
  ]);
  assert.deepEqual(
    round7Hotels.map(({ id, intro, name, address, notes }) => ({
      id,
      intro,
      name: name.join(" "),
      address,
      notes,
    })),
    [
      {
        id: "ambassador-hotel",
        intro: "If you want a luxury boutique hotel in the heart of Downtown:",
        name: "Ambassador Hotel Wichita, Autograph Collection",
        address: "104 S Broadway, Wichita, KS 67202",
        notes: [
          "4 star hotel",
          "10 minute car ride to wedding venue",
          "Food & coffee options within walking distance",
          "Free airport shuttle",
          "Has a speakeasy bar in the basement",
          "Marriott Bonvoy Autograph Collection",
        ],
      },
      {
        id: "hotel-at-old-town",
        intro: "If you want to be near nightlife & the historic Old Town:",
        name: "Hotel At Old Town",
        address: "830 E 1st St N, Wichita, KS 67202",
        notes: [
          "3 star hotel",
          "10 minute car ride to wedding venue",
          "Food and bar options in walking distance",
          "More in the “nightlife” part of town",
          "Independent hotel in the historic Old Town nightlife part of town",
        ],
      },
      {
        id: "home2-suites",
        intro: "If you want ease and accessibility in the Delano District:",
        name: "Home2 Suites by Hilton Wichita Downtown Delano",
        address: "200 N Sycamore St, Wichita, KS 67203",
        notes: [
          "3 star hotel",
          "6 minute car ride to wedding venue",
          "In the Delano district with food, coffee and breweries walking distance",
        ],
      },
    ],
  );
});

test("PDF page 2: no booking URLs are invented and map links still target each address", () => {
  assert.equal(stay.bookPendingNote, "Booking link coming soon");
  for (const hotel of round7Hotels) {
    assert.equal(hotel.bookingUrl, null, `${hotel.id}: the PDF has no embedded booking links`);
    const map = new URL(hotel.mapUrl);
    assert.equal(map.origin, "https://www.google.com");
    assert.equal(map.pathname, "/maps/search/");
    assert.ok(map.searchParams.get("query")?.includes(hotel.address));
  }
});

test("PDF page 3: all nine FAQs keep their exact wording and new dress-code-first order", () => {
  assert.deepEqual(round6FaqItems, [
    {
      id: "dress-code",
      question: "What is the dress code?",
      answer: [
        "Cocktail/Semi-Formal. Dresses, midi, maxi or mini, jumpsuits, suits, dress pants, button-downs, and dress shoes are all great options. Please no jeans!",
      ],
    },
    {
      id: "indoor-or-outdoors",
      question: "Is the wedding indoor or outdoors?",
      answer: [
        "The ceremony, cocktail hour, and dancing will be outdoors, while dinner will be held indoors. In the event of bad weather, we’ll move everything indoors. The ceremony will be on grass so plan your shoes accordingly!",
      ],
    },
    {
      id: "weather",
      question: "What is the weather like in Kansas?",
      answer: [
        "Late September in Wichita is usually lovely, with daytime highs around 80°F (27°C) and evening temperatures dropping to around 65°F (18°C). We recommend bringing a light jacket if you get cold at night. Kansas weather can be very unpredictable, so make sure to check the forecast that weekend!",
      ],
    },
    {
      id: "kids",
      question: "Are kids allowed?",
      answer: [
        "No! We are only allowing immediate family to bring their children in order to accommodate the size of the venue.",
      ],
    },
    {
      id: "plus-ones",
      question: "Are plus ones allowed?",
      answer: [
        "If you have a plus one, they will be listed on your invitation or you’ll have the option to fill in their name.",
      ],
    },
    {
      id: "open-bar",
      question: "Is there an open bar?",
      answer: ["Yes, girl!"],
    },
    {
      id: "getting-to-wichita",
      question: "How do I get to Wichita, Kansas?",
      answer: [
        "Wichita has its own airport - Wichita Dwight D. Eisenhower National Airport - ICT. The airport is just 10 minutes away from Downtown Wichita. There are no direct flights from California to Wichita but plenty of options every day that have layovers.",
      ],
    },
    {
      id: "what-is-wichita-like",
      question: "What is Wichita like? Is this going to be in the middle of nowhere?",
      answer: [
        "No you little freak! Wichita has its own downtown, restaurants, coffee shops, breweries, museums, shopping, parks and nightlife. You definitely won’t be in the middle of nowhere but you’ll still get the chance to see the beautiful Great Plains if you drive around town.",
      ],
    },
    {
      id: "rental-car",
      question: "Do I need a rental car in Wichita?",
      answer: [
        "It’s up to you! You can get around using rideshare services like Uber and Lyft, but keep in mind there aren't as many drivers available as you might be used to in a larger city. So if you plan to rideshare to the wedding venue, just make sure you arrive extra early.",
        "All the hotels we reserved room blocks at are walking distance to food, coffee and bars. Some downtown hotels offer a free airport shuttle if you contact them ahead of time.",
      ],
    },
  ]);
});

test("PDF page 4: the activities and full food list retain Emma's wording", () => {
  assert.deepEqual(
    thingsToDo.activities.map(({ id, title, text }) => ({ id, title, text })),
    [
      {
        id: "dead-center-vintage",
        title: "Shop at Dead Center Vintage",
        text: "Thrifting in the Midwest is the best! Our matron of honor, Kenzie, and our officiant, Laz, have owned this store for seven years. Stop by and check out their amazing collection!",
      },
      {
        id: "chisholm-creek-park",
        title: "Go for a walk at Chisholm Creek Park",
        text: "Explore the trails, enjoy some Kansas nature, and keep an eye out for the local wildlife. You might even spot a few deer!",
      },
      {
        id: "watermark-books",
        title: "Shop at Watermark Books",
        text: "A cozy independent bookstore where you can grab a coffee, and wander around for a bit.",
      },
      {
        id: "cowtown",
        title: "Visit Cowtown",
        text: "Experience what life was like in Wichita during the 1800s at this living history museum.",
      },
    ],
  );
  assert.deepEqual(thingsToDo.food, [
    { id: "breakfast", label: "Breakfast & brunch spots", places: ["HomeGrown", "Doo-Dah Diner"] },
    {
      id: "casual",
      label: "Casual eats & local favorites",
      places: ["NuWay", "Larcher’s Market", "Tommy’s"],
    },
    {
      id: "dinner",
      label: "Dinner & drinks",
      places: ["Lotte", "The Belmont", "Prost", "Public at the Brickyard"],
    },
  ]);
});

test("v6/v7 read a byte-for-byte frozen copy of their original content exports", () => {
  const frozen = source("src/content/site-round-3.ts");
  const exports = frozen.slice(frozen.indexOf("export type Venue"));
  // Captured before this PDF update. Ignore only the provenance header comment.
  assert.equal(
    createHash("sha256").update(exports).digest("hex"),
    "20c36e5ab6614c6446d2186387a6c48adcfd30ff4522538c06afd1eb598b1baf",
  );
  for (const file of ["src/v6/pages.tsx", "src/v7/pages.tsx", "test/round3.test.ts"]) {
    assert.match(source(file), /from "[^"\n]*content\/site-round-3\.ts"/);
    assert.doesNotMatch(source(file), /from "[^"\n]*content\/site\.ts"/);
  }
});

test("the PDF update keeps the existing photos and shared booking-button wording intact", async () => {
  const historical = await import("../src/content/site-round-3.ts");
  assert.deepEqual(
    thingsToDo.activities.map(({ id, photo }) => ({ id, photo })),
    historical.thingsToDo.activities.map(({ id, photo }) => ({ id, photo })),
  );
  // BookButton is shared with v1-v7; this update must not change their labels.
  assert.equal(stay.bookLabel, historical.stay.bookLabel);
  assert.equal(stay.bookPendingNote, historical.stay.bookPendingNote);
});
