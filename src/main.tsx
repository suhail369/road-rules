import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from "react-router-dom";
import { regions } from "./content/registry";
import { About } from "./features/About";
import { Compare } from "./features/ComparePage";
import { PrefsProvider, store, usePrefs } from "./features/prefs";
import { RegionPage } from "./features/RegionPage";
import "./styles.css";

/** First visit opens India; later visits open the last region used. */
function Home() {
  const { search } = usePrefs();
  const last = regions.find((r) => r.id === store.get("region"));
  return <Navigate to={`/${last?.id ?? "india"}/signs${search}`} replace />;
}

const router = createBrowserRouter([{
  element: <PrefsProvider><Outlet /><ScrollRestoration /></PrefsProvider>,
  children: [
    { path: "/", element: <Home /> }, { path: "/about", element: <About /> },
    { path: "/compare/:from?/:to?/:tab?", element: <Compare /> },
    { path: "/:region", element: <RegionPage /> }, { path: "/:region/:tab", element: <RegionPage /> }, { path: "*", element: <Home /> },
  ],
}]);

createRoot(document.getElementById("root")!).render(<StrictMode><RouterProvider router={router} /></StrictMode>);
