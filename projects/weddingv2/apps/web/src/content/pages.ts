// Pages and design versions. Every page has its own URL in every version.

export type PageId = "home" | "schedule" | "travel" | "stay" | "things-to-do" | "faq" | "registry";
export type VersionId =
  | "v1"
  | "v2"
  | "v3"
  | "v4"
  | "v5"
  | "v6"
  | "v7"
  | "v8"
  | "v9"
  | "v10"
  | "v11"
  | "v12"
  | "v13"
  | "v14"
  | "v15"
  | "v16"
  | "v17"
  | "v18"
  | "v19"
  | "v20"
  | "v21"
  | "v22"
  | "v23"
  | "v24"
  | "v25"
  | "v26"
  | "v27"
  | "v28"
  | "v29"
  | "v30"
  | "v31"
  | "v32"
  | "v33"
  | "v34"
  | "v35"
  | "v36"
  | "v37";

export type Page = {
  id: PageId;
  slug: string;
  /** Navigation label. */
  label: string;
  /** Browser tab title. */
  title: string;
};

export const pages: readonly Page[] = [
  { id: "home", slug: "", label: "Home", title: "Emma & Eric" },
  { id: "schedule", slug: "schedule", label: "Schedule", title: "The Schedule" },
  { id: "travel", slug: "travel", label: "Travel", title: "Travel" },
  { id: "stay", slug: "stay", label: "Stay", title: "Where to Stay" },
  { id: "things-to-do", slug: "things-to-do", label: "Things to Do", title: "Things to Do" },
  { id: "faq", slug: "faq", label: "FAQ", title: "Frequently Asked Questions" },
  // Versions 32 and up. Emma asked for it to say "Coming soon" for now.
  { id: "registry", slug: "registry", label: "Registry", title: "Registry" },
];

/** Labels for the two halves of Travel, where a version shows them as one section. */
export const travelParts = [
  { id: "travel", label: "Getting here" },
  { id: "stay", label: "Where to stay" },
] as const satisfies readonly { id: PageId; label: string }[];

export type Version = {
  id: VersionId;
  number: string;
  name: string;
  blurb: string;
  /** 1 is the first exploration. 2 follows Emma's feedback on it. */
  round: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
};

