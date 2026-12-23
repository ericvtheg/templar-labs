import { Route, Routes } from "react-router";
import { IndexPage, NotFound } from "./index/IndexPage.tsx";
import * as v1 from "./v1/pages.tsx";
import { V1Layout } from "./v1/V1Layout.tsx";
import * as v2 from "./v2/pages.tsx";
import { V2Layout } from "./v2/V2Layout.tsx";
import { V3App } from "./v3/V3App.tsx";
import * as v4 from "./v4/pages.tsx";
import { sheet as v4Sheet } from "./v4/spec.ts";
import { V4Layout, type Variant } from "./v4/V4Layout.tsx";
import * as v6 from "./v6/pages.tsx";
import { sheet as v6Sheet } from "./v6/spec.ts";
import * as v7 from "./v7/pages.tsx";
import * as v8 from "./v8/pages.tsx";
import { editions } from "./v10/editions.ts";
import * as v10 from "./v10/pages.tsx";

// v4 and v5 are one design. v5 leaves the photo off the homepage.
const variants: readonly Variant[] = [
  { id: "v4", photo: true, sheet: v4Sheet },
  { id: "v5", photo: false, sheet: v4Sheet },
];

// Round three. Emma asked for the FAQ before Things to Do.
const roundThreeNav = ["home", "schedule", "travel", "faq", "things-to-do"] as const;
const exact: Variant = {
  id: "v6",
  photo: true,
  sheet: v6Sheet,
  className: "v6",
  nav: roundThreeNav,
  pinnedMenu: true,
};
const recommended: Variant = { ...exact, id: "v7", className: "v7" };

// Round four: the recommended layout, animated. v8 leaves out the photos that
// show Emma and Eric. v9 includes them.
const animated: readonly Variant[] = [
  { ...recommended, id: "v8", className: "v7 v8", photo: false },
  { ...recommended, id: "v9", className: "v7 v8", photo: true },
];

// Emma's PDF and her notes on it. Each round of notes is a new version, so the
// earlier ones never change (v10/editions.ts).
const rounds: readonly Variant[] = (["v10", "v11", "v12", "v13"] as const).map((id) => ({
  ...recommended,
  id,
  className: "v7 v8 v10",
}));
// Eric and Emma decided that there is no homepage photo.
const noPhoto: readonly Variant[] = (
  [
    "v14",
    "v15",
    "v16",
    "v17",
    "v18",
    "v19",
    "v20",
    "v21",
    "v22",
    "v23",
    "v24",
    "v25",
    "v26",
    "v27",
    "v28",
    "v29",
    "v30",
    "v31",
  ] as const
).map((id) => ({
  ...recommended,
  id,
  className: "v7 v8 v10",
  photo: false,
}));
// Emma's notes on 29 to 31 add a Registry page, at the end of the menu.
const withRegistry: readonly Variant[] = (["v32", "v33", "v34", "v35", "v36", "v37"] as const).map(
  (id) => ({
    ...recommended,
    id,
    className: "v7 v8 v10",
    photo: false,
    nav: [...roundThreeNav, "registry"],
  }),
);
const latest = [...noPhoto, ...withRegistry];

export function App() {
  return (
    <Routes>
      <Route path="/" element={<IndexPage />} />

      <Route path="/v1" element={<V1Layout />}>
        <Route index element={<v1.Home />} />
        <Route path="schedule" element={<v1.Schedule />} />
        <Route path="travel" element={<v1.Travel />} />
        <Route path="stay" element={<v1.Stay />} />
        <Route path="things-to-do" element={<v1.ThingsToDo />} />
        <Route path="faq" element={<v1.Faq />} />
      </Route>

      <Route path="/v2" element={<V2Layout />}>
        <Route index element={<v2.Home />} />
        <Route path="schedule" element={<v2.Schedule />} />
        <Route path="travel" element={<v2.Travel />} />
        <Route path="stay" element={<v2.Stay />} />
        <Route path="things-to-do" element={<v2.ThingsToDo />} />
        <Route path="faq" element={<v2.Faq />} />
      </Route>

      {/* v3 keeps the table mounted. The child route only names the open card. */}
      <Route path="/v3" element={<V3App />}>
        <Route index element={null} />
        <Route path="schedule" element={null} />
        <Route path="travel" element={null} />
        <Route path="stay" element={null} />
        <Route path="things-to-do" element={null} />
        <Route path="faq" element={null} />
      </Route>

      {variants.map((variant) => (
        <Route key={variant.id} path={`/${variant.id}`} element={<V4Layout variant={variant} />}>
          <Route index element={<v4.Home />} />
          <Route path="schedule" element={<v4.Schedule />} />
          <Route path="travel" element={<v4.Travel />} />
          <Route path="stay" element={<v4.Travel />} />
          <Route path="things-to-do" element={<v4.ThingsToDo />} />
          <Route path="faq" element={<v4.Faq />} />
        </Route>
      ))}

      <Route path="/v6" element={<V4Layout variant={exact} />}>
        <Route index element={<v6.Home />} />
        <Route path="schedule" element={<v6.Schedule />} />
        <Route path="travel" element={<v6.Travel />} />
        <Route path="stay" element={<v6.Travel />} />
        <Route path="things-to-do" element={<v6.ThingsToDo />} />
        <Route path="faq" element={<v6.Faq />} />
      </Route>

      <Route path="/v7" element={<V4Layout variant={recommended} />}>
        <Route index element={<v7.Home />} />
        <Route path="schedule" element={<v7.Schedule />} />
        <Route path="travel" element={<v7.Travel />} />
        <Route path="stay" element={<v7.Travel />} />
        <Route path="things-to-do" element={<v7.ThingsToDo />} />
        <Route path="faq" element={<v7.Faq />} />
      </Route>

      {animated.map((variant) => (
        <Route key={variant.id} path={`/${variant.id}`} element={<V4Layout variant={variant} />}>
          <Route index element={<v8.Home />} />
          <Route path="schedule" element={<v8.Schedule />} />
          <Route path="travel" element={<v8.Travel />} />
          <Route path="stay" element={<v8.Travel />} />
          <Route path="things-to-do" element={<v8.ThingsToDo />} />
          <Route path="faq" element={<v8.Faq />} />
        </Route>
      ))}

      {[...rounds, ...latest].map((variant) => (
        <Route key={variant.id} path={`/${variant.id}`} element={<V4Layout variant={variant} />}>
          <Route index element={<v10.Home />} />
          <Route path="schedule" element={<v10.Schedule />} />
          <Route path="travel" element={<v10.Travel />} />
          <Route path="stay" element={<v10.Travel />} />
          <Route path="things-to-do" element={<v10.ThingsToDo />} />
          <Route path="faq" element={<v10.Faq />} />
          {editions[variant.id as keyof typeof editions].registry && (
            <Route path="registry" element={<v10.Registry />} />
          )}
        </Route>
      ))}

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
