import { readFileSync, writeFileSync } from "node:fs";
import { TAB_IDS } from "../src/content/constants";
import { regions } from "../src/content/registry";
import { countStatus, validateRegion, validateScene } from "../src/content/validate";

const built = regions;
const errors: string[] = [], warnings: string[] = [], table: string[] = [], gaps: string[] = [];
const concepts = new Map<string, Set<string>>();

for (const r of built) {
  const { config, items, scene } = await r.load();
  const res = validateRegion(config, items);
  const street = validateScene(config, items, scene);
  errors.push(...res.errors, ...street.errors); warnings.push(...res.warnings, ...street.warnings);
  for (const i of res.items) concepts.set(i.conceptId, (concepts.get(i.conceptId) ?? new Set()).add(r.id));
  for (const tab of TAB_IDS) { const c = countStatus(res.items, tab); table.push(`| ${r.id} | ${tab} | ${c.verified} | ${c.needsReview} | ${c.hiDraft} |`); }
}
// A topic every other built region has. Usually a real difference, so it is listed for a person to look at, not warned about.
if (built.length > 2) for (const [c, set] of concepts) if (set.size === built.length - 1) gaps.push(`${built.find((r) => !set.has(r.id))!.id}: ${c}`);

const list = (x: string[]) => (x.length ? x.map((s) => `- ${s}`).join("\n") : "None.");
const section = `## Validator results\n\n_Written by \`npm run validate\`. Do not edit this section by hand._\n\n### Errors (${errors.length})\n\n${list(errors)}\n\n### Warnings (${warnings.length})\n\n${list(warnings)}\n\n### Topics only one region lacks (${gaps.length})\n\nReasons are in the "what was left out" tables below.\n\n${list(gaps.sort())}\n\n### Review status\n\n| Region | Tab | Verified | Being checked | Hindi not yet reviewed |\n|---|---|---|---|---|\n${table.join("\n")}\n\n`;
// Only the validator section is replaced; the hand-kept conflict log after it stays as it is.
const file = new URL("../docs/CONTENT_REPORT.md", import.meta.url);
const old = readFileSync(file, "utf8");
const a = old.indexOf("## Validator results"), b = old.indexOf("## Source conflicts");
if (a < 0 || b < a) throw new Error("CONTENT_REPORT.md has lost its section headings; not writing");
writeFileSync(file, old.slice(0, a) + section + old.slice(b));

console.log(`${errors.length} errors, ${warnings.length} warnings, ${gaps.length} topics only one region lacks`);
for (const e of errors) console.error(`ERROR ${e}`);
for (const w of warnings) console.log(`warn  ${w}`);
if (errors.length) process.exit(1);
