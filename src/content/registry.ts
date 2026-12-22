import type { LocalText, RegionContent, RegionId } from "./schema";

/** All six regions, in selector order. Only regions with a loader have been built. */
export const regions: { id: RegionId; name: LocalText; code: string; load?: () => Promise<RegionContent> }[] = [
  { id: "india", name: { en: "India", hi: "भारत" }, code: "IN", load: () => import("./regions/india").then((m) => m.default) },
  { id: "us", name: { en: "United States", hi: "अमेरिका" }, code: "US", load: () => import("./regions/us").then((m) => m.default) },
  { id: "australia", name: { en: "Australia", hi: "ऑस्ट्रेलिया" }, code: "AU", load: () => import("./regions/australia").then((m) => m.default) },
  { id: "singapore", name: { en: "Singapore", hi: "सिंगापुर" }, code: "SG", load: () => import("./regions/singapore").then((m) => m.default) },
  { id: "europe", name: { en: "Continental Europe", hi: "मुख्यभूमि यूरोप" }, code: "EUR" },
  { id: "malaysia", name: { en: "Malaysia", hi: "मलेशिया" }, code: "MY", load: () => import("./regions/malaysia").then((m) => m.default) },
];
