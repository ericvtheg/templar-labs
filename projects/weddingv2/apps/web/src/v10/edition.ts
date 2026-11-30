import { useVariant } from "../v4/V4Layout.tsx";
import { type Edition, type EditionId, editions } from "./editions.ts";

/** What the version on screen has. See editions.ts. */
export function useEdition(): Edition {
  const { id } = useVariant();
  if (!(id in editions)) {
    throw new Error(`${id} is not in editions.ts.`);
  }
  return editions[id as EditionId];
}
