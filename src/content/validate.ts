import { COLOUR_TOKENS, ContentItem, RegionConfig, SUBCATEGORIES, type LocalText, type TabId } from "./schema";

export interface ValidationResult { errors: string[]; warnings: string[]; items: ContentItem[] }

/** Words Simple Mode must never use, from the spec's writing rules. */
const BANNED_EN = ["motorist", "motorists", "regulatory", "prohibitory", "mandatory", "delineation", "carriageway",
  "vehicle", "vehicles", "overtake", "overtakes", "overtaking"];
/** Formal Hindi words with an everyday equivalent. */
const BANNED_HI = ["वाहन", "निषिद्ध", "अनिवार्य", "मोटर चालक", "कैरिजवे", "विनियामक", "पदयात्री"];

export const countWords = (s: string) => s.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
export const countSentences = (s: string) => s.split(/[.!?।]+(?:\s|$)/).filter((x) => x.trim()).length;

const RAW_COLOUR = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl)a?\(/i;

function textsOf(item: ContentItem): [string, LocalText][] {
  const out: [string, LocalText | undefined][] = [
    ["title", item.title], ["colorPatternTag", item.colorPatternTag], ["simple.text", item.simple.text],
    ["simple.speechText", item.simple.speechText], ["full.rule", item.full.rule],
    ["full.timing", item.full.timing], ["full.scope", item.full.scope],
    ["localNote", item.localNote], ["altText", item.altText], ["reviewNote", item.reviewNote],
    ...(item.full.exceptions ?? []).map((e, i): [string, LocalText] => [`full.exceptions[${i}]`, e]),
  ];
  return out.filter((x): x is [string, LocalText] => x[1] !== undefined);
}

export function validateRegion(rawConfig: unknown, rawItems: unknown[]): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const items: ContentItem[] = [];

  const cfg = RegionConfig.safeParse(rawConfig);
  if (!cfg.success) {
    errors.push(`region config: ${cfg.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
    return { errors, warnings, items };
  }
  const config = cfg.data;
  const seen = new Set<string>();

  for (const raw of rawItems) {
    const name = (raw as { id?: string })?.id ?? "(no id)";
    const parsed = ContentItem.safeParse(raw);
    if (!parsed.success) {
      errors.push(`${name}: ${parsed.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`);
      continue;
    }
    const item = parsed.data;
    items.push(item);
    const err = (m: string) => errors.push(`${item.id}: ${m}`);
    const warn = (m: string) => warnings.push(`${item.id}: ${m}`);

    if (seen.has(item.id)) err("duplicate id");
    seen.add(item.id);
    if (item.region !== config.id) err(`region is ${item.region}, file is ${config.id}`);
    if (!item.id.startsWith(`${item.region}-${item.tab}-`)) err("id prefix does not match region and tab");
    if (!(SUBCATEGORIES[item.tab] as readonly string[]).includes(item.subcategory)) err(`subcategory ${item.subcategory} is not in tab ${item.tab}`);
    if (item.localRulesVary && !item.localNote) err("localRulesVary without localNote");
    if (item.reviewStatus === "verified" && !item.sources.some((s) => s.primary)) err("verified without a primary source");
    if (item.reviewStatus === "needs_review" && !item.reviewNote) err("needs_review without reviewNote");
    if (RAW_COLOUR.test(JSON.stringify(item.visual))) err("visual hard-codes a colour instead of using region tokens");
    for (const name of new Set(JSON.stringify(item.visual).match(/"[A-Za-z]+"/g)?.map((x) => x.slice(1, -1)))) {
      if ((COLOUR_TOKENS as readonly string[]).includes(name) && !config.tokens.colours[name as (typeof COLOUR_TOKENS)[number]]) err(`colour ${name} is not in the region tokens`);
    }
    if (item.tab === "signs") {
      const g = item.grammar;
      if (!g) err("sign without grammar");
      else if (!config.grammar.some((x) => x.shape === g.shape && x.colourRole === g.colourRole)) err("grammar matches no group in the region config");
    }
    if (item.visual.kind === "road") {
      for (const l of item.visual.spec.lines) {
        if (l.pattern === "broken" && !(l.dash && config.tokens.dashes[l.dash])) err(`broken line needs a dash from the region tokens (got ${l.dash})`);
        if (!config.tokens.widths[l.width]) err(`unknown line width ${l.width}`);
      }
    }

    const en = item.simple.text.en;
    if (countSentences(en) > 2) warn(`Simple text has ${countSentences(en)} sentences`);
    if (countWords(en) > 30) warn(`Simple text has ${countWords(en)} words`);
    for (const w of BANNED_EN) if (new RegExp(`\\b${w}\\b`, "i").test(en)) warn(`Simple text uses "${w}"`);
    const hi = item.simple.text.hi;
    if (hi) {
      if (countSentences(hi) > 2) warn(`Hindi Simple text has ${countSentences(hi)} sentences`);
      for (const w of BANNED_HI) if (hi.includes(w)) warn(`Hindi Simple text uses "${w}"`);
    }
    for (const [field, t] of textsOf(item)) if (!t.hi) warn(`no Hindi for ${field}`);
  }
  return { errors, warnings, items };
}

export function countStatus(items: ContentItem[], tab: TabId) {
  const t = items.filter((i) => i.tab === tab);
  return {
    verified: t.filter((i) => i.reviewStatus === "verified").length,
    needsReview: t.filter((i) => i.reviewStatus === "needs_review").length,
    hiDraft: t.filter((i) => i.hiReview === "draft").length,
  };
}
