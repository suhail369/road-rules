import { describe, expect, it } from "vitest";
import australia from "../../src/content/regions/australia";
import europe from "../../src/content/regions/europe";
import india from "../../src/content/regions/india";
import malaysia from "../../src/content/regions/malaysia";
import singapore from "../../src/content/regions/singapore";
import us from "../../src/content/regions/us";
import { TAB_IDS } from "../../src/content/constants";
import type { ContentItem, RegionContent } from "../../src/content/schema";
import { regions } from "../../src/content/registry";
import { validateRegion, validateScene } from "../../src/content/validate";
import { facts, onlyIn, pairs } from "../../src/features/differences";
import { roundaboutPath } from "../../src/features/Roundabout";
import { pickVoice } from "../../src/features/speech";

const { config, items } = india;
const base = items.find((i) => i.id === "india-lines-broken-line")!;
const sign = items.find((i) => i.id === "india-signs-stop-sign")!;
const check = (change: Partial<ContentItem>, from = base) => validateRegion(config, [{ ...from, ...change }]);

describe.each([["India", india], ["Singapore", singapore], ["Malaysia", malaysia], ["Australia", australia], ["United States", us], ["Continental Europe", europe]])("%s content", (_name, { config, items }) => {
  it("has no validation errors or warnings", () => {
    const r = validateRegion(config, items);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual([]);
    expect(r.items).toHaveLength(items.length);
  });
  it("covers all four tabs", () => expect(new Set(items.map((i) => i.tab)).size).toBe(4));
});

describe.each(regions.map((r) => [r.id, r] as const))("%s street scene", (_id, r) => {
  it("has no errors or warnings, and 6 to 10 questions with two or three options", async () => {
    const { config, items, scene } = await r.load();
    expect(validateScene(config, items as ContentItem[] as never, scene)).toEqual({ errors: [], warnings: [] });
  });
  it("puts your car on the side this region drives on", async () => {
    const { config, scene } = await r.load();
    const you = scene.parts.filter((p) => p.type === "vehicle" && p.focus);
    expect(you).toHaveLength(1);
    expect((you[0] as { x: number }).x < 320).toBe(config.trafficKeeps === "left");
  });
});

describe("scene validator catches", () => {
  const bad = async (change: (s: Awaited<ReturnType<(typeof regions)[0]["load"]>>["scene"]) => void) => {
    const { config, items, scene } = await regions[0]!.load();
    const copy = structuredClone(scene); change(copy);
    const r = validateScene(config, items as never, copy);
    return [...r.errors, ...r.warnings].join("\n");
  };
  it.each<[string, Parameters<typeof bad>[0], RegExp]>([
    ["a question with no card behind it", (s) => { s.spots[0]!.item = "india-rules-nothing"; }, /no card/],
    ["an answer that is not an option", (s) => { s.spots[0]!.answer = 5; }, /not one of the options/],
    ["a button too small to press", (s) => { s.spots[0]!.w = 20; }, /too small/],
    ["buttons on top of each other", (s) => { Object.assign(s.spots[1]!, { x: s.spots[0]!.x, y: s.spots[0]!.y }); }, /overlaps/],
    ["a sign the region does not have", (s) => { s.parts.push({ type: "sign", item: "us-signs-stop-sign", x: 1, y: 1, size: 9 }); }, /no sign/],
    ["a colour the region does not have", (s) => { s.parts.push({ type: "area", x: 0, y: 0, w: 1, h: 1, colour: "signOrange" }); }, /signOrange/],
    ["too few questions", (s) => { s.spots.length = 5; }, /spots/],
    ["a formal word", (s) => { s.spots[0]!.hint.en = "Look at the vehicle."; }, /"vehicle"/],
  ])("%s", async (_n, change, msg) => expect(await bad(change)).toMatch(msg));
});

