import { readFileSync, writeFileSync } from "node:fs";
import { TAB_IDS } from "../src/content/constants";
import { regions } from "../src/content/registry";
import { countStatus, validateRegion, validateScene } from "../src/content/validate";

const built = regions;
const errors: string[] = [], warnings: string[] = [], table: string[] = [], gaps: string[] = [];
const concepts = new Map<string, Set<string>>();
const cards = new Map<string, Map<string, string>>();
const cited: string[] = [];

for (const r of built) {
  const { config, items, scene } = await r.load();
  const res = validateRegion(config, items);
  const street = validateScene(config, items, scene);
  errors.push(...res.errors, ...street.errors); warnings.push(...res.warnings, ...street.warnings);
  for (const i of res.items) concepts.set(i.conceptId, (concepts.get(i.conceptId) ?? new Set()).add(r.id));
  const sources = new Map<string, { s: (typeof config.references)[number]; n: number }>();
  for (const s of config.references) sources.set(s.url ?? s.title, { s, n: 0 });
  for (const i of res.items) for (const key of new Set(i.sources.map((s) => s.url ?? s.title))) { const at = sources.get(key); if (at) at.n++; else sources.set(key, { s: i.sources.find((s) => (s.url ?? s.title) === key)!, n: 1 }); }
  cited.push(`### ${config.name.en}\n\n| Title | Publisher | Edition | Accessed | Primary? | Cards |\n|---|---|---|---|---|---|\n${[...sources.values()].map(({ s, n }) => `| ${s.url ? `[${s.title}](${s.url.replace(/[()]/g, (c) => (c === "(" ? "%28" : "%29"))})` : s.title} | ${s.publisher} | ${s.edition ?? "—"} | ${s.accessed ?? "—"} | ${s.primary ? "Y" : "N"} | ${n} |`).join("\n")}\n`);
  for (const i of res.items) { const k = `${i.tab}/${i.conceptId}`; cards.set(k, (cards.get(k) ?? new Map()).set(r.id, i.reviewStatus === "verified" ? "✔" : "?")); }
  for (const tab of TAB_IDS) { const c = countStatus(res.items, tab); table.push(`| ${r.id} | ${tab} | ${c.verified} | ${c.needsReview} | ${c.hiDraft} |`); }
}
// A topic every other built region has. Usually a real difference, so it is listed for a person to look at, not warned about.
if (built.length > 2) for (const [c, set] of concepts) if (set.size === built.length - 1) gaps.push(`${built.find((r) => !set.has(r.id))!.id}: ${c}`);

const list = (x: string[]) => (x.length ? x.map((s) => `- ${s}`).join("\n") : "None.");
const section = `## Validator results\n\n_Written by \`npm run validate\`. Do not edit this section by hand._\n\n### Errors (${errors.length})\n\n${list(errors)}\n\n### Warnings (${warnings.length})\n\n${list(warnings)}\n\n### Topics only one region lacks (${gaps.length})\n\nReasons are in the "what was left out" tables below.\n\n${list(gaps.sort())}\n\n### Review status\n\n| Region | Tab | Verified | Being checked | Hindi not yet reviewed |\n|---|---|---|---|---|\n${table.join("\n")}\n\n`;
// Only the validator section is replaced; the hand-kept conflict log after it stays as it is.
function replaceSection(name: string, from: string, to: string, text: string) {
  const file = new URL(`../docs/${name}`, import.meta.url);
  const old = readFileSync(file, "utf8");
  const a = old.indexOf(from), b = old.indexOf(to);
  if (a < 0 || b < a) throw new Error(`${name} has lost its section headings; not writing`);
  writeFileSync(file, old.slice(0, a) + text + old.slice(b));
}
replaceSection("CONTENT_REPORT.md", "## Validator results", "## Source conflicts", section);

const grid = TAB_IDS.map((tab) => `### Built: ${tab}\n\n| conceptId |${built.map((r) => ` ${r.code} |`).join("")}\n|---|${built.map(() => "---|").join("")}\n${[...cards].filter(([k]) => k.startsWith(`${tab}/`)).sort(([x], [y]) => (x < y ? -1 : 1)).map(([k, set]) => `| \`${k.split("/")[1]}\` |${built.map((r) => ` ${set.get(r.id) ?? "—"} |`).join("")}`).join("\n")}\n`).join("\n");
replaceSection("SOURCES.md", "## Cited in the app", "## Cross-region blockers", `## Cited in the app\n\n_Written by \`npm run validate\`. Do not edit this section by hand._\n\nEvery source that a card or a region page links to. "Cards" counts the cards that cite it. The tables further down are the research register: they also hold sources that were read but not cited.\n\n${cited.join("\n")}\n`);
replaceSection("CONTENT_INVENTORY.md", "## Cards in the app", "## Phase 0 research", `## Cards in the app\n\n_Written by \`npm run validate\`. Do not edit this section by hand._\n\n\`✔\` card checked against a primary source · \`?\` card shown as "Being checked" · \`—\` no card. The reasons for missing cards are in [CONTENT_REPORT.md](CONTENT_REPORT.md).\n\n${grid}\n`);

console.log(`${errors.length} errors, ${warnings.length} warnings, ${gaps.length} topics only one region lacks`);
for (const e of errors) console.error(`ERROR ${e}`);
for (const w of warnings) console.log(`warn  ${w}`);
if (errors.length) process.exit(1);
