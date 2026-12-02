// What Emma's notes on 22 changed, as it was before them: the FAQ of versions 21 and
// 22, and the two sentences above the hotels in versions 10 to 22. Versions 23 and up
// use site.ts, except 25, which keeps the first of the two sentences.

export const round9StayIntro = [
  "Here are three hotel options we have reserved room blocks at.",
  "To book a room with the group rate you must use the links below.",
] as const;

export const round9FaqItems = [
  {
    id: "dress-code",
    question: "What is the dress code?",
    answer: [
      "Cocktail/Semi-Formal. Dresses, midi, maxi or mini, jumpsuits, suits, dress pants, button-downs, and dress shoes are all great options. Please no jeans! The ceremony will be on grass so plan your shoes accordingly.",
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
] as const;
