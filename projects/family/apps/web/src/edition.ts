// Render the same public records into the initial document for search engines,
// plain-HTML readers and print. No private notes or client storage are used.
import { createElement as el } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { clippings, type Id, ids, person, relatives, sources } from "./archive.ts";

function entry(id: Id) {
  const p = person(id);
  return el(
    "article",
    { id },
    el("small", {}, p.branch, " branch · ", p.byline),
    el("h2", {}, p.name),
    el("h3", {}, p.life),
    id === "bengt"
      ? el(
          "figure",
          {},
          el("img", {
            src: "/images/bengt.jpg",
            alt: "Bengt Fasth in a dark suit and tie",
            width: 148,
          }),
          el("figcaption", {}, "Undated passport portrait · Ventor family collection"),
        )
      : null,
    p.transcription &&
      el(
        "p",
        {},
        ...p.transcription.map((part) =>
          typeof part === "string" ? part : el("a", { href: sources[part.source].url }, part.text),
        ),
      ),
    ...p.story.map((text) => el("p", {}, text)),
    ...p.scans.map((key) =>
      el(
        "figure",
        {},
        el("img", { src: `/images/${key}.webp`, alt: clippings[key].title }),
        el("figcaption", {}, clippings[key].reading),
      ),
    ),
    p.question ? el("p", {}, el("b", {}, "Open question. "), p.question) : null,
    el(
      "p",
      { className: "kin" },
      id === "bengt" ? "Bengt → Eric’s mother → Eric Ventor · " : null,
      ...relatives(id).map((r, index) =>
        el(
          "span",
          {},
          index ? " · " : "",
          el("a", { href: `#${r.id}` }, `${person(r.id).name} (${r.role.toLowerCase()})`),
        ),
      ),
    ),
    el("h3", {}, "Sources"),
    el(
      "ul",
      {},
      ...p.evidence.map((key) => {
        const s = sources[key];
        return el("li", {}, el("a", { href: s.url }, s.title), " · ", s.publisher);
      }),
    ),
  );
}
export function edition() {
  return renderToStaticMarkup(
    el(
      "main",
      { className: "edition" },
      el(
        "div",
        {},
        el("h1", {}, "The Ventor Family"),
        el("p", {}, "Family archive by Eric Ventor · family.ericventor.com"),
        el(
          "p",
          {},
          "Eric Ventor identified his maternal grandfather ",
          el("a", { href: "#bengt" }, "Bengt Fasth"),
          " in the family collection. The family’s transcription of Bengt’s parents awaits a second reading. ",
          el("a", { href: "#manuel" }, "Manuel R. Ventor"),
          " and ",
          el("a", { href: "#delphine" }, "Delphine Matusek"),
          " are possible paternal relatives. The link to Eric’s father remains open.",
        ),
        el("a", { href: "/" }, "Open the interactive tree"),
      ),
      ...ids.map(entry),
    ),
  );
}
