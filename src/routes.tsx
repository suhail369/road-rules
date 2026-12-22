import { lazy, Suspense, type ComponentType } from "react";
import { Navigate, Outlet, ScrollRestoration, type RouteObject } from "react-router-dom";
import { regions } from "./content/registry";
import { About } from "./features/About";
import { PrefsProvider, store, usePrefs } from "./features/prefs";
import { RegionPage } from "./features/RegionPage";

/** Its own file, because most visits do not need it. */
let ComparePage: ComponentType | undefined;
export const loadCompare = () => import("./features/ComparePage").then((m) => ({ default: (ComparePage = m.Compare) }));
const CompareLater = lazy(loadCompare);
/** Drawn at once when the file is already here. */
const Compare = () => ComparePage ? <ComparePage /> : <Suspense fallback={<div className="loading" />}><CompareLater /></Suspense>;

/** First visit opens India; later visits open the last region used. index.html does the same before any script has loaded. */
function Home() {
  const { search } = usePrefs();
  const last = regions.find((r) => r.id === store.get("region"));
  return <Navigate to={`/${last?.id ?? "india"}/signs${search}`} replace />;
}

export const routes: RouteObject[] = [{
  element: <PrefsProvider><Outlet /><ScrollRestoration /></PrefsProvider>,
  children: [
    { path: "/", element: <Home /> }, { path: "/about", element: <About /> },
    { path: "/compare/:from?/:to?/:tab?", element: <Compare /> },
    { path: "/:region", element: <RegionPage /> }, { path: "/:region/:tab", element: <RegionPage /> }, { path: "*", element: <Home /> },
  ],
}];
