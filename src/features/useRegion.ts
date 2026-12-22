import { useEffect, useState } from "react";
import { regions } from "../content/registry";
import type { RegionBundle } from "../content/schema";

const cache = new Map<string, RegionBundle>();

/** Content of one region, loaded the first time it is needed. Null while loading or when the region does not exist. */
export function useRegion(id: string): RegionBundle | null {
  const [, refresh] = useState(0);
  useEffect(() => {
    let live = true;
    if (!cache.has(id)) regions.find((r) => r.id === id)?.load().then((d) => { cache.set(id, d); if (live) refresh((n) => n + 1); });
    return () => { live = false; };
  }, [id]);
  return cache.get(id) ?? null;
}
