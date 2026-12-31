export type PageId = "home" | "schedule" | "travel" | "stay" | "things-to-do" | "faq" | "registry";

export type Page = {
  id: PageId;
  slug: string;
  /** Navigation label. */
  label: string;
  /** Browser tab title. The homepage has the date in its place. */
  title: string;
};

export const pages: readonly Page[] = [
  { id: "home", slug: "", label: "Home", title: "Home" },
  { id: "schedule", slug: "schedule", label: "Schedule", title: "The Schedule" },
  { id: "travel", slug: "travel", label: "Travel", title: "Travel" },
  // The hotels, which are the second half of Travel.
  { id: "stay", slug: "stay", label: "Stay", title: "Where to Stay" },
  { id: "things-to-do", slug: "things-to-do", label: "Things to Do", title: "Things to Do" },
  { id: "faq", slug: "faq", label: "FAQ", title: "Frequently Asked Questions" },
  { id: "registry", slug: "registry", label: "Registry", title: "Registry" },
];

/** The menu, in Emma's order. */
export const menu: readonly PageId[] = [
  "home",
  "schedule",
  "travel",
  "faq",
  "things-to-do",
  "registry",
];

export function pageById(id: PageId): Page {
  const page = pages.find((candidate) => candidate.id === id);
  if (!page) {
    throw new Error(`Unknown page: ${id}`);
  }
  return page;
}

export function pagePath(id: PageId): string {
  return `/${pageById(id).slug}`;
}
