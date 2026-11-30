// The hotels as versions 10 to 17 have them, and the FAQ as version 17 has it. Emma's
// next notes changed both, and the first booking links arrived with them, so versions
// 18 and up use site.ts.

import type { Hotel } from "./site.ts";

function mapUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export const round7Hotels = [
  {
    id: "ambassador-hotel",
    intro: "If you want a luxury boutique hotel in the heart of Downtown:",
    name: ["Ambassador Hotel Wichita,", "Autograph Collection"],
    address: "104 S Broadway, Wichita, KS 67202",
    mapUrl: mapUrl("Ambassador Hotel Wichita, 104 S Broadway, Wichita, KS 67202"),
    notes: [
      "4 star hotel",
      "10 minute car ride to wedding venue",
      "Food & coffee options within walking distance",
      "Free airport shuttle",
      "Has a speakeasy bar in the basement",
      "Marriott Bonvoy Autograph Collection",
    ],
    bookingUrl: null,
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
    bookingUrl: null,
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
    ],
    bookingUrl: null,
  },
] as const satisfies readonly Hotel[];

export const round7FaqItems = [
  {
    id: "dress-code",
    question: "What is the dress code?",
    answer: [
      "Cocktail/Semi-Formal. Dresses, midi, maxi or mini, jumpsuits, suits, dress pants, button-downs, and dress shoes are all great options. Please no jeans! The ceremony will be on grass so plan your shoes accordingly!",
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
