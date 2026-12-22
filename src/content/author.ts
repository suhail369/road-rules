import type { ContentItem, LocalText, RegionId, SignFace, SourceRef, Subcategory, TabId, VisualSpec } from "./schema";

/** Short forms for writing content: [English, Hindi]. */
export type T = [en: string, hi: string];
export const tx = ([en, hi]: T): LocalText => ({ en, hi });

export interface Row {
  slug: string; concept?: string; title: T; tag: T; simple: T; rule: T; except?: T[]; timing?: T; scope?: T;
  vary?: T; visual: VisualSpec; alt: T; src: SourceRef[]; review?: T; grammar?: ContentItem["grammar"];
}

/** make = maker("india"); make("lines", "zigzags", [rows]) */
export const maker = (region: RegionId) => (tab: TabId, sub: Subcategory, rows: Row[]): ContentItem[] => rows.map((r) => ({
  id: `${region}-${tab}-${r.slug}`, conceptId: r.concept ?? r.slug.replaceAll("-", "_"), region, tab, subcategory: sub,
  title: tx(r.title), colorPatternTag: tx(r.tag), simple: { text: tx(r.simple) },
  full: { rule: tx(r.rule), ...(r.except && { exceptions: r.except.map(tx) }), ...(r.timing && { timing: tx(r.timing) }), ...(r.scope && { scope: tx(r.scope) }) },
  localRulesVary: Boolean(r.vary), ...(r.vary && { localNote: tx(r.vary) }), ...(r.grammar && { grammar: r.grammar }),
  visual: r.visual, altText: tx(r.alt), sources: r.src,
  reviewStatus: r.review ? "needs_review" : "verified", ...(r.review && { reviewNote: tx(r.review) }), hiReview: "draft",
}));

export const sign = (...faces: SignFace[]): VisualSpec => ({ kind: "sign", spec: { faces } });