describe("compare", () => {
  const ids = (from: RegionContent, to: RegionContent) => { const f = facts(from, to); return [f.changes.map((c) => c.id), f.same.length]; };
  it("lists only what is different", () => {
    expect(ids(singapore, australia)).toEqual([["warning", "colour"], 4]);
    expect(ids(us, malaysia)).toEqual([["side", "roundabout", "look", "speed", "colour"], 1]);
    expect(ids(india, us)).toEqual([["side", "roundabout", "look", "speed", "warning", "colour"], 0]);
  });
  it("says so when a value is still being checked", () => {
    expect(facts(india, us).changes.find((c) => c.id === "look")!.from.checking).toBe(true);
    expect(facts(india, us).changes.find((c) => c.id === "look")!.to.checking).toBe(false);
  });
  it("shows priority to the right as shared, not as a European speciality", () => {
    expect(onlyIn(europe, india, "rules").map((i) => i.conceptId)).not.toContain("priority_to_right");
    expect(onlyIn(europe, us, "rules").map((i) => i.conceptId)).toContain("priority_to_right");
    expect(onlyIn(us, europe, "rules").map((i) => i.conceptId)).toContain("all_way_stop_rule");
  });
  const all = [india, us, australia, singapore, europe, malaysia];
  it("puts every card of the destination in exactly one place, for all 30 pairs", () => {
    for (const a of all) for (const b of all) if (a !== b) {
      const shown = TAB_IDS.flatMap((tab) => [...pairs(a, b, tab).map(([x, y]) => { expect(x.conceptId).toBe(y.conceptId); expect(x.tab).toBe(y.tab); return y.id; }), ...onlyIn(b, a, tab).map((i) => i.id)]);
      expect(shown.sort()).toEqual(b.items.map((i) => i.id).sort());
    }
  });
});

describe("evidence", () => {
  it("never draws a sign or marking whose official picture we have not seen", () => {
    for (const slug of ["signs-speed-camera-sign", "symbols-accessible-parking-bay"]) {
      const i = singapore.items.find((x) => x.id === `singapore-${slug}`)!;
      expect([i.visual.kind, i.reviewStatus]).toEqual(["pending", "needs_review"]);
    }
  });
  it("shows no Australian camera sign, because no official picture was seen", () => {
    for (const slug of ["red-light-camera-sign", "speed-camera-sign"]) {
      const i = australia.items.find((x) => x.id === `australia-signs-${slug}`)!;
      expect([i.visual.kind, i.reviewStatus]).toEqual(["pending", "needs_review"]);
    }
  });
  it("tells readers when an Australian card rests on one state only", () => {
    const national = ["Australian Road Rules (national model rules)"];
    for (const i of australia.items) if (i.sources.every((s) => s.publisher === "Transport for NSW") && ["rules", "symbols"].includes(i.tab)) expect(i.localRulesVary, i.id).toBe(true);
    expect(australia.items.some((i) => i.sources.some((s) => national.includes(s.title)))).toBe(true);
  });
  it("keeps Malaysian rules open where the 1959 rules were not read", () => {
    for (const slug of ["priority-to-right", "emergency-vehicle-response", "seatbelts"]) expect(malaysia.items.find((x) => x.id === `malaysia-rules-${slug}`)!.reviewStatus).toBe("needs_review");
  });
  it("never marks a sign verified while its design rests on the replaced 2012 code", () => {
    expect(items.filter((i) => i.sources.some((s) => s.title.startsWith("IRC:67-2012")) && i.reviewStatus === "verified")).toEqual([]);
  });
});

