import { maker } from "../../author";
import type { SourceRef } from "../../schema";

export { sign, tx } from "../../author";

const accessed = "2026-12-21";

export const refs = {
  arr: { title: "Australian Road Rules (national model rules)", publisher: "Parliamentary Counsel's Committee", edition: "As at 9 June 2023; later changes not checked", url: "https://pcc.gov.au/uniform/Australian-Road-Rules-9June2023-bookmarked.pdf", accessed, primary: true, note: "A model. Each state and territory passes its own version." },
  vic: { title: "Road Safety Road Rules 2017 (S.R. No. 41/2017)", publisher: "Victoria, Chief Parliamentary Counsel", edition: "Version 027, as at 27 October 2026", url: "https://content.legislation.vic.gov.au/sites/default/files/2026-10/17-41sra027-authorised.pdf", accessed, primary: true },
  nsw: { title: "Road User Handbook", publisher: "Transport for NSW", edition: "02/2026", url: "https://www.nsw.gov.au/sites/default/files/2022-11/Road-User-Handbook-English.pdf", accessed, primary: true, note: "Official handbook for New South Wales. It does not replace the law." },
  redlight: { title: "Red-light speed cameras", publisher: "Transport for NSW", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/roads-safety-and-rules/safe-driving/speed-limits-and-cameras/red-light-speed-cameras", accessed, primary: true },
  cameras: { title: "Fixed and mobile speed cameras", publisher: "Transport for NSW", url: "https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/roads-safety-and-rules/safe-driving/speed-limits-and-cameras/fixed-and-mobile-speed-cameras", accessed, primary: true },
  qld1: { title: "Queensland Manual of Uniform Traffic Control Devices, Part 1", publisher: "Queensland Department of Transport and Main Roads", edition: "May 2026", url: "https://www.tmr.qld.gov.au/-/media/busind/techstdpubs/Traffic-management/Manual-of-Uniform-Traffic-Control-Devices/MUTCD-Pt-1-General-introduction-and-sign-illustrations.pdf?la=en", accessed, primary: true },
  qld2: { title: "Queensland Manual of Uniform Traffic Control Devices, Part 2", publisher: "Queensland Department of Transport and Main Roads", edition: "May 2026", url: "https://www.tmr.qld.gov.au/_/media/busind/techstdpubs/traffic-management/manual-of-uniform-traffic-control-devices/mutcd-part-2-traffic-control-devices-for-general-use.pdf", accessed, primary: true },
  sa: { title: "Road Traffic (Road Rules—Ancillary and Miscellaneous Provisions) Regulations 2014", publisher: "South Australia", edition: "Version 23 November 2026", url: "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/road-traffic-road-rules-ancillary-and-miscellaneous-provisions-regulations-2014/current/2014.207.un.rtf", accessed, primary: true, note: "Unofficial RTF copy." },
  flyer: { title: "National Practices for Early Childhood Road Safety Education", publisher: "Road Safety Education Reference Group of Australasia, on the Queensland Government portal", edition: "Undated", url: "https://publications.qld.gov.au/dataset/b547f00c-2fa9-4969-b007-d2c2d937d4c4/resource/c444c310-8919-4f5d-84fb-acaa0a6caecb/download/early-childhood-road-safety-education-flyer.pdf", accessed, primary: true },
} satisfies Record<string, SourceRef>;

/** src("arr", "r. 134"): a source plus the part that was read. Page numbers are the printed ones. */
export const src = (key: keyof typeof refs, section?: string): SourceRef => ({ ...refs[key], ...(section ? { section } : {}) });

export const make = maker("australia");
