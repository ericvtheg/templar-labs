import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/libre-caslon-text/latin-400.css";
import "./style.css";
import {
  Anchor,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Flower2,
  GitFork,
  Glasses,
  Heart,
  Images,
  Landmark,
  List,
  MapPin,
  Maximize2,
  Minus,
  Plus,
  Printer,
  Scissors,
  Search,
  Ship,
  Spool,
  TreeDeciduous,
  X,
} from "lucide-react";
import { type ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  type Clipping,
  clippingIds,
  clippings,
  gallery,
  type Id,
  ids,
  type Picture,
  person,
  pictures,
  relatives,
  type Source,
  searchPeople,
  sourceIds,
  sources,
} from "./archive.ts";

const symbols = {
  bengt: TreeDeciduous,
  johan: BookOpen,
  svea: Flower2,
  helmer: TreeDeciduous,
  augustsdotter: BookOpen,
  jonas: TreeDeciduous,
  beata: Flower2,
  august: Landmark,
  kristina: Flower2,
  andreas: BookOpen,
  maja: TreeDeciduous,
  gustaf: Landmark,
  malmqvist: Flower2,
  anders: Landmark,
  katrina: TreeDeciduous,
  alma: Flower2,
  sven: BookOpen,
  matilda: Flower2,
  karl: BookOpen,
  manuel: Anchor,
  delphine: BookOpen,
  ethel: Spool,
  joseph: Landmark,
  "manuel-elder": Ship,
  sylvia: BookOpen,
  alexander: Glasses,
  margaret: Scissors,
  mary: Flower2,
  louis: Ship,
  anne: TreeDeciduous,
  carole: Heart,
};
function Emblem({ entry: id }: { entry: Id }) {
  if (id === "bengt") {
    return <img className="emblem" alt="" src="/images/bengt.jpg" />;
  }
  const Icon = symbols[id];
  return (
    <span className={`emblem ${person(id).branch.toLowerCase()}`}>
      <Icon size={24} strokeWidth={1.45} aria-hidden="true" />
    </span>
  );
}

function External({ url, children }: { url: string; children: ReactNode }) {
  return (
    <a className="external" href={url} target="_blank" rel="noreferrer">
      {children}
      <ExternalLink aria-hidden="true" size={14} />
    </a>
  );
}
function PersonLink({ entry: id, role }: { entry: Id; role?: string }) {
  const p = person(id);
  return (
    <a href={`#person/${id}`} className="person-link">
      <Emblem entry={id} />
      <span>
        <strong>{p.name}</strong>
        <small>{role ?? p.byline}</small>
      </span>
      <ChevronRight className="disclosure" aria-hidden="true" size={16} />
    </a>
  );
}
function ArchiveLink({ entry: id, expanded = false }: { entry: Source; expanded?: boolean }) {
  const s = sources[id];
  return (
    <div className="source">
      <small>{s.publisher}</small>
      <External url={s.url}>{s.title}</External>
      {expanded && <p>{s.note}</p>}
    </div>
  );
}

