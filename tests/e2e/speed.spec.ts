import { expect, test, type Page } from "@playwright/test";
import { TAB_IDS } from "../../src/content/constants";
import { regions } from "../../src/content/registry";

/** Both named every time, because the site remembers the last choice. */
const views = ["?lang=en&mode=simple", "?lang=hi&mode=simple", "?lang=en&mode=full", "?lang=hi&mode=full"];

for (const r of regions) test(`${r.id}: ready-made pages show without the app, and the app takes them over as they are`, async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") problems.push(m.text()); });
  page.on("pageerror", (e) => problems.push(e.message));
  for (const tab of TAB_IDS) for (const view of views) {
    await page.goto(`/${r.id}/${tab}${view}`);
    await expect(page.locator("h1")).toBeVisible();
    await page.locator("h1").evaluate((e) => { (window as unknown as { first: Element }).first = e; });
    // React marks the page once it has taken it over.
    await page.waitForFunction(() => Object.keys(document.querySelector("#root")!.firstElementChild!).some((k) => k.startsWith("__react")));
    expect(await page.locator("h1").evaluate((e) => (window as unknown as { first: Element }).first === e), `${tab}${view} was not drawn again`).toBe(true);
    await expect(page.locator("html")).toHaveAttribute("lang", view.includes("lang=hi") ? "hi" : "en");
  }
  expect(problems).toEqual([]);
});

test("words and pictures show while the app is still on its way", async ({ page }) => {
  await page.route("**/assets/*.js", (route) => route.abort());
  await page.goto("/india/signs");
  await expect(page.locator(".card svg").first()).toBeVisible();
  await page.goto("/india/signs?lang=hi");
  await expect(page.locator("h1")).toHaveText("भारत की सड़कों को समझें");
  await page.goto("/compare/india/us/signs");
  await expect(page.locator("h1")).toBeVisible();
});

test("English readers do not download the Hindi font, and nothing is fetched twice", async ({ page }) => {
  const files: string[] = [];
  page.on("request", (r) => files.push(r.url()));
  await page.goto("/india/signs");
  await page.waitForLoadState("networkidle");
  expect(files.filter((f) => f.includes("devanagari"))).toEqual([]);
  expect(files.filter((f, i) => files.indexOf(f) !== i)).toEqual([]);
});

/** A browser that has these voices, and writes down what it is asked to say. */
const voices = (page: Page, list: { name: string; lang: string }[], speaks: boolean) => page.addInitScript(({ list, speaks }) => {
  const log: string[] = [];
  Object.assign(window, { log, SpeechSynthesisUtterance: class { constructor(public text: string) {} } });
  Object.defineProperty(window, "speechSynthesis", { value: {
    getVoices: () => list, cancel() {},
    speak: (u: { lang: string; voice?: { name: string }; onstart(): void; onend(): void }) => { log.push(`${u.voice?.name ?? "none"} ${u.lang}`); setTimeout(() => { if (speaks) u.onstart(); u.onend(); }, 50); },
  } });
}, { list, speaks });
const listen = async (page: Page) => { await page.locator(".card").first().getByRole("button", { name: /^(Listen|सुनें)/ }).click(); await page.waitForTimeout(150); return page.evaluate(() => (window as unknown as { log: string[] }).log); };

const mac = [{ name: "Albert", lang: "en-US" }, { name: "Rishi", lang: "en-IN" }, { name: "Karen", lang: "en-AU" }, { name: "Lekha", lang: "hi-IN" }];
test("Listen uses Karen in English, and a Hindi voice after changing to Hindi", async ({ page }) => {
  await voices(page, mac, true);
  await page.goto("/india/signs");
  expect(await listen(page)).toEqual(["Karen en-AU"]);
  await page.getByRole("button", { name: "हिन्दी" }).click();
  expect(await listen(page)).toEqual(["Karen en-AU", "Lekha hi-IN"]);
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("Hindi Listen still asks for Hindi where the browser does not list its voices", async ({ page }) => {
  await voices(page, [], true);
  await page.goto("/india/signs?lang=hi");
  expect(await listen(page)).toEqual(["none hi-IN"]);
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("Hindi Listen explains itself where there is no Hindi voice, and never uses an English one", async ({ page }) => {
  await voices(page, mac.slice(0, 3), true);
  await page.goto("/india/signs?lang=hi");
  expect(await listen(page)).toEqual([]);
  await expect(page.getByRole("alert")).toContainText("हिंदी आवाज़");
});

test("Listen explains itself where the browser stays silent", async ({ page }) => {
  await voices(page, mac, false);
  await page.goto("/india/signs");
  await listen(page);
  await expect(page.getByRole("alert")).toContainText("could not speak");
});
