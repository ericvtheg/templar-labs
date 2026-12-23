// The current wording, for versions 10 and up.
//
// Source of truth: Emma's four-page "Wedding Website Save the Dates (1).pdf",
// with Eric's subsequent hotel-description wording taking precedence.
// The private source PDF is not checked into this public repository.
// The text is transcribed exactly, except for these typo fixes:
//   - Letter: "accomadation" -> "accommodation"
//   - Travel: "plently of options" -> "plenty of options"
//   - Things to Do: "where you can find grab a coffee" -> "where you can grab a coffee"
//   - FAQ: "options everyday" -> "options every day"
//
// The PDF has no booking URLs. They came from Eric, one hotel at a time. Versions 10
// to 17 show the hotels in site-round-7.ts, and version 10 the PDF's descriptions of
// them, which are in site-pdf.ts. Versions 18 to 28, which have no link for Home2
// Suites yet, show the hotels in site-round-12.ts.
//
// Versions 10 to 22 keep their line above the hotels, and 21 and 22 their FAQ, in
// site-round-9.ts.
//
// Emma's notes on 29 to 31 (versions 32 and up) are her wording, with one change:
//   - Dress code: "wear whatever you feel..." -> "Wear whatever you feel..."
// Versions up to 31 keep the letter, Saturday's name, Getting around and the FAQ
// those notes changed in site-round-13.ts.
//
// The note on 32 to 34 (versions 35 and up) adds "!" to the Registry page's "Coming
// soon". Versions 32 to 34 keep "Coming soon" in site-round-14.ts.
//
// Versions 1 to 5 keep site-round-2.ts. Versions 6 to 9 keep site-round-3.ts,
// preserving their historical wording and measured line breaks.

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
  /** Short lines shown under the time. */
  notes: readonly string[];
  /** A longer paragraph, used when the details are not final. */
  details?: string;
  venue: Venue;
  /** False hides the venue until the couple is ready to share it. */
  venueAnnounced: boolean;
  venueNote?: string;
  /** False keeps the event off the site (for example the rehearsal dinner). */
  guestFacing: boolean;
};

export type Hotel = {
  id: string;
  /** The PDF's introduction; optional for older hotels using the shared button. */
  intro?: string;
  name: readonly string[];
  address: string;
  mapUrl: string;
  notes: readonly string[];
  /** Null shows a placeholder button until the room-block link exists. */
  bookingUrl: string | null;
};

function mapUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export const couple = {
  first: "Emma",
  second: "Eric",
  fullNames: "Emma Starks & Eric Ventor",
  date: "September 25, 2027",
  dateIso: "2027-09-25",
  place: "Wichita, Kansas",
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
  // In date order, as Emma's design now has them.
  events: [
    {
      id: "welcome-party",
      day: "Friday, September 24",
      name: "Welcome Party",
      notes: [],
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
      notes: [],
      venue: elderslie,
      venueAnnounced: false,
      guestFacing: false,
    },
    {
      id: "wedding",
      day: "Saturday, September 25",
      name: "Wedding Day",
      subtitle: "Ceremony & Reception",
      notes: [],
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
    "We’ve reserved room blocks at these hotels.",
    "To book a room with the group rate you must use the links below.",
  ],
  // The shared button also serves v1-v7; keep its existing accessible label.
  bookLabel: "Book a room",
  bookPendingNote: "Booking link coming soon",
  // Under every hotel's Book button, from version 26 on.
  bookBy: "Must book by 8/23/27",
  hotels: [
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
      bookingUrl: "https://www.hilton.com/en/attend-my-event/eric-and-emma-wedding-block/",
    },
  ],
} as const satisfies {
  title: string;
  intro: readonly string[];
  bookLabel: string;
  bookPendingNote: string;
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
      photo: {
        file: "dead-center-vintage.jpg",
        alt: "Racks of colorful vintage clothes inside Dead Center Vintage.",
        ofUs: false,
      },
    },
    {
      id: "chisholm-creek-park",
      title: "Go for a walk at Chisholm Creek Park",
      text: "Explore the trails, enjoy some Kansas nature, and keep an eye out for the local wildlife. You might even spot a few deer!",
      photo: {
        file: "chisholm-creek-park.jpg",
        alt: "A pink sunset over a wide green field at Chisholm Creek Park.",
        ofUs: false,
      },
    },
    {
      id: "watermark-books",
      title: "Shop at Watermark Books",
      text: "A cozy independent bookstore where you can grab a coffee, and wander around for a bit.",
      photo: {
        file: "watermark-books.jpg",
        alt: "The green storefront of Watermark Books & Café, with tables outside.",
        ofUs: false,
      },
    },
    {
      id: "cowtown",
      title: "Visit Cowtown",
      text: "Experience what life was like in Wichita during the 1800s at this living history museum.",
      photo: {
        file: "cowtown.jpg",
        alt: "Emma and Eric at Cowtown at night, smiling beside people dressed in 1800s costume.",
        // Emma and Eric are in this one. It shows only in versions with photos of them.
        ofUs: true,
      },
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
  shortTitle: "FAQ",
  // Each answer is a list of paragraphs. In the order of Emma's note on 29 to 31.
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

export type Activity = (typeof thingsToDo.activities)[number];
export type FaqItem = (typeof faq.items)[number];
