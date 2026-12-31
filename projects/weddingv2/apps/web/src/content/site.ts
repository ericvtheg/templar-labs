// Every word on the site. Emma wrote it: first in her four-page "Wedding Website Save
// the Dates (1).pdf", then in her notes. It is transcribed exactly, except for these
// typo fixes:
//   - Letter: "accomadation" -> "accommodation"
//   - Travel: "plently of options" -> "plenty of options"
//   - Things to Do: "where you can find grab a coffee" -> "where you can grab a coffee"
//   - FAQ: "options everyday" -> "options every day"
//   - Dress code: "wear whatever you feel..." -> "Wear whatever you feel..."
//
// The hotels' booking links came from Eric. The letter, the tagline and the two day
// lines are pictures of her handwriting font, so new wording needs a new picture
// (tools/round14.py).

export type Venue = {
  name: string;
  address: string;
  mapUrl: string;
};

export type ScheduleEvent = {
  id: string;
  day: string;
  name: string;
  /** A second line under the name, as large as it. */
  subtitle?: string;
  time?: string;
  /** A longer paragraph, used when the details are not final. */
  details?: string;
  venue: Venue;
  /** False hides the venue until the couple is ready to share it. */
  venueAnnounced: boolean;
  /** False keeps the event off the site (for example the rehearsal dinner). */
  guestFacing: boolean;
};

export type Hotel = {
  id: string;
  /** When to pick this hotel. It stays on one line at every width. */
  intro: string;
  name: string;
  address: string;
  mapUrl: string;
  notes: readonly string[];
  /** The page of the room block. */
  bookingUrl: string;
};

function mapUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export const couple = {
  first: "Eric",
  second: "Emma",
  date: "September 25, 2027",
} as const;

export const home = {
  tagline: "Meet us in Kansas?",
  letter: {
    greeting: "Dear family and friends,",
    paragraphs: [
      "We would be delighted for you to join us in Wichita, Kansas to celebrate our marriage together.",
      "Here you can find travel and accommodation information. Please reach out to us if you have any questions!",
    ],
  },
} as const;

const botanica: Venue = {
  name: "Botanica, The Wichita Gardens",
  address: "701 Amidon St, Wichita, KS 67203",
  mapUrl: mapUrl("Botanica, The Wichita Gardens, 701 Amidon St, Wichita, KS 67203"),
};

// Eric confirmed the welcome party and rehearsal dinner are at Elderslie. The exact
// name and address below come from a web search and still need his confirmation.
const elderslie: Venue = {
  name: "Elderslie Farm",
  address: "3501 E 101st St N, Valley Center, KS 67147",
  mapUrl: mapUrl("Elderslie Farm, 3501 E 101st St N, Valley Center, KS 67147"),
};

export const schedule = {
  title: "The Schedule",
  // In date order.
  events: [
    {
      id: "welcome-party",
      day: "Friday, September 24",
      name: "Welcome Party",
      details:
        "We’ll have more information about the location and time closer to the date. There’s no pressure to attend, but if you are in town Friday evening, we’d love to see you at a welcome party and say hello before the big day!",
      venue: elderslie,
      venueAnnounced: false,
      guestFacing: true,
    },
    {
      id: "rehearsal-dinner",
      day: "Friday, September 24",
      name: "Rehearsal Dinner",
      venue: elderslie,
      venueAnnounced: false,
      guestFacing: false,
    },
    {
      id: "wedding",
      day: "Saturday, September 25",
      name: "Wedding Day",
      subtitle: "Ceremony & Reception",
      venue: botanica,
      venueAnnounced: true,
      guestFacing: true,
    },
  ],
} as const satisfies { title: string; events: readonly ScheduleEvent[] };

/** The events guests see, in date order. */
export const guestEvents: readonly ScheduleEvent[] = schedule.events.filter(
  (event) => event.guestFacing,
);

export const travel = {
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
        "Wichita is easiest to get around by car. But, depending on where you stay, it is possible to do the weekend without a rental car.",
        "Uber and Lyft are available, although there are fewer drivers than you may be used to in a bigger city. If you plan to use rideshare for the wedding, we recommend allowing extra time to request your ride.",
        "If you stay at any of the hotels below, there are food, coffee shops & bars within walking distance.",
      ],
    },
  ],
} as const;

