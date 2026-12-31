import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { type PageId, pageById, pages } from "./content/pages.ts";
import { couple } from "./content/site.ts";

const names = `${couple.first} & ${couple.second}`;

/** Names the browser tab. */
export function useTabTitle(title: string): void {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

/** Names the browser tab after the page. */
export function usePageTitle(page: PageId): void {
  useTabTitle(page === "home" ? `${names} · ${couple.date}` : `${pageById(page).title} · ${names}`);
}

/** The page for the current URL, or null when there is none. */
export function useCurrentPage(): PageId | null {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/|\/$/g, "");
  return pages.find((candidate) => candidate.slug === slug)?.id ?? null;
}

/**
 * After a page change, scrolls to the top and moves focus to the new page, so
 * keyboard and screen-reader users start at its beginning.
 */
export function usePageFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const { pathname } = useLocation();
  const firstPath = useRef(pathname);

  useEffect(() => {
    if (firstPath.current === pathname) {
      return;
    }
    firstPath.current = "";
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, [pathname]);

  return ref;
}

/** Runs `onEscape` when the Escape key is pressed while `active` is true. */
export function useEscape(active: boolean, onEscape: () => void): void {
  useEffect(() => {
    if (!active) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onEscape();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onEscape]);
}
