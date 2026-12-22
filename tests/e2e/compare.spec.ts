import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { choose } from "./place";

const PAIRS = ["india/us", "us/india", "australia/europe", "europe/malaysia", "malaysia/singapore", "singapore/australia"];

for (const pair of PAIRS) for (const [tab, q] of [["signs", ""], ["lines", "?mode=full"], ["symbols", "?lang=hi"], ["rules", "?mode=full&lang=hi"]]) {
  test(`axe, network and width: compare/${pair}/${tab}${q}`, async ({ page, baseURL }) => {
    const outside: string[] = [], errors: string[] = [];
    page.on("request", (r) => { if (!r.url().startsWith(`${baseURL}/`) && !r.url().startsWith("data:")) outside.push(r.url()); });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    await page.goto(`/compare/${pair}/${tab}${q}`);
    await expect(page.locator(".pair").first()).toBeVisible();
    await page.addStyleTag({ content: ".rise{opacity:1!important;transform:none!important;transition:none!important}" });
    const res = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    expect(res.violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
    for (const width of [320, 375, 640, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `sideways scroll at ${width}px`).toBeLessThanOrEqual(0);
    }
    expect(outside).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("choosing places changes the address, announces it and keeps the topic", async ({ page }) => {
  await page.goto("/singapore/lines");
  await page.getByRole("link", { name: "Compare with another place" }).click();
  await expect(page).toHaveURL(/\/compare\/singapore\/us\/signs$/);
  await page.getByRole("link", { name: "Street lines" }).click();
  const know = page.getByRole("combobox", { name: "I know the rules in" }), going = page.getByRole("combobox", { name: "I'm going to" });
  await choose(going, "Australia");
  await expect(page).toHaveURL(/\/compare\/singapore\/australia\/lines$/);
  await expect(page.getByRole("status").filter({ hasText: "Comparing Singapore with Australia" })).toHaveCount(1);
  await expect(going).toBeFocused();
  await expect(page.getByText("Stays the same:")).toBeVisible();
  await expect(page.locator(".stays")).toContainText("Traffic keeps left");
  await choose(know, "Australia"); // already the destination, so the two swap
  await expect(page).toHaveURL(/\/compare\/australia\/singapore\/lines$/);
  await expect(page.getByRole("heading", { name: "New for you in Singapore" })).toBeVisible();
});

test("each side keeps its own region's drawing", async ({ page }) => {
  await page.goto("/compare/india/us/signs");
  const pair = page.locator(".pair", { has: page.locator("#us-signs-sharp-curve-sign") });
  await expect(pair.locator(".card")).toHaveCount(2);
  await expect(pair.locator("#india-signs-sharp-curve-sign")).toContainText("Red-edged triangle");
  await expect(pair.locator("#us-signs-sharp-curve-sign")).toContainText("Yellow diamond");
  await expect(pair.locator("#india-signs-sharp-curve-sign svg [fill='#c8102e'], #india-signs-sharp-curve-sign svg [stroke='#c8102e']").first()).toBeAttached();
  await expect(pair.locator("#us-signs-sharp-curve-sign svg [fill='#ffc72c']").first()).toBeAttached();
});

test("addresses that make no sense lead to a working comparison", async ({ page }) => {
  await page.goto("/compare/us/us/nonsense?lang=hi");
  await expect(page).toHaveURL(/\/compare\/us\/india\/signs\?lang=hi$/);
  await page.goto("/compare/atlantis");
  await expect(page.locator(".pair").first()).toBeVisible();
});

test("a rule found in only one place links to its card", async ({ page }) => {
  await page.goto("/compare/india/us/rules");
  await page.locator(".changes").getByRole("link", { name: "All-way stop: who goes first" }).click();
  await expect(page.locator("#us-rules-all-way-stop-rule")).toBeFocused();
});
