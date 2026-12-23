// Versions 10 and up are one design. Each is the version before it plus one round
// of Emma's notes, so every round stays online and she can compare them.
//
// Once she has seen a version, its entry does not change (test/frozen.test.ts).

export type Edition = {
  /** The line the squiggles are drawn with. The flourish is the first website's. */
  squiggle: "loops" | "brush" | "flourish";
  /** The hotels: from her PDF, with the descriptions of her note after it, with her
   * notes on version 17 and the first two booking links, or with all three links. */
  hotels: "pdf" | "updated" | "linked" | "all-linked";
  /** The line above the Home2 Suites: from her PDF, or from her note after it. */
  delanoIntro: "pdf" | "updated";
  /** More space between a hotel's address and its description. */
  roomyHotels: boolean;
  /** Small bullet points in front of each line of a hotel's description: one under
   * the other, or in front of the lines where they are, in the middle. */
  hotelBullets: "none" | "lined-up" | "centered";
  /** "Meet us in Kansas?" is written with a pen, or wiped in word by word. */
  tagline: "pen" | "wipe";
  /** How many times faster than at first the pen writes it. */
  penSpeed: number;
  /** The bouquet on the homepage opens and sways, or does not move. */
  bouquet: "swaying" | "still";
  /** The same for the flowers on the FAQ and Things to Do. */
  otherFlowers: "swaying" | "still";
  /** Where the flowers are on the FAQ and Things to Do. */
  flowers: "beside" | "bottom";
  /** The color of the leaves in the FAQ drawing. */
  faqLeaves: "teal" | "lime";
  /** The photos on Things to Do. */
  thingPhotos: boolean;
  /** A squiggle between Friday and Saturday in the schedule. */
  scheduleSquiggle: boolean;
  /** The answer that says the ceremony is on grass, and from version 18 on with a
   * period in place of an exclamation point. */
  grassNote: "indoor-or-outdoors" | "dress-code" | "dress-code-period";
  /** Whose name is first on the homepage. */
  names: "emma-first" | "eric-first";
  /** The two sentences above the hotels run on when the window is narrow, or the
   * second one always starts on a line of its own. */
  hotelsIntro: "run-on" | "own-lines";
  /** A line under the address of the wedding, like the ones under the hotels', so
   * that it looks like the link it is. */
  addressLine: boolean;
  /** The question about how to RSVP, in the FAQ. */
  rsvpQuestion: boolean;
  /** How the petals of the flower beside the open FAQ question end. */
  petals: "toothed" | "round";
  /** Whose name is first in the browser tab. */
  tabNames: "emma-first" | "eric-first";
  /** Her notes on 22's FAQ: the dress code answer rewritten, with the name of the
   * dress code in bold on a line of its own; the shorter answer about plus ones; and
   * the question about parking, last. */
  faqOn22: boolean;
  /** The sentence about the group rate, above the hotels: like the one before it, or
   * in bold and bigger. Her note says one size bigger, which 23 reads as a step in
   * Canva's list of sizes and 24 as the next size of the site's own, the hotel names'. */
  groupRateLine: "plain" | "bold-up-a-size" | "bold-hotel-name-size";
  /** The sentence before it: as it was, or as her note on 22 has it. */
  hotelsFirstLine: "three-options" | "these-hotels";
  /** "Must book by 8/23/27", in small writing under each Book button. */
  bookBy: boolean;
  /** How the letter on the homepage ends: "…about getting to Kansas!", or her
   * rewording on 29 to 31, "…information. Please reach out to us if you have any
   * questions!" */
  letterEnd: "getting-to-kansas" | "any-questions";
  /** Saturday in the schedule: "The Wedding", or "Wedding Day" over "Ceremony &
   * Reception". */
  saturday: "the-wedding" | "wedding-day";
  /** Travel's "Getting around": "with a car" and "plenty of food", or "by car" and
   * no "plenty". */
  gettingAround: "with-a-car" | "by-car";
  /** Her notes on 29 to 31's FAQ: her order, the question about room blocks, the
   * reworded questions about kids and the venue, her pictures of outfits under the
   * dress code, and every question closed until it is clicked. */
  faqOn31: boolean;
  /** A Registry page in the menu, which says it is coming soon. */
  registry: boolean;
  /** The Registry page's line: "Coming soon", or, from the note on 32 to 34,
   * "Coming soon!". */
  comingSoon: "plain" | "exclaimed";
};

