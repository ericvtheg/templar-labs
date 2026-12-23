// The wording that versions up to 31 have and Emma's notes on 29 to 31 changed:
// the end of the letter on the homepage, the name of Saturday in the schedule, the
// lines about getting around Wichita, and versions 23 to 31's FAQ. Versions 32 and up
// use site.ts.

/** The letter, as the handwriting of versions 10 to 31 says it. */
export const round13Letter = {
  greeting: "Dear family and friends,",
  paragraphs: [
    "We would be delighted for you to join us in Wichita, Kansas to celebrate our marriage together.",
    "Here you can find travel and accommodation information but reach out to us if you have any questions about getting to Kansas!",
  ],
} as const;

/** What Saturday was called in the schedule. */
export const round13WeddingName = "The Wedding";

/** Travel's "Getting around" before her note on 29 to 31. */
export const round13GettingAround = [
  "Wichita is easiest to get around with a car. But, depending on where you stay, it is possible to do the weekend without a rental car.",
  "Uber and Lyft are available, although there are fewer drivers than you may be used to in a bigger city. If you plan to use rideshare for the wedding, we recommend allowing extra time to request your ride.",
  "If you stay at any of the hotels below, there are plenty of food, coffee shops & bars within walking distance.",
] as const;

export const round13FaqItems = [
  {
    id: "dress-code",
    question: "What is the dress code?",
    // Emma asked for the name of the dress code in bold, on a line of its own.
    boldFirstLine: true,
    answer: [
      "Elevated Cocktail Attire",
      "Dresses (mini, midi, or long), jumpsuits, suits, dress pants, and button-downs are all great options. Please no jeans!",
      "The ceremony will take place on grass, and parts of the reception will be on cobblestone, so please plan your footwear accordingly.",
    ],
  },
  {
    id: "indoor-or-outdoors",
    question: "Is the wedding indoor or outdoors?",
    answer: [
      "The ceremony, cocktail hour, and dancing will be outdoors, while dinner will be held indoors. In the event of bad weather, we’ll move everything indoors.",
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
    id: "rsvp",
    question: "How do I RSVP?",
    answer: [
      "Once formal invitations have been mailed, an RSVP option will become available on our wedding website. You’ll be able to submit your response directly through the site!",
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
    answer: ["If you have a plus one, they will be listed on your invitation."],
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
  {
    id: "parking",
    question: "Is there parking at the wedding venue?",
    answer: [
      "Yes! There is a large, free parking lot at the venue that will blow the mind of a Californian.",
    ],
  },
] as const;
