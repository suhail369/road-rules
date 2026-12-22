import type { LocalText, RegionBundle, RegionContent, RegionId, StreetScene } from "./schema";

const both = async (content: Promise<{ default: RegionContent }>, scene: Promise<{ default: StreetScene }>): Promise<RegionBundle> =>
  ({ ...(await content).default, scene: (await scene).default });

/** All six regions, in selector order. Each one loads on its own. */
export const regions: { id: RegionId; name: LocalText; code: string; load: () => Promise<RegionBundle> }[] = [
  { id: "india", name: { en: "India", hi: "भारत" }, code: "IN", load: () => both(import("./regions/india"), import("./scenes/india")) },
  { id: "us", name: { en: "United States", hi: "अमेरिका" }, code: "US", load: () => both(import("./regions/us"), import("./scenes/us")) },
  { id: "australia", name: { en: "Australia", hi: "ऑस्ट्रेलिया" }, code: "AU", load: () => both(import("./regions/australia"), import("./scenes/australia")) },
  { id: "singapore", name: { en: "Singapore", hi: "सिंगापुर" }, code: "SG", load: () => both(import("./regions/singapore"), import("./scenes/singapore")) },
  { id: "europe", name: { en: "Continental Europe", hi: "मुख्यभूमि यूरोप" }, code: "EUR", load: () => both(import("./regions/europe"), import("./scenes/europe")) },
  { id: "malaysia", name: { en: "Malaysia", hi: "मलेशिया" }, code: "MY", load: () => both(import("./regions/malaysia"), import("./scenes/malaysia")) },
];
