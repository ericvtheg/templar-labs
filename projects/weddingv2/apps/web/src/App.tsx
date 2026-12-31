import { Navigate, Route, Routes, useParams } from "react-router";
import { pagePath, pages } from "./content/pages.ts";
import { Layout } from "./Layout.tsx";
import { Faq, Home, NotFound, Registry, Schedule, ThingsToDo, Travel } from "./pages.tsx";

/**
 * The site was reviewed as 37 numbered versions, each at its own address (/v37/travel).
 * Links to those were sent around, so they open the same page here.
 */
function OldVersion() {
  const { version = "", "*": slug = "" } = useParams();
  const page = pages.find((candidate) => candidate.slug === slug.replace(/\/$/, ""));

  return /^v\d+$/.test(version) && page ? (
    <Navigate to={pagePath(page.id)} replace />
  ) : (
    <NotFound />
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="travel" element={<Travel />} />
        <Route path="stay" element={<Travel />} />
        <Route path="things-to-do" element={<ThingsToDo />} />
        <Route path="faq" element={<Faq />} />
        <Route path="registry" element={<Registry />} />
        <Route path=":version/*" element={<OldVersion />} />
      </Route>
    </Routes>
  );
}