function Hero() {
  const [index, show] = useState(0);
  const id = gallery[index] ?? "new-bedford";
  const scene = pictures[id];
  return (
    <section
      className={`hero photo-${id}`}
      aria-label="Views from the archives"
      aria-roledescription="carousel"
    >
      <img key={id} src={`/images/${id}.webp`} alt={scene.description} fetchPriority="high" />
      <div className="title">
        <h1>
          The Ventor <em>Family</em>
        </h1>
      </div>
      <div className="hero-caption width">
        <a href={`#picture/${id}`} aria-live="polite">
          <MapPin size={16} aria-hidden="true" />
          {scene.title} · {scene.year}
        </a>
        <div className="arrows">
          <button
            type="button"
            aria-label="Previous photograph"
            onClick={() => show((index + gallery.length - 1) % gallery.length)}
          >
            <ChevronLeft />
          </button>
          <div className="ticks" aria-hidden="true">
            {gallery.map((g) => (
              <i className={id === g ? "selected" : ""} key={g} />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next photograph"
            onClick={() => show((index + 1) % gallery.length)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

function People({ query }: { query: string }) {
  const matches = searchPeople(query);
  return (
    <div className="people-list">
      {matches.map((id) => (
        <PersonLink entry={id} key={id} />
      ))}
      {!matches.length && (
        <p role="status">
          No public entry matches that search. Try a surname, place or occupation.
        </p>
      )}
    </div>
  );
}
function FindPerson({ query, change }: { query: string; change: (s: string) => void }) {
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    field.current?.focus();
  }, []);
  return (
    <section className="finding">
      <h2>Search the archive</h2>
      <label className="searchbox">
        <Search aria-hidden="true" size={19} />
        <input
          ref={field}
          type="search"
          aria-label="Search names and stories"
          placeholder="A name, place or occupation"
          value={query}
          onChange={(event) => change(event.target.value)}
        />
      </label>
      <People query={query} />
    </section>
  );
}

const paternal: Id[] = ["manuel", "delphine"];
const maternal: Id[] = ["bengt"];
const grandparents = [...paternal, ...maternal];

function parentIds(id: Id): Id[] {
  return person(id).parents.filter((key): key is Id => ids.includes(key as Id));
}

function expandable(id: Id): Id[] {
  const parents = parentIds(id);
  return parents.length ? [id, ...parents.flatMap(expandable)] : [];
}
const withParents = grandparents.flatMap(expandable);

type TreeState = { open: ReadonlySet<Id>; toggle: (id: Id) => void };

function Ancestors({
  entries,
  state,
  first = false,
}: {
  entries: Id[];
  state: TreeState;
  first?: boolean;
}) {
  return (
    <ul className={first ? "first-generation" : "earlier-generation"}>
      {entries.map((id) => {
        const parents = parentIds(id);
        const expanded = state.open.has(id);
        const label = parents.length === 1 ? "Parent" : "Parents";
        return (
          <li key={id}>
            <PersonLink entry={id} />
            {parents.length > 0 && (
              <>
                <button
                  type="button"
                  className="show-parents"
                  aria-expanded={expanded}
                  aria-label={`${expanded ? "Hide" : "Show"} ${label.toLowerCase()} of ${person(id).name}`}
                  onClick={() => state.toggle(id)}
                >
                  {expanded ? <Minus size={14} /> : <Plus size={14} />}
                  {label}
                </button>
                {expanded && <Ancestors entries={parents} state={state} />}
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Tree() {
  const note = useRef<HTMLHeadingElement>(null);
  const fatherId = useId();
  const motherId = useId();
  const [open, setOpen] = useState(
    () => new Set<Id>(window.matchMedia("(max-width: 760px)").matches ? [] : grandparents),
  );
  const all = withParents.every((id) => open.has(id));
  function toggle(id: Id) {
    setOpen((previous) => {
      const next = new Set(previous);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }
  const state = { open, toggle };
  return (
    <>
      <div className="tree-actions">
        <button type="button" onClick={() => setOpen(new Set(all ? [] : withParents))}>
          {all ? <Minus size={16} /> : <Plus size={16} />}
          {all ? "Collapse all" : "Expand all"}
        </button>
        <button
          type="button"
          onClick={() => {
            note.current?.focus({ preventScroll: true });
            note.current?.scrollIntoView({ block: "center" });
          }}
        >
          How they connect
        </button>
      </div>
      <div className="family-chart">
        <h3 className="tree-root">
          <span aria-hidden="true">EV</span>Eric Ventor
        </h3>
        <div className="lineages">
          <section className="paternal" aria-labelledby={fatherId}>
            <h4 id={fatherId}>
              Father’s side <small>Possible paternal grandparents</small>
            </h4>
            <Ancestors entries={paternal} state={state} first />
          </section>
          <section aria-labelledby={motherId}>
            <h4 id={motherId}>
              Mother’s side <small>Maternal grandfather</small>
            </h4>
            <Ancestors entries={maternal} state={state} first />
          </section>
        </div>
      </div>
      <aside className="tree-note">
        <div>
          <h3 ref={note} tabIndex={-1}>
            How these families connect
          </h3>
          <p>
            <strong>Father’s side.</strong> The dashed line marks an open question. A California
            index pairs Manuel Ventor and Delphine J. Matusek. The two children in the census
            records may be that couple. Their connection to Eric’s father still needs confirmation.
          </p>
          <p>
            <strong>Mother’s side.</strong> Eric identified his grandfather Bengt Fasth in this
            portrait. His signature appears to end in an h. The family read Fast in the Flo parish
            book. The names of his parents, Johan Algot Fast and Svea Katarina Stockman, come from
            that transcription and await a second reading.
          </p>
        </div>
        <Portrait />
      </aside>
      <section className="siblings">
        <h3>Brothers and sisters</h3>
        <div className="people-list">
          {(["manuel", "svea", "gustaf"] as const).flatMap((entry) =>
            relatives(entry)
              .filter((relative) => relative.role === "Sibling")
              .map(({ id }) => <PersonLink entry={id} key={id} />),
          )}
        </div>
      </section>
    </>
  );
}

function Portrait() {
  return (
    <figure className="portrait">
      <a href="#portrait" aria-label="Enlarge Bengt’s portrait">
        <img
          src="/images/bengt.jpg"
          alt="Bengt Fasth in a dark suit and tie. An embossed seal crosses his lapel."
        />
        <Maximize2 size={17} />
      </a>
      <figcaption>
        Bengt Fasth · Undated passport portrait
        <br />
        Ventor family collection
      </figcaption>
    </figure>
  );
}

function Landscape({ entry: id }: { entry: Picture }) {
  const pic = pictures[id];
  return (
    <figure className="landscape">
      <a href={`#picture/${id}`} aria-label={`Enlarge ${pic.title}`}>
        <img loading="lazy" src={`/images/${id}.webp`} alt={pic.description} />
        <Maximize2 size={17} />
      </a>
      <figcaption>
        {pic.title} · {pic.year}
        <br />
        {pic.credit}, Library of Congress
      </figcaption>
    </figure>
  );
}

function Scan({ entry: id }: { entry: Clipping }) {
  const scan = clippings[id];
  return (
    <figure className="scan">
      <a href={`#scan/${id}`} aria-label={`Enlarge ${scan.title}`}>
        <span>
          <img
            loading="lazy"
            className={id === "portugal" ? "right-column" : undefined}
            src={`/images/${id}.webp`}
            alt={scan.reading}
          />
        </span>
        <Maximize2 size={16} />
      </a>
      <figcaption>
        <b>{scan.title}</b>
        <span>
          {scan.source === "cook" ? "Chicago" : "Mattapoisett"} · 1950 census · {scan.lines}
        </span>
      </figcaption>
    </figure>
  );
}

function GalleryItem({
  entry: id,
  scan,
  portrait = false,
}: {
  entry?: Picture;
  scan?: Clipping;
  portrait?: boolean;
}) {
  const [zoom, setZoom] = useState(1);
  const record = scan ? clippings[scan] : null;
  const picture = id ? pictures[id] : null;
  const title = portrait ? "Bengt Fasth" : (picture?.title ?? record?.title);
  return (
    <div className="large-item">
      <div className="zoom-bar">
        <h2>{title}</h2>
        <div>
          <button
            type="button"
            title="Zoom out"
            disabled={zoom <= 1}
            onClick={() => setZoom(zoom - 0.5)}
          >
            <Minus />
          </button>
          <output>{zoom * 100}%</output>
          <button
            type="button"
            title="Zoom in"
            disabled={zoom >= 4}
            onClick={() => setZoom(zoom + 0.5)}
          >
            <Plus />
          </button>
        </div>
      </div>
      <section
        className={portrait ? "zoom-scroll portrait-scroll" : "zoom-scroll"}
        aria-label="Scrollable image"
      >
        <img
          alt={
            portrait
              ? "Bengt Fasth in a dark suit and tie"
              : (picture?.description ?? record?.reading)
          }
          src={portrait ? "/images/bengt.jpg" : `/images/${id ?? scan}.webp`}
          style={{ width: `${zoom * 100}%` }}
        />
      </section>
      {portrait && (
        <div className="reading">
          <span className="overline">Private family collection · Date unknown</span>
          <p>
            Eric Ventor identified his maternal grandfather, Bengt Fasth. The portrait is a detail
            from a Swedish passport. The original page remains with the family.
          </p>
        </div>
      )}
      {record && (
        <div className="reading">
          <span className="overline">Reading the entry · {record.lines}</span>
          <p>{record.reading}</p>
          <ArchiveLink entry={record.source} expanded />
        </div>
      )}
      {picture && (
        <div className="reading">
          <span className="overline">Historical view · {picture.year}</span>
          <p>
            {picture.description} This image shows the setting. It does not identify any family
            members.
          </p>
          <External url={picture.url}>{picture.credit} · Library of Congress</External>
        </div>
      )}
    </div>
  );
}

function Profile({ entry: id }: { entry: Id }) {
  const p = person(id);
  return (
    <article className="profile">
      <div className="profile-heading">
        <Emblem entry={id} />
        <div>
          <span className="overline">{p.branch} branch</span>
          <h2>{p.name}</h2>
          <span>{p.byline}</span>
        </div>
      </div>
      {id === "bengt" && <Portrait />}
      <h3>{p.life}</h3>
      {p.transcription && (
        <p>
          {p.transcription.map((part) =>
            typeof part === "string" ? (
              part
            ) : (
              <External key={part.text} url={sources[part.source].url}>
                {part.text}
              </External>
            ),
          )}
        </p>
      )}
      {p.story.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {p.scans.map((key) => (
        <Scan entry={key} key={key} />
      ))}
      {p.question && (
        <aside className="question">
          <span className="overline">What remains open</span>
          <p>{p.question}</p>
        </aside>
      )}
      <h3>Family connections</h3>
      {id === "bengt" && (
        <a href="#tree" className="person-link">
          <TreeDeciduous aria-hidden="true" />
          <span>
            <strong>Eric Ventor’s maternal line</strong>
            <small>Bengt → Eric’s mother → Eric</small>
          </span>
          <ChevronRight className="disclosure" aria-hidden="true" size={16} />
        </a>
      )}
      <div className="relations">
        {relatives(id).map((r) => (
          <PersonLink entry={r.id} key={r.id} role={r.role} />
        ))}
      </div>
      <h3>From the archives</h3>
      {id === "bengt" && (
        <p>
          Eric Ventor supplied the family portrait and identified Bengt. This view of Stockholm
          shows the city decades before Bengt’s birth.
        </p>
      )}
      {p.picture && <Landscape entry={p.picture} />}
      {p.evidence.map((key) => (
        <ArchiveLink key={key} entry={key} expanded />
      ))}
    </article>
  );
}

function Records() {
  return (
    <section className="collection width">
      <span className="overline">The collection</span>
      <h1>
        Original <em>records</em>
      </h1>
      <p>
        Open a handwritten entry to enlarge it or read a summary. Each entry links to the full
        census sheet.
      </p>
      <div className="record-portrait">
        <Portrait />
        <div>
          <span className="overline">Family photograph</span>
          <h2>A clue in a passport stamp</h2>
          <p>
            A three-crown seal on a family document points to a Swedish district. The photograph has
            no visible date.
          </p>
          <PersonLink entry="bengt" />
        </div>
      </div>
      <h2>From the census</h2>
      <div className="scans">
        {clippingIds.map((id) => (
          <Scan entry={id} key={id} />
        ))}
      </div>
      <h2>Sources and research notes</h2>
      <div className="sources">
        {sourceIds.map((id) => (
          <ArchiveLink entry={id} expanded key={id} />
        ))}
      </div>
      <h2>Places in the archive</h2>
      <p>
        These photographs and prints show the places in the stories. The people in them are
        unidentified.
      </p>
      <div className="photographs">
        {gallery.map((id) => (
          <Landscape key={id} entry={id} />
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <article className="story width">
      <div className="prose">
        <span className="overline">A family story · April 1950</span>
        <h1>
          One day <em>apart</em>
        </h1>
        <p className="lead">
          In two different states, two census takers opened fresh sheets on consecutive days. One
          wrote down Manuel’s name. The other wrote down Delphine’s.
        </p>
      </div>
      <Landscape entry="harbor" />
      <div className="prose">
        <span className="overline">April 19 · Mattapoisett, Massachusetts</span>
        <h2>A stitcher and a mason</h2>
        <p>
          Joseph and Ethel Ventor appear on lines 24 and 25. Their four children follow, with Manuel
          first. Ethel spent her working week stitching garments. Joseph worked 48 hours doing odd
          jobs as a mason.
        </p>
        <Scan entry="ventor" />
        <p>
          At the bottom of the page the handwriting gets smaller. The census taker had extra
          questions for every fifth person on this sheet. Joseph happened to be one of them. Where
          were his parents born?
        </p>
        <Scan entry="portugal" />
        <p>
          Twice, the same answer. Both parents were born in Portugal. Joseph himself was born in
          Massachusetts. That small detail survived because of where his name happened to fall on
          the form.
        </p>
        <PersonLink entry="joseph" />
      </div>
      <Landscape entry="chicago" />
      <div className="prose">
        <span className="overline">April 20 · Chicago, Illinois</span>
        <h2>Three generations under one roof</h2>
        <p>
          On the next day’s sheet, Alexander Matusek worked in shipping and Margaret ran a beauty
          shop. They each put in forty hours. Below them the census taker listed four daughters.
          Delphine was the youngest.
        </p>
        <Scan entry="matusek" />
        <p>
          The last person in the household was Mary Fedorug. The form called her Alexander’s
          mother-in-law. More than half a century later, a California newspaper printed Margaret’s
          obituary. It named both her mother Mary and her daughter Delphine.
        </p>
        <PersonLink entry="margaret" />
      </div>
      <Landscape entry="los-angeles" />
      <div className="prose">
        <span className="overline">Los Angeles County · The connecting record</span>
        <h2>Two names on one entry</h2>
        <p>
          In California, a single index entry puts Manuel Ventor and Delphine J. Matusek together.
          It’s a promising connection. The index does not identify their parents, so the two
          childhood households remain a working match.
        </p>
        <p>
          The dates at the top of the census pages tell us when the enumerators began those sheets.
          We don’t know when Manuel and Delphine first met.
        </p>
        <h3>Read the sources</h3>
        {(["plymouth", "cook", "margaret", "couple"] as const).map((id) => (
          <ArchiveLink key={id} entry={id} />
        ))}
      </div>
    </article>
  );
}

const pages = ["tree", "list", "story", "records"] as const;
type Page = (typeof pages)[number];
type Detail =
  | { type: "person"; id: Id }
  | { type: "scan"; id: Clipping }
  | { type: "picture"; id: Picture }
  | { type: "search" }
  | { type: "portrait" };
function detail(hash: string): Detail | null {
  const [type, value] = hash.split("/");
  if (type === "search" || type === "portrait") {
    return { type };
  }
  if (type === "person" && ids.includes(value as Id)) {
    return { type, id: value as Id };
  }
  if (type === "scan" && clippingIds.includes(value as Clipping)) {
    return { type, id: value as Clipping };
  }
  if (type === "picture" && gallery.includes(value as Picture)) {
    return { type, id: value as Picture };
  }
  return null;
}
function getLocation() {
  const hash = window.location.hash.slice(1);
  const selected = detail(hash);
  const page: Page =
    pages.find((item) => item === hash) ?? (selected ? history.state?.page : undefined) ?? "tree";
  return { page, selected, hash, depth: selected ? Number(history.state?.depth ?? 0) : 0 };
}
function useRoute() {
  const [route, refresh] = useState(getLocation);
  useEffect(() => {
    function update() {
      refresh(getLocation());
    }
    function follow(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }
      const link = event.target.closest("a");
      const href = link?.getAttribute("href");
      if (!href?.startsWith("#")) {
        return;
      }
      const hash = href.slice(1);
      event.preventDefault();
      const current = getLocation();
      const isDetail = Boolean(detail(hash));
      if (hash !== current.hash) {
        history.pushState(
          isDetail ? { page: current.page, depth: current.depth + 1 } : null,
          "",
          href,
        );
      }
      update();
      if (!isDetail) {
        if (hash === "list" || hash === "tree") {
          requestAnimationFrame(() => document.querySelector(".explore")?.scrollIntoView());
        } else {
          window.scrollTo(0, 0);
        }
      }
    }
    window.addEventListener("hashchange", update);
    window.addEventListener("popstate", update);
    document.addEventListener("click", follow);
    return () => {
      window.removeEventListener("hashchange", update);
      window.removeEventListener("popstate", update);
      document.removeEventListener("click", follow);
    };
  }, []);
  function dismiss(all = true) {
    if (route.depth > 0) {
      history.go(all ? -route.depth : -1);
      return;
    }
    history.replaceState(null, "", `#${route.page}`);
    refresh(getLocation());
  }
  return { route, dismiss };
}

function Panel({
  selected,
  depth,
  dismiss,
}: {
  selected: Detail;
  depth: number;
  dismiss: (all?: boolean) => void;
}) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [copied, setCopy] = useState("");
  const [query, change] = useState("");
  const big =
    selected.type === "scan" || selected.type === "picture" || selected.type === "portrait";
  const key = "id" in selected ? selected.type + selected.id : selected.type;
  useLayoutEffect(() => {
    const modal = dlg.current;
    modal?.showModal();
    return () => modal?.close();
  }, []);
  useLayoutEffect(() => {
    const modal = dlg.current;
    if (!modal || !key) {
      return;
    }
    setCopy("");
    modal.scrollTop = 0;
    modal.querySelector<HTMLButtonElement>(".close")?.focus({ preventScroll: true });
    if (key === "search") {
      modal.querySelector("input")?.focus();
    }
  }, [key]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopy("Link copied");
    } catch {
      setCopy("Copy from address bar");
    }
  }
  return (
    <dialog
      ref={dlg}
      className={big ? "viewer" : ""}
      onCancel={(e) => {
        e.preventDefault();
        dismiss(false);
      }}
      aria-label={
        selected.type === "person"
          ? person(selected.id).name
          : selected.type === "picture"
            ? pictures[selected.id].title
            : selected.type === "scan"
              ? clippings[selected.id].title
              : selected.type === "portrait"
                ? "Bengt Fasth"
                : "Search the archive"
      }
    >
      <div className="panel-bar">
        {depth > 1 ? (
          <button type="button" onClick={() => dismiss(false)}>
            <ChevronLeft size={15} />
            Back
          </button>
        ) : (
          <span className="overline">Family archive</span>
        )}
        <div>
          {selected.type !== "search" && (
            <button type="button" onClick={copy} aria-live="polite">
              {copied === "Link copied" ? <Check size={16} /> : <Copy size={16} />}
              {copied || "Copy link"}
            </button>
          )}
          <button type="button" className="close" aria-label="Close" onClick={() => dismiss()}>
            <X size={21} />
          </button>
        </div>
      </div>
      <div key={key} className="panel-body">
        {selected.type === "person" && <Profile entry={selected.id} />}
        {selected.type === "search" && <FindPerson query={query} change={change} />}
        {selected.type === "portrait" && <GalleryItem portrait />}
        {selected.type === "scan" && <GalleryItem scan={selected.id} />}
        {selected.type === "picture" && <GalleryItem entry={selected.id} />}
      </div>
    </dialog>
  );
}

function App() {
  const { route, dismiss } = useRoute();
  const { page, selected } = route;
  const tree = page !== "story" && page !== "records";
  useEffect(() => {
    const heading =
      selected?.type === "person"
        ? person(selected.id).name
        : page === "story"
          ? "One day apart"
          : page === "records"
            ? "Records"
            : "The Ventor Family";
    document.title =
      heading === "The Ventor Family"
        ? "The Ventor Family · A family archive"
        : `${heading} · The Ventor Family`;
  }, [page, selected]);
  return (
    <>
      <header>
        <div className="header-row width">
          <a href="#tree" className="brand">
            <img src="/tree.svg" alt="" width="41" height="41" />
            Family Archive
          </a>
          <nav aria-label="Main">
            <a href="#tree" aria-current={tree ? "page" : undefined}>
              Family tree
            </a>
            <a href="#story" aria-current={page === "story" ? "page" : undefined}>
              Story
            </a>
            <a href="#records" aria-current={page === "records" ? "page" : undefined}>
              Records
            </a>
          </nav>
          <a href="#search" className="find" aria-label="Search the archive">
            <Search size={18} />
            <span>Search</span>
          </a>
        </div>
      </header>
      <main>
        {tree ? (
          <>
            <Hero />
            <section className="explore width">
              <div className="toolbar">
                <h2>{page === "list" ? "Family directory" : "Family tree"}</h2>
                <div className="switch">
                  <a
                    href="#tree"
                    aria-label="Tree view"
                    aria-current={page === "tree" ? "page" : undefined}
                  >
                    <GitFork size={17} />
                    Tree
                  </a>
                  <a
                    href="#list"
                    aria-label="List view"
                    aria-current={page === "list" ? "page" : undefined}
                  >
                    <List size={17} />
                    List
                  </a>
                </div>
              </div>
              {page === "list" ? <People query="" /> : <Tree />}
            </section>
            <aside className="feature width">
              <a href="#story">
                <img src="/images/harbor.webp" alt="" loading="lazy" />
                <div>
                  <span className="overline">From the archive · April 1950</span>
                  <h2>
                    One day <em>apart</em>
                  </h2>
                  <p>
                    A census taker in Massachusetts started a sheet on April 19. In Chicago, another
                    started one on April 20. Years later, two of the names turned up together in
                    California.
                  </p>
                  <span className="read">
                    <BookOpen size={17} />
                    Read the story
                  </span>
                </div>
              </a>
            </aside>
          </>
        ) : page === "story" ? (
          <Story />
        ) : (
          <Records />
        )}
      </main>
      <footer>
        <div className="width">
          <div>
            <img width="36" height="36" alt="" src="/tree.svg" />
            <span>Family archive by Eric Ventor</span>
          </div>
          <a href="/?edition=print">
            <Printer size={17} />
            Printable edition
          </a>
          <a href="#records">
            <Images size={17} />
            Sources &amp; image credits
          </a>
        </div>
      </footer>
      {selected && <Panel selected={selected} depth={route.depth} dismiss={dismiss} />}
    </>
  );
}

const root = document.getElementById("root");
if (root && new URLSearchParams(location.search).get("edition") !== "print") {
  createRoot(root).render(<App />);
}