export const versions: readonly Version[] = [
  {
    id: "v35",
    number: "35",
    name: "Newest",
    blurb: "Exactly 32, with “Coming soon!” on the Registry page.",
    round: 15,
  },
  {
    id: "v36",
    number: "36",
    name: "Newest, bigger line",
    blurb: "Exactly 33, with “Coming soon!” on the Registry page.",
    round: 15,
  },
  {
    id: "v37",
    number: "37",
    name: "Newest, first line as before",
    blurb: "Exactly 34, with “Coming soon!” on the Registry page.",
    round: 15,
  },
  {
    id: "v32",
    number: "32",
    name: "Dress code pictures",
    blurb:
      "29 with Emma’s notes: the dress code pictures, the FAQ in her order, a Registry page, and her new wording.",
    round: 14,
  },
  {
    id: "v33",
    number: "33",
    name: "Dress code pictures, bigger line",
    blurb: "30 with the same notes.",
    round: 14,
  },
  {
    id: "v34",
    number: "34",
    name: "Dress code pictures, first line as before",
    blurb: "31 with the same notes.",
    round: 14,
  },
  {
    id: "v29",
    number: "29",
    name: "All booking links",
    blurb: "Exactly 26, with the booking link for Home2 Suites.",
    round: 13,
  },
  {
    id: "v30",
    number: "30",
    name: "All booking links, bigger line",
    blurb: "Exactly 27, with the booking link for Home2 Suites.",
    round: 13,
  },
  {
    id: "v31",
    number: "31",
    name: "All booking links, first line as before",
    blurb: "Exactly 28, with the booking link for Home2 Suites.",
    round: 13,
  },
  {
    id: "v26",
    number: "26",
    name: "Date to book by",
    blurb: "Exactly 23, with “Must book by 8/23/27” under each Book button.",
    round: 12,
  },
  {
    id: "v27",
    number: "27",
    name: "Date to book by, bigger line",
    blurb: "Exactly 24, with “Must book by 8/23/27” under each Book button.",
    round: 12,
  },
  {
    id: "v28",
    number: "28",
    name: "Date to book by, first line as before",
    blurb: "Exactly 25, with “Must book by 8/23/27” under each Book button.",
    round: 12,
  },
  {
    id: "v23",
    number: "23",
    name: "Dress code and parking",
    blurb:
      "22 with the new dress code answer, the parking question, the shorter plus-one answer, and the group rate line in bold, a size bigger.",
    round: 11,
  },
  {
    id: "v24",
    number: "24",
    name: "Bigger line",
    blurb: "Exactly 23, with the line about the group rate as big as the hotel names.",
    round: 11,
  },
  {
    id: "v25",
    number: "25",
    name: "First line as before",
    blurb: "Exactly 23, with “Here are three hotel options…” above the hotels, as before.",
    round: 11,
  },
  {
    id: "v22",
    number: "22",
    name: "Names in the tab",
    blurb: "Exactly 21, with Eric & Emma in the browser tab too.",
    round: 10,
  },
  {
    id: "v21",
    number: "21",
    name: "Eric & Emma",
    blurb: "20 with Eric first, Botanica’s address underlined, the RSVP question and round petals.",
    round: 9,
  },
  {
    id: "v18",
    number: "18",
    name: "Booking links",
    blurb: "17 with two booking links, the new hotel details, faster handwriting and a period.",
    round: 8,
  },
  {
    id: "v19",
    number: "19",
    name: "Links, bullets in a line",
    blurb: "Exactly 18, with small bullet points under each hotel, one under the other.",
    round: 8,
  },
  {
    id: "v20",
    number: "20",
    name: "Links, centered bullets",
    blurb: "Exactly 18, with a small bullet point in front of each centered line.",
    round: 8,
  },
  {
    id: "v17",
    number: "17",
    name: "Still flowers",
    blurb: "14 with no flowers moving, and the note about grass in the dress code answer.",
    round: 7,
  },
  {
    id: "v14",
    number: "14",
    name: "Still bouquet",
    blurb:
      "13 with a still bouquet, quicker handwriting, lime leaves and a squiggle in the schedule.",
    round: 6,
  },
  {
    id: "v15",
    number: "15",
    name: "Bullets in a line",
    blurb: "Exactly 14, with small bullet points under each hotel, one under the other.",
    round: 6,
  },
  {
    id: "v16",
    number: "16",
    name: "Centered bullets",
    blurb: "Exactly 14, with a small bullet point in front of each centered line.",
    round: 6,
  },
  {
    id: "v13",
    number: "13",
    name: "Thin squiggle",
    blurb: "Exactly 12, with the squiggle from the first website in place of the brush strokes.",
    round: 5,
  },
  {
    id: "v12",
    number: "12",
    name: "Handwritten",
    blurb:
      "11, with a tagline that is handwritten, flowers at the bottom, and no photos on Things to Do.",
    round: 5,
  },
  {
    id: "v11",
    number: "11",
    name: "Brush strokes",
    blurb: "10, with Emma’s brush squiggles, her new hotel descriptions and more space above them.",
    round: 5,
  },
  {
    id: "v10",
    number: "10",
    name: "Emma’s PDF",
    blurb: "08 with everything in her PDF, and looping squiggles that draw once and stay still.",
    round: 5,
  },
  {
    id: "v8",
    number: "08",
    name: "Animated, no photos of you",
    blurb:
      "Squiggly lines, swaying flowers and a tagline that writes itself. Photos of places only.",
    round: 4,
  },
  {
    id: "v9",
    number: "09",
    name: "Animated, with your photos",
    blurb: "The same, with your photo on the homepage and the one at Cowtown.",
    round: 4,
  },
  {
    id: "v6",
    number: "06",
    name: "Exactly Emma’s update",
    blurb: "Her new Canva pages as she laid them out: new wording, the photo, the serif names.",
    round: 3,
  },
  {
    id: "v7",
    number: "07",
    name: "Recommended",
    blurb: "The same pages with type sizes and spacing tuned for computers and phones.",
    round: 3,
  },
  {
    id: "v4",
    number: "04",
    name: "As Emma made it",
    blurb: "Her Canva, panel for panel: her fonts, her coral, her scroll. One spot for a photo.",
    round: 2,
  },
  {
    id: "v5",
    number: "05",
    name: "The same, no photo",
    blurb: "Exactly 04, with nothing added to her homepage.",
    round: 2,
  },
  {
    id: "v1",
    number: "01",
    name: "As is",
    blurb: "Emma’s Canva design, page for page. Same type, palette and florals, split into pages.",
    round: 1,
  },
  {
    id: "v2",
    number: "02",
    name: "Riffed",
    blurb: "The same design, come alive. Swaying florals, drifting petals and paper you can feel.",
    round: 1,
  },
  {
    id: "v3",
    number: "03",
    name: "Super riffed",
    blurb: "The invitation suite, opened on a garden-party table in dappled light.",
    round: 1,
  },
];

/** The first wedding website, before this one. It is its own site, at its own address. */
export const firstSite = {
  url: "https://emmaand.ericventor.com",
  name: "The first website",
  blurb: "The original site, with its sunflower and poppies. It has its own address.",
} as const;

export function pagePath(version: VersionId, page: PageId): string {
  const slug = pages.find((candidate) => candidate.id === page)?.slug ?? "";
  return slug === "" ? `/${version}` : `/${version}/${slug}`;
}

export function pageById(id: PageId): Page {
  const page = pages.find((candidate) => candidate.id === id);
  if (!page) {
    throw new Error(`Unknown page: ${id}`);
  }
  return page;
}