export const stay = {
  title: "Hotels",
  intro: [
    "Here are three hotel options we have reserved room blocks at.",
    "To book a room with the group rate you must use the links below.",
  ],
  bookLabel: "Book",
  // Under every hotel's Book button. The earliest of the three blocks' dates.
  bookBy: "Must book by 8/23/27",
  hotels: [
    {
      id: "ambassador-hotel",
      intro: "If you want a luxury boutique hotel in the heart of Downtown:",
      name: "Ambassador Hotel Wichita Autograph Collection - Marriott",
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
      name: "Hotel At Old Town",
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
      name: "Home2 Suites by Hilton Wichita Downtown Delano",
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
      bookingUrl: "https://www.hilton.com/en/attend-my-event/eric-and-emma-wedding-block/",
    },
  ],
} as const satisfies {
  title: string;
  intro: readonly string[];
  bookLabel: string;
  bookBy: string;
  hotels: readonly Hotel[];
};

export const thingsToDo = {
  title: "Things to Do",
  activities: [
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
  food: [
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
  ],
} as const;

export const faq = {
  title: "Frequently Asked Questions",
  // Each answer is a list of paragraphs. In Emma's order.
  items: [
    {
      id: "dress-code",
      question: "What is the dress code?",
      // Emma asked for the name of the dress code in bold, on a line of its own.
      boldFirstLine: true,
      // Her two pictures of outfits follow the answer (dressCodeExamples).
      examples: true,
      answer: [
        "Elevated Cocktail Attire",
        "Dresses (mini, midi, or long), jumpsuits, suits, dress pants, and button-downs are all great options. Please no jeans!",
        "The ceremony will take place on grass, and parts of the reception will be on cobblestone, so please plan your footwear accordingly.",
        "Wear whatever you feel most comfortable in but if you need some examples of ideas here are some below!",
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
      id: "plus-ones",
      question: "Are plus ones allowed?",
      answer: ["If you have a plus one, they will be listed on your invitation."],
    },
    {
      id: "kids",
      question: "Are kids invited?",
      answer: ["No. Only children in our immediate family will be attending."],
    },
    {
      id: "indoor-or-outdoors",
      question: "Is the wedding indoors or outdoors?",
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
      id: "getting-to-wichita",
      question: "How do I get to Wichita, Kansas?",
      answer: [
        "Wichita has its own airport - Wichita Dwight D. Eisenhower National Airport - ICT. The airport is just 10 minutes away from Downtown Wichita. There are no direct flights from California to Wichita but plenty of options every day that have layovers.",
      ],
    },
    {
      id: "room-blocks",
      question: "Are there hotel room blocks?",
      answer: [
        "Yes! We’ve reserved room blocks at three hotels. Go to the travel tab and book through those links.",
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
    {
      id: "what-is-wichita-like",
      question: "What is Wichita like? Is this going to be in the middle of nowhere?",
      answer: [
        "No you little freak! Wichita has its own downtown, restaurants, coffee shops, breweries, museums, shopping, parks and nightlife. You definitely won’t be in the middle of nowhere but you’ll still get the chance to see the beautiful Great Plains if you drive around town.",
      ],
    },
    {
      id: "open-bar",
      question: "Is there an open bar?",
      answer: ["Yes, girl!"],
    },
  ],
} as const;

/** Emma's two pictures of outfits, under the dress code answer, in the order she sent them. */
export const dressCodeExamples = [
  {
    file: "dress-code-1.webp",
    width: 1080,
    height: 1920,
    alt: "Examples of outfits: men in suits in navy, charcoal, brown, olive and cream, and couples with the women in cocktail dresses.",
  },
  {
    file: "dress-code-2.webp",
    width: 1080,
    height: 1837,
    alt: "Examples of outfits: women in midi and long cocktail dresses in orange, pink, red, yellow, green, burgundy and brown.",
  },
] as const;

export const registry = {
  title: "Registry",
  note: "Coming soon!",
} as const;

export type FaqItem = (typeof faq.items)[number];
