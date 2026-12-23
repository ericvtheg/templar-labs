import "./index.css";

import { Link } from "react-router";
import { firstSite, type Version, type VersionId, versions } from "../content/pages.ts";
import { couple } from "../content/site.ts";
import { art } from "../shared/art.ts";
import { usePageTitle } from "../shared/hooks.ts";

const stems: Record<VersionId, string> = {
  v1: art.stemCosmos,
  v2: art.stemLily,
  v3: art.stemSunflower,
  v4: art.stemRose,
  v5: art.stemSprig,
  v6: art.stemBuds,
  v7: art.growLily,
  v8: art.stemCosmos,
  v9: art.growCosmos,
  v10: art.stemSprig,
  v11: art.stemBuds,
  v12: art.growLily,
  v13: art.stemLily,
  v14: art.stemCosmos,
  v15: art.growCosmos,
  v16: art.stemSprig,
  v17: art.stemRose,
  v18: art.stemBuds,
  v19: art.growCosmos,
  v20: art.stemSprig,
  v21: art.stemLily,
  v22: art.stemRose,
  v23: art.stemSprig,
  v24: art.growCosmos,
  v25: art.stemBuds,
  v26: art.stemLily,
  v27: art.stemRose,
  v28: art.growLily,
  v29: art.stemCosmos,
  v30: art.stemSprig,
  v31: art.stemBuds,
  v32: art.stemLily,
  v33: art.stemRose,
  v34: art.growLily,
  v35: art.stemCosmos,
  v36: art.stemSprig,
  v37: art.stemBuds,
};

const rounds = [
  { round: 15, label: "“Coming soon!”" },
  { round: 14, label: "Emma’s notes on 29 to 31" },
  { round: 13, label: "The last booking link" },
  { round: 12, label: "Emma’s notes on 23 to 25" },
  { round: 11, label: "Emma’s notes on 22" },
  { round: 10, label: "Emma’s notes on 21" },
  { round: 9, label: "Emma’s notes on 20" },
  { round: 8, label: "Emma’s notes on 17" },
  { round: 7, label: "Emma’s notes on 14 to 16" },
  { round: 6, label: "Emma’s notes on 13" },
  { round: 5, label: "Emma’s PDF and notes" },
  { round: 4, label: "With animation" },
  { round: 3, label: "Emma’s updated design" },
  { round: 2, label: "After Emma’s notes" },
  { round: 1, label: "First round" },
] as const;

function VersionCard({ version }: { version: Version }) {
  return (
    <li>
      <Link to={`/${version.id}`} className="index__card">
        <img className="index__stem" src={stems[version.id]} alt="" />
        <span className="index__number">{version.number}</span>
        <span className="index__name">{version.name}</span>
        <span className="index__blurb">{version.blurb}</span>
        <span className="index__open">
          Open <span aria-hidden="true">→</span>
        </span>
      </Link>
    </li>
  );
}

/** The root page: a chooser for the three design versions. */
export function IndexPage() {
  usePageTitle("Design versions");

  return (
    <main className="index">
      <img className="index__garland" src={art.garland} alt="" width={2000} height={636} />
      <header className="index__head">
        <p className="index__eyebrow">Wedding website · design exploration</p>
        <h1 className="index__names">
          {couple.first} &amp; {couple.second}
        </h1>
        <p className="index__date">{couple.date}</p>
      </header>

      {rounds.map(({ round, label }) => (
        <section key={round} className="index__round">
          <h2 className="index__eyebrow">{label}</h2>
          <ul className="index__versions">
            {versions
              .filter((version) => version.round === round)
              .map((version) => (
                <VersionCard key={version.id} version={version} />
              ))}
          </ul>
        </section>
      ))}

      <section className="index__round">
        <h2 className="index__eyebrow">Where it started</h2>
        <ul className="index__versions">
          <li>
            <a href={firstSite.url} className="index__card">
              <img className="index__stem" src={art.stemSunflower} alt="" />
              <span className="index__name">{firstSite.name}</span>
              <span className="index__blurb">{firstSite.blurb}</span>
              <span className="index__open">
                Open <span aria-hidden="true">→</span>
              </span>
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}

export function NotFound() {
  usePageTitle("Page not found");

  return (
    <main className="index index--missing">
      <header className="index__head">
        <h1 className="index__names">Lost in the garden</h1>
        <p className="index__date">That page does not exist.</p>
        <p className="index__eyebrow">
          <Link to="/" className="index__back">
            Back to the versions
          </Link>
        </p>
      </header>
    </main>
  );
}
