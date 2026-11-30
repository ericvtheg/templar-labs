// Words of Emma's PDF that her later notes replaced. The versions she saw them in
// keep them: the hotel descriptions are version 10's, and the line above the Home2
// Suites is in versions 10 to 13. Everything newer is in site.ts.

import type { stay } from "./site.ts";

type HotelId = (typeof stay.hotels)[number]["id"];

export const pdfHotelNotes: Record<HotelId, readonly string[]> = {
  "ambassador-hotel": [
    "4 star hotel",
    "10 minute car ride to wedding venue",
    "In Downtown Wichita with food & coffee options within walking distance",
    "Offers free airport shuttle",
    "Has a fun speakeasy bar in the basement",
  ],
  "hotel-at-old-town": [
    "3 star hotel",
    "10 minute car ride to wedding venue",
    "In the historic Old Town with food, coffee and bar options in walking distance",
  ],
  "home2-suites": [
    "3 star hotel",
    "6 minute car ride to wedding venue",
    "In the Delano district with food, coffee and breweries walking distance",
  ],
};

export const pdfDelanoIntro =
  "For the traveler who wants ease and accessibility in the Delano District:";
