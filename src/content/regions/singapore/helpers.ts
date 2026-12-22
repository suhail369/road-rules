import { maker } from "../../author";
import type { SourceRef } from "../../schema";

export { sign, tx } from "../../author";

const accessed = "2026-12-21";
const AGC = "Singapore Statutes Online";
const TP = "Singapore Traffic Police";
const LTA = "Land Transport Authority";

export const refs = {
  btt: { title: "Basic Theory of Driving: The Official Handbook", publisher: TP, edition: "Last updated 2 January 2026", url: "https://www.police.gov.sg/-/media/SPF/Knowledge-Hub/Traffic/BT-ENG-24126.pdf", accessed: "2026-12-22", primary: true },
  signs: { title: "Road Traffic (Traffic Signs) Rules", publisher: AGC, edition: "R 33, version as at 21 December 2026", url: "https://sso.agc.gov.sg/SL/RTA1961-R33", accessed, primary: true },
  rules: { title: "Road Traffic Rules", publisher: AGC, edition: "R 20, version as at 21 December 2026", url: "https://sso.agc.gov.sg/SL/RTA1961-R20", accessed, primary: true },
  drive: { title: "Driving Rules and Information", publisher: "LTA OneMotoring", url: "https://onemotoring.lta.gov.sg/content/onemotoring/home/driving/road_safety_and_vehicle_rules/driving-rules.html", accessed, primary: true },
  park: { title: "Parking", publisher: "LTA OneMotoring", edition: "Last updated 3 December 2026", url: "https://onemotoring.lta.gov.sg/content/onemotoring/home/owning/ongoing-car-costs/parking.html", accessed, primary: true },
  zones: { title: "Driving Rules and Regulations", publisher: LTA, edition: "Last updated 1 December 2026", url: "https://www.lta.gov.sg/content/ltagov/en/getting_around/driving_in_singapore/driving_rules_and_regulations.html", accessed, primary: true },
  rag: { title: "Red-Amber-Green arrows enhance road safety", publisher: LTA, edition: "21 November 2024", url: "https://www.lta.gov.sg/content/ltagov/en/newsroom/2024/11/media-replies/red-amber-green-arrows-enhance-road-safety.html", accessed, primary: true },
  sdre: { title: "Standard Details of Road Elements, Chapter 8: Road Markings & Signs", publisher: LTA, edition: "Revision J, September 2026 (in force from 1 March 2027)", url: "https://www.lta.gov.sg/content/dam/ltagov/industry_innovations/industry_matters/development_construction_resources/Street_Work_Proposals/Standards_and_Specifications/SDRE/SDRE14-8_RMS_1-14_September_2026.pdf", accessed, primary: true },
  walk: { title: "Road Safety Tips for Pedestrians", publisher: TP, edition: "Last updated 2 November 2026", url: "https://www.police.gov.sg/Knowledge-Hub/Traffic/Road-Safety-Tips/Road-Safety-Tips-for-Pedestrians", accessed, primary: true },
  cycle: { title: "Road Safety Tips for Cyclists", publisher: TP, edition: "Last updated 2 November 2026", url: "https://www.police.gov.sg/Knowledge-Hub/Traffic/Road-Safety-Tips/Road-Safety-Tips-for-Cyclists", accessed, primary: true },
  helmet: { title: "Updated standards for motorcycle helmets", publisher: "Singapore Police Force", edition: "9 September 2025", url: "https://www.police.gov.sg/media-hub/news/2025/09/20250909_updated_standards_for_motorcycle_helmets", accessed, primary: true },
  camera: { title: "Speed enforcement function in red light cameras", publisher: "Singapore Police Force", edition: "30 March 2024", url: "https://www.police.gov.sg/media-hub/news/2024/03/20240330_speed_enforcement_function_in_red_light_cameras", accessed, primary: true },
} satisfies Record<string, SourceRef>;

/** src("btt", "§82"): a source plus the part that was read. */
export const src = (key: keyof typeof refs, section?: string): SourceRef => ({ ...refs[key], ...(section ? { section } : {}) });

export const make = maker("singapore");
