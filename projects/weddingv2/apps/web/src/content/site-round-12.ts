// The hotels as versions 18 to 28 have them: the Ambassador's and Hotel At Old Town's
// booking links, and none yet for Home2 Suites. Its link arrived after them, so
// versions 29 and up use site.ts.

import type { Hotel } from "./site.ts";

function mapUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export const round12Hotels = [
  {
    id: "ambassador-hotel",
    intro: "If you want a luxury boutique hotel in the heart of Downtown:",
    name: ["Ambassador Hotel Wichita Autograph Collection - Marriott"],
    address: "104 S Broadway, Wichita, KS 67202",
    mapUrl: mapUrl("Ambassador Hotel Wichita, 104 S Broadway, Wichita, KS 67202"),
    notes: [
      "4 star hotel",
      "10 minute car ride to wedding venue",
      "Food & coffee options within walking distance",
      "Free airport shuttle",
      "Has a speakeasy bar in the basement",
    ],
    bookingUrl:
      "https://www.marriott.com/event-reservations/reservation-link.mi?id=1792681341647&key=GRP&app=resvlink&_p=c11337dc9a027af9e40386",
  },
  {
    id: "hotel-at-old-town",
    intro: "If you want to be near nightlife & the historic Old Town:",
    name: ["Hotel At Old Town"],
    address: "830 E 1st St N, Wichita, KS 67202",
    mapUrl: mapUrl("Hotel At Old Town, 830 E 1st St N, Wichita, KS 67202"),
    notes: [
      "3 star hotel",
      "10 minute car ride to wedding venue",
      "Food and bar options in walking distance",
      "More in the “nightlife” part of town",
      "Independent hotel in the historic Old Town nightlife part of town",
    ],
    bookingUrl: "https://bookings.travelclick.com/12558?groupID=5531299#/guestsandrooms",
  },
  {
    id: "home2-suites",
    intro: "If you want ease and accessibility in the Delano District:",
    name: ["Home2 Suites by Hilton Wichita Downtown Delano"],
    address: "200 N Sycamore St, Wichita, KS 67203",
    mapUrl: mapUrl(
      "Home2 Suites by Hilton Wichita Downtown Delano, 200 N Sycamore St, Wichita, KS 67203",
    ),
    notes: [
      "3 star hotel",
      "6 minute car ride to wedding venue",
      "In the Delano district with food, coffee and breweries walking distance",
      "Each suite has an in-room kitchen",
    ],
    bookingUrl: null,
  },
] as const satisfies readonly Hotel[];
