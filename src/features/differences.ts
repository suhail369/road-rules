import type { ContentItem, LocalText, RegionConfig, RegionContent, SignFace, TabId } from "../content/schema";
import { ui } from "../i18n/ui";

export interface Side { text: LocalText; detail?: LocalText; sign?: SignFace; checking?: boolean }
export interface Fact { id: string; label: LocalText; from: Side; to: Side }

const checking = (i: ContentItem | undefined) => i?.reviewStatus === "needs_review";
const find = (r: RegionContent, concept: string) => r.items.find((i) => i.conceptId === concept);

export const look = (c: RegionConfig) => (c.pedestrianLookFirst === null ? ui.lookBoth : c.pedestrianLookFirst === "left" ? ui.lookLeft : ui.lookRight);

function warning(r: RegionContent): Side & { key: string } {
  const g = r.config.grammar.find((x) => x.groupId === "warning")!;
  const card = find(r, "sharp_curve_sign"), v = card?.visual;
  const both = (l: "en" | "hi") => [g.heading[l], g.accent?.[l]].filter(Boolean).join(" ");
  return { key: `${g.shape} ${g.colourRole}`, text: { en: both("en"), hi: both("hi") }, checking: checking(card), ...(v?.kind === "sign" && { sign: v.spec.faces[0]! }) };
}

/** The short list at the top: what is different, and what stays the same. Every value comes from the two regions' own content. */
export function facts(from: RegionContent, to: RegionContent): { changes: Fact[]; same: LocalText[] } {
  const changes: Fact[] = [], same: LocalText[] = [];
  const add = (id: string, label: LocalText, a: Side, b: Side, equal: boolean) => { if (equal) same.push(a.text); else changes.push({ id, label, from: a, to: b }); };
  const simple = (id: string, label: LocalText, of: (c: RegionConfig) => LocalText) => { const a = of(from.config), b = of(to.config); add(id, label, { text: a }, { text: b }, a.en === b.en); };
  simple("side", ui.factSide, (c) => (c.trafficKeeps === "left" ? ui.keepsLeft : ui.keepsRight));
  simple("roundabout", ui.factRoundabout, (c) => (c.roundabout === "clockwise" ? ui.clockwise : ui.counterclockwise));
  const first = (r: RegionContent): Side => ({ text: look(r.config), checking: checking(find(r, "pedestrian_look_first")) });
  add("look", ui.factLook, first(from), first(to), look(from.config).en === look(to.config).en);
  simple("speed", ui.factSpeed, (c) => (c.speedUnit === "mph" ? ui.mph : ui.kmh));
  const a = warning(from), b = warning(to);
  add("warning", ui.factWarning, a, b, a.key === b.key);
  const colour = (r: RegionContent): Side => { const i = find(r, "line_colour_meaning")!; return { text: i.colorPatternTag, detail: i.simple.text, checking: checking(i) }; };
  add("colour", ui.factColour, colour(from), colour(to), false);
  return { changes, same };
}

/** Cards about the same topic, in the order of the place you are going to. */
export function pairs(from: RegionContent, to: RegionContent, tab: TabId): [ContentItem, ContentItem][] {
  const known = new Map(from.items.map((i) => [i.conceptId, i]));
  return to.items.flatMap((b): [ContentItem, ContentItem][] => { const a = known.get(b.conceptId); return b.tab === tab && a ? [[a, b]] : []; });
}

/** Cards of one place whose topic has no card in the other. That can also mean no clear source was found there. */
export function onlyIn(place: RegionContent, other: RegionContent, tab: TabId): ContentItem[] {
  const known = new Set(other.items.map((i) => i.conceptId));
  return place.items.filter((i) => i.tab === tab && !known.has(i.conceptId));
}
