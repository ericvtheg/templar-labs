import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { menu, pageById, pagePath } from "./content/pages.ts";
import { useCurrentPage, useEscape, usePageFocus } from "./hooks.ts";

function Nav() {
  const page = useCurrentPage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEscape(open, close);

  // Close the menu when its link has taken effect.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the path is the trigger
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (open) {
      closeRef.current?.focus();
    }
  }, [open]);

  // Travel and the hotels are one page, as Emma designed it.
  const current = page === "stay" ? "travel" : page;
  const links = menu.map((link) => (
    <Link
      key={link}
      to={pagePath(link)}
      aria-current={link === current ? "page" : undefined}
      onClick={() => setOpen(false)}
    >
      {pageById(link).label}
    </Link>
  ));

  return (
    <header className="nav">
      <nav className="nav__links" aria-label="Main">
        {links}
      </nav>

      <button
        ref={toggleRef}
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(true)}
      >
        Menu
      </button>

      {open && (
        <div id={menuId} className="menu" role="dialog" aria-modal="true" aria-label="Menu">
          <button ref={closeRef} type="button" className="menu__close" onClick={close}>
            Close
          </button>
          <nav aria-label="Main">{links}</nav>
        </div>
      )}
    </header>
  );
}

export function Layout() {
  const stageRef = usePageFocus<HTMLDivElement>();

  return (
    <div className="site">
      <Nav />
      <div ref={stageRef} tabIndex={-1} className="stage">
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
