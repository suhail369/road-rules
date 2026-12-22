import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { regions } from "../../src/content/registry";

const axe = async (page: Page) => (await new AxeBuilder({ page }).include("section[aria-labelledby=street]").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze()).violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`);
test.use({ reducedMotion: "reduce" } as never);

for (const r of regions) {
  test(`${r.id}: every question can be answered with the keyboard alone`, async ({ page }) => {
    const { scene } = await r.load();
    await page.goto(`/${r.id}/rules`);
    const region = page.locator("section[aria-labelledby=street]");
    const first = region.locator(".spot").first();
    await first.focus(); await page.keyboard.press("Enter");
    for (const [n, s] of scene.spots.entries()) {
      await expect(region.locator("h3")).toHaveText(s.question.en);
      await expect(region.locator("h3")).toBeFocused();
      const wrong = s.answer === 0 ? 1 : 0;
      await page.keyboard.press("Tab");
      for (let i = 0; i < wrong; i++) await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      await expect(region.locator("[aria-live=polite]")).toContainText(s.hint.en);
      await expect(region.getByText(`You've explored ${n} of ${scene.spots.length}`)).toBeVisible();
      await region.locator(".opt").nth(s.answer).focus(); await page.keyboard.press("Space");
      await expect(region.locator("[aria-live=polite]")).toContainText(s.right.en);
      if (n === 0) expect(await axe(page)).toEqual([]);
      if (n < scene.spots.length - 1) { await region.getByRole("button", { name: "Next number" }).focus(); await page.keyboard.press("Enter"); }
    }
    await expect(region.getByText(`You've explored ${scene.spots.length} of ${scene.spots.length}`)).toBeVisible();
    await expect(region.getByRole("button", { name: "Next number" })).toHaveCount(0);
  });

  test(`${r.id}: list view offers every question, and nothing is too small at 320px`, async ({ page }) => {
    const { scene } = await r.load();
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(`/${r.id}/rules?lang=hi`);
    const region = page.locator("section[aria-labelledby=street]");
    await region.locator(".spot").first().waitFor();
    for (const b of await region.locator(".spot").all()) { const box = (await b.boundingBox())!; expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(24); }
    await region.getByRole("button", { name: "सूची में दिखाएँ" }).click();
    await expect(region.locator("h3")).toHaveText(scene.spots.map((s) => s.question.hi!));
    await expect(region.locator(".street")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(await axe(page)).toEqual([]);
  });
}

test("the card link opens the card, and going back keeps your place", async ({ page }) => {
  await page.goto("/india/signs");
  await page.getByRole("link", { name: "Explore a street" }).click();
  await expect(page).toHaveURL(/\/india\/rules#street/);
  await expect(page.getByRole("heading", { name: "Point and learn" })).toBeFocused();
  await page.getByRole("button", { name: /Yellow box/ }).click();
  await page.getByRole("button", { name: "No", exact: true }).click();
  await page.getByRole("link", { name: /See the card/ }).click();
  await expect(page).toHaveURL(/\/india\/lines#india-lines-yellow-box-junction/);
  await expect(page.locator("#india-lines-yellow-box-junction")).toBeFocused();
  await expect(page.locator("#india-lines-yellow-box-junction")).toBeInViewport();
  await page.goBack();
  await expect(page.getByText("You've explored 1 of 8")).toBeVisible();
  await expect(page.getByRole("button", { name: /Yellow box.*explored/ })).toBeVisible();
});

test("a card link opened directly lands on the card", async ({ page }) => {
  await page.goto("/us/rules#us-rules-seatbelts");
  await expect(page.locator("#us-rules-seatbelts")).toBeFocused();
  await expect(page.locator("#us-rules-seatbelts")).toBeInViewport();
});

test("Escape returns from the question to its place in the picture", async ({ page }) => {
  await page.goto("/europe/rules");
  const spot = page.getByRole("button", { name: /30 zone sign/ });
  await spot.click();
  await expect(page.getByRole("heading", { name: /You turn into the next street/ })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(spot).toBeFocused();
});
