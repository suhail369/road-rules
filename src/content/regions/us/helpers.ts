import { maker } from "../../author";
import type { SourceRef } from "../../schema";

export { sign, tx } from "../../author";

const accessed = "2026-12-22";
const fl = (n: string, title: string): SourceRef => ({
  title: `Florida Statutes s. ${n}: ${title}`, publisher: "Florida Legislature", edition: "2026",
  url: `https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0${n}.html`, accessed, primary: true,
});
const ca = (page: string, title: string): SourceRef => ({
  title: `California Driver's Handbook: ${title}`, publisher: "California DMV", url: `https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/${page}/`, accessed, primary: true,
});
const ny = (path: string, title: string): SourceRef => ({
  title: `New York State Driver's Manual: ${title}`, publisher: "New York State DMV", url: `https://dmv.ny.gov/${path}`, accessed, primary: true,
});

export const refs = {
  mutcd: { title: "Manual on Uniform Traffic Control Devices for Streets and Highways (MUTCD)", publisher: "Federal Highway Administration, US Department of Transportation", edition: "11th Edition, December 2023", url: "https://web.archive.org/web/20261211141640/https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/mutcd11thedition.pdf", accessed, primary: true, note: "The national manual for signs, signals and road markings. Read in the Internet Archive's copy because the official site did not respond. Page numbers are the printed ones." },
  flRight: fl("316.081", "driving on the right side of the roadway"), flPass: fl("316.083", "passing"), flZone: fl("316.0875", "no-passing zones"),
  flSignal: fl("316.075", "traffic signals"), flYield: fl("316.121", "vehicles at intersections"), flLeft: fl("316.122", "turning left"), flStop: fl("316.123", "stop and yield intersections"),
  flEmergency: fl("316.126", "emergency vehicles and stopped vehicles"), flWalk: fl("316.130", "pedestrians"), flRail: fl("316.1575", "railroad crossings"), flBus: fl("316.172", "school buses"),
  flSchool: fl("316.1895", "school speed zones"), flPark: fl("316.1945", "stopping, standing and parking"), flBike: fl("316.2065", "bicycles"), flMoto: fl("316.211", "motorcycle equipment"), flBelt: fl("316.614", "safety belts"), flUturn: fl("316.1515", "turning around"),
  caRoads: ca("navigating-the-roads", "Section 6, Navigating the Roads"), caPark: ca("navigating-the-roads-cont1", "Section 6, continued"),
  caRules: ca("laws-and-rules-of-the-road", "Section 7, Laws and Rules of the Road"), caRules2: ca("laws-and-rules-of-the-road-cont1", "Section 7, continued"), caSafe: ca("safe-driving-cont1", "Section 8, Safe Driving, continued"),
  ny4: ny("new-york-state-drivers-manual-and-practice-tests/chapter-4-traffic-control", "Chapter 4, Traffic Control"), ny5: ny("new-york-state-drivers-manual-and-practice-tests/chapter-5-intersections-and-turns", "Chapter 5, Intersections and Turns"),
  ny6: ny("new-york-state-drivers-manual-and-practice-tests/chapter-6-passing", "Chapter 6, Passing"), ny8: ny("new-york-state-drivers-manual-and-practice-tests/chapter-8-defensive-driving", "Chapter 8, Defensive Driving"),
  nyMoto: ny("motorcycle-manual/motorcycle-manual-motorcycle-licenses-ownership-special-rules", "Motorcycle Manual, special rules"),
  tx: { title: "Texas Manual on Uniform Traffic Control Devices", publisher: "Texas Department of Transportation", edition: "2025", url: "https://www.txdot.gov/business/resources/traffic-design-standards/tmutcd.html", accessed: "2026-12-21", primary: true },
  nyDoh: { title: "Pedestrian Safety for Children", publisher: "New York State Department of Health", url: "https://healthweb-back.health.ny.gov/prevention/injury_prevention/pedestrians/children.htm", accessed: "2026-12-21", primary: true },
  gao: { title: "Move Over laws (GAO-24-106216)", publisher: "US Government Accountability Office", url: "https://www.gao.gov/products/gao-24-106216", accessed: "2026-12-21", primary: true },
  iihsMoto: { title: "Motorcycle helmet use laws", publisher: "Insurance Institute for Highway Safety", edition: "December 2026", url: "https://www.iihs.org/research-areas/motorcycles/motorcycle-helmet-laws-table", accessed: "2026-12-21", primary: false },
  iihsBelt: { title: "Seat belt and child seat laws", publisher: "Insurance Institute for Highway Safety", edition: "December 2026", url: "https://www.iihs.org/research-areas/seat-belts/seat-belt-law-table", accessed: "2026-12-21", primary: false },
  iihsBike: { title: "Bicycle helmet use laws", publisher: "Insurance Institute for Highway Safety", edition: "December 2026", url: "https://www.iihs.org/research-areas/pedestrians-and-bicyclists/bicycle-helmet-use-laws-table", accessed: "2026-12-21", primary: false },
} satisfies Record<string, SourceRef>;

/** src("mutcd", "Section 2B.04"): a source plus the part that was read. */
export const src = (key: keyof typeof refs, section?: string): SourceRef => ({ ...refs[key], ...(section ? { section } : {}) });
export const make = maker("us");
