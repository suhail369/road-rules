import { useEffect, useState } from "react";
import { regions } from "../content/registry";
import type { RegionBundle } from "../content/schema";

const cache = new Map<string, RegionBundle>();

/** Fetches the content of one region once. Does nothing when the region does not exist. */
export async function loadRegion(id: string) {
  const data = cache.has(id) ? undefined : await regions.find((r) => r.id === id)?.load();
  if (data) cache.set(id, data);
}

/** Content of one region, loaded the first time it is needed. Null while loading or when the region does not exist. */
export function useRegion(id: string): RegionBundle | null {
  const [, refresh] = useState(0);
  const shown = cache.get(id) ?? null;
  useEffect(() => {
    if (shown) return;
    let live = true;
    // Also when the content arrived between drawing and now: this drawing does not have it yet.
    void loadRegion(id).then(() => { if (live) refresh((n) => n + 1); });
    return () => { live = false; };
  }, [id]);
  return shown;
}
