// Versions 10 to 13 are one design. Each is the version before it plus one round
// of Emma's notes, so every round stays online and she can compare them.

import { useVariant } from "../v4/V4Layout.tsx";

export type Edition = {
  /** The line the squiggles are drawn with. The flourish is the first website's. */
  squiggle: "loops" | "brush" | "flourish";
  /** The hotel descriptions: from her PDF, or from her note after it. */
  hotels: "pdf" | "updated";
  /** More space between a hotel's address and its description. */
  roomyHotels: boolean;
  /** "Meet us in Kansas?" is written with a pen, or wiped in word by word. */
  tagline: "pen" | "wipe";
  /** Where the flowers are on the FAQ and Things to Do. */
  flowers: "beside" | "bottom";
  /** The photos on Things to Do. */
  thingPhotos: boolean;
};

const pdf: Edition = {
  squiggle: "loops",
  hotels: "pdf",
  roomyHotels: false,
  tagline: "wipe",
  flowers: "beside",
  thingPhotos: true,
};
const brush: Edition = { ...pdf, squiggle: "brush", hotels: "updated", roomyHotels: true };
const handwritten: Edition = { ...brush, tagline: "pen", flowers: "bottom", thingPhotos: false };

export const editions = {
  v10: pdf,
  v11: brush,
  v12: handwritten,
  v13: { ...handwritten, squiggle: "flourish" },
} as const satisfies Record<string, Edition>;

export function useEdition(): Edition {
  const { id } = useVariant();
  if (!(id in editions)) {
    throw new Error(`${id} is not one of versions 10 to 13.`);
  }
  return editions[id as keyof typeof editions];
}