describe("validator catches", () => {
  const cases: [string, () => ReturnType<typeof validateRegion>, RegExp][] = [
    ["duplicate ids", () => validateRegion(config, [base, base]), /duplicate id/],
    ["wrong id prefix", () => check({ id: "india-signs-broken-line" }), /prefix/],
    ["vary without a note", () => check({ localRulesVary: true, localNote: undefined }), /localNote/],
    ["verified without a primary source", () => check({ sources: base.sources.map((s) => ({ ...s, primary: false })) }), /primary source/],
    ["needs_review without a note", () => check({ reviewStatus: "needs_review" }), /reviewNote/],
    ["a colour outside the tokens", () => check({ visual: { kind: "sign", spec: { faces: [{ shape: "circle", fill: "#ff0000" as never, border: "signRed" }] } } }), /visual/],
    ["a raw colour hidden in text", () => check({ visual: { kind: "sign", spec: { faces: [{ shape: "circle", fill: "signRed", border: "signRed", legend: { lines: ["#ff0000"], lang: "en", colour: "signWhite" } }] } } }), /hard-codes/],
    ["a colour the region does not define", () => check({ visual: { kind: "sign", spec: { faces: [{ shape: "diamond", fill: "signOrange", border: "signBlack" }] } } }), /signOrange is not in/],
    ["an unknown dash", () => check({ visual: { kind: "road", spec: { lines: [{ at: 0.5, colour: "markWhite", pattern: "broken", dash: "nope" }] } } }), /dash/],
    ["a sign outside the region's grammar", () => check({ grammar: { shape: "diamond", colourRole: "yellow" } }, sign), /grammar/],
    ["a subcategory from another tab", () => check({ subcategory: "warning" }), /subcategory/],
  ];
  it.each(cases)("%s", (_n, run, msg) => expect(run().errors.join("\n")).toMatch(msg));

  it("long, multi-sentence and banned Simple text", () => {
    const w = check({ simple: { text: { en: `One. Two. Motorist ${"word ".repeat(30)}.`, hi: "वाहन रोकें।" } } }).warnings.join("\n");
    expect(w).toMatch(/3 sentences/); expect(w).toMatch(/33 words/); expect(w).toMatch(/"motorist"/); expect(w).toMatch(/"वाहन"/);
  });
  it("missing Hindi", () => expect(check({ title: { en: "Broken line" } }).warnings.join()).toMatch(/no Hindi for title/));
});

describe("voice choice", () => {
  const v = (lang: string) => ({ lang }) as SpeechSynthesisVoice;
  it("prefers the exact voice, then the same language", () => {
    expect(pickVoice([v("en-US"), v("en-IN")], "en", "en-IN")?.lang).toBe("en-IN");
    expect(pickVoice([v("en-US")], "en", "en-IN")?.lang).toBe("en-US");
    expect(pickVoice([v("hi_IN")], "hi", "en-IN")?.lang).toBe("hi_IN");
  });
  it("skips joke and plain voices, and keeps the text on the device", () => {
    const n = (name: string, lang: string, localService = true) => ({ name, lang, localService }) as SpeechSynthesisVoice;
    const mac = [n("Karen", "en-AU"), n("Albert", "en-US"), n("Eddy (English (United States))", "en-US"), n("Rishi", "en-IN"), n("Samantha", "en-US"), n("Lekha", "hi-IN"), n("Google US English", "en-US", false)];
    expect(pickVoice(mac, "en", "en-US")?.name).toBe("Karen");
    expect(pickVoice(mac, "en", "en-IN")?.name).toBe("Karen");
    const noKaren = mac.filter((v) => v.name !== "Karen");
    expect(pickVoice(noKaren, "en", "en-IN")?.name).toBe("Samantha");
    expect(pickVoice(mac, "hi", "en-IN")?.name).toBe("Lekha");
    expect(pickVoice([...noKaren, n("Rishi (Enhanced)", "en-IN")], "en", "en-IN")?.name).toBe("Rishi (Enhanced)");
    expect(pickVoice([n("Rishi", "en-IN")], "en", "en-IN")?.name).toBe("Rishi");
  });
  it("never reads Hindi with an English voice", () => expect(pickVoice([v("en-US"), v("en-IN")], "hi", "en-IN")).toBeNull());
});

it("roundabout runs clockwise when traffic keeps left, the other way when it keeps right", () => {
  expect(roundaboutPath("left")).toContain("0 1 1");
  expect(roundaboutPath("right")).toContain("0 1 0");
  expect(roundaboutPath("left").startsWith("M107")).toBe(true);
  expect(roundaboutPath("right").startsWith("M133")).toBe(true);
});