const pdf: Edition = {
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
const brush: Edition = { ...pdf, squiggle: "brush", hotels: "updated", roomyHotels: true };
const handwritten: Edition = { ...brush, tagline: "pen", flowers: "bottom", thingPhotos: false };
const flourish: Edition = { ...handwritten, squiggle: "flourish" };
const still: Edition = {
  ...flourish,
  delanoIntro: "updated",
  penSpeed: 2,
  bouquet: "still",
  faqLeaves: "lime",
  scheduleSquiggle: true,
};
const quiet: Edition = { ...still, otherFlowers: "still", grassNote: "dress-code" };
const linked: Edition = {
  ...quiet,
  hotels: "linked",
  penSpeed: 4,
  grassNote: "dress-code-period",
};
const linkedCentered: Edition = { ...linked, hotelBullets: "centered" };
const ericFirst: Edition = {
  ...linkedCentered,
  names: "eric-first",
  hotelsIntro: "own-lines",
  addressLine: true,
  rsvpQuestion: true,
  petals: "round",
};
const tabbed: Edition = { ...ericFirst, tabNames: "eric-first" };
const notesOn22: Edition = {
  ...tabbed,
  faqOn22: true,
  groupRateLine: "bold-up-a-size",
  hotelsFirstLine: "these-hotels",
};
const biggerLine: Edition = { ...notesOn22, groupRateLine: "bold-hotel-name-size" };
const firstLineAsBefore: Edition = { ...notesOn22, hotelsFirstLine: "three-options" };
/** Her notes on 29 to 31. She has not picked one of them, so each gets them. */
const notesOn31 = (edition: Edition): Edition => ({
  ...edition,
  letterEnd: "any-questions",
  saturday: "wedding-day",
  gettingAround: "by-car",
  faqOn31: true,
  registry: true,
});

export const editions = {
  v10: pdf,
  v11: brush,
  v12: handwritten,
  v13: flourish,
  v14: still,
  v15: { ...still, hotelBullets: "lined-up" },
  v16: { ...still, hotelBullets: "centered" },
  v17: quiet,
  v18: linked,
  v19: { ...linked, hotelBullets: "lined-up" },
  v20: linkedCentered,
  v21: ericFirst,
  v22: tabbed,
  v23: notesOn22,
  v24: biggerLine,
  v25: firstLineAsBefore,
  v26: { ...notesOn22, bookBy: true },
  v27: { ...biggerLine, bookBy: true },
  v28: { ...firstLineAsBefore, bookBy: true },
  v29: { ...notesOn22, bookBy: true, hotels: "all-linked" },
  v30: { ...biggerLine, bookBy: true, hotels: "all-linked" },
  v31: { ...firstLineAsBefore, bookBy: true, hotels: "all-linked" },
  v32: notesOn31({ ...notesOn22, bookBy: true, hotels: "all-linked" }),
  v33: notesOn31({ ...biggerLine, bookBy: true, hotels: "all-linked" }),
  v34: notesOn31({ ...firstLineAsBefore, bookBy: true, hotels: "all-linked" }),
  v35: {
    ...notesOn31({ ...notesOn22, bookBy: true, hotels: "all-linked" }),
    comingSoon: "exclaimed",
  },
  v36: {
    ...notesOn31({ ...biggerLine, bookBy: true, hotels: "all-linked" }),
    comingSoon: "exclaimed",
  },
  v37: {
    ...notesOn31({ ...firstLineAsBefore, bookBy: true, hotels: "all-linked" }),
    comingSoon: "exclaimed",
  },
} as const satisfies Record<string, Edition>;

export type EditionId = keyof typeof editions;
