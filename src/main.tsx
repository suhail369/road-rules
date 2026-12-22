import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { loadRegion } from "./features/useRegion";
import { loadCompare, routes } from "./routes";
import "./styles.css";

const root = document.getElementById("root")!, page = document.documentElement;
const path = location.pathname.replace(/\/+$/, ""), parts = path.split("/").slice(1);

declare global { interface Window { /** Set by a ready-made page while it swaps in the version for this reader's choices. */ swapped?: Promise<void> } }

/** Have the content ready before the first drawing, so the page never shows "Loading" and then jumps. */
const ready = parts[0] === "compare" ? loadCompare() : loadRegion(parts[0] ?? "");
if (parts[0] === "compare") parts.slice(1, 3).forEach((id) => void loadRegion(id));

Promise.allSettled([ready, window.swapped]).then(() => {
  const app = <StrictMode><RouterProvider router={createBrowserRouter(routes)} /></StrictMode>;
  // Take over a ready-made page (scripts/prerender.tsx) only if it is exactly what the app would draw.
  if (root.dataset.page === path && root.dataset.view === (page.dataset.want ?? "")) hydrateRoot(root, app);
  else createRoot(root).render(app); // Replaces what is there in one go.
  page.classList.remove("wait");
});
