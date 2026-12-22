import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { choose } from "./place";

const TABS = ["signs", "lines", "symbols", "rules"];
const showAll = (page: Page) => page.addStyleTag({ content: ".rise{opacity:1!important;transform:none!important;transition:none!important}" });

for (const region of ["india", "singapore", "malaysia", "australia", "us", "europe"]) for (const tab of TABS) for (const q of ["", "?mode=full", "?lang=hi", "?mode=full&lang=hi"]) {
  test(`axe, network and width: ${region}/${tab}${q}`, async ({ page, baseURL }) => {
    const outside: string[] = [], errors: string[] = [];
    page.on("request", (r) => { if (!r.url().startsWith(`${baseURL}/`) && !r.url().startsWith("data:")) outside.push(r.url()); });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    await page.goto(`/${region}/${tab}${q}`);
    await expect(page.locator(".card").first()).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", q.includes("hi") ? "hi" : "en");
    await showAll(page);
    const res = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    expect(res.violations.map((v) => `${v.impact} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ") + " " + (n.any[0]?.message ?? "")).join(" | ")}`)).toEqual([]);
    for (const width of [320, 375, 640, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `sideways scroll at ${width}px`).toBeLessThanOrEqual(0);
    }
    expect(await page.evaluate(() => [...document.querySelectorAll("svg [transform]")].filter((e) => /scale\(\s*-|scale\([^)]*[ ,]-/.test(e.getAttribute("transform")!)).length)).toBe(0);
    expect(outside).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("first visit opens India, and choices are remembered", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/india\/signs$/);
  await page.getByRole("button", { name: "हिन्दी" }).click();
  await expect(page).toHaveURL(/lang=hi/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("भारत की सड़कों को समझें");
  await page.getByRole("button", { name: "पूरा नियम", exact: true }).click();
  await expect(page).toHaveURL(/mode=full/);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "hi");
  await expect(page.locator(".rule").first()).toBeVisible();
});

test("sign faces do not change with the language", async ({ page }) => {
  const faces = () => page.locator(".pic.sign svg text").allTextContents();
  await page.goto("/india/signs"); await expect(page.locator(".card").first()).toBeVisible();
  const en = await faces();
  await page.getByRole("button", { name: "हिन्दी" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "hi");
  expect(en.length).toBeGreaterThan(3);
  expect(await faces()).toEqual(en);
});

test("local rules note opens from the keyboard and tabs switch", async ({ page }) => {
  await page.goto("/india/lines");
  const b = page.getByRole("button", { name: "Local rules vary" }).first();
  await b.focus(); await page.keyboard.press("Enter");
  await expect(b).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".fold.open").first()).toContainText("National Highways");
  await page.getByRole("link", { name: "Core rules" }).focus(); await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/india\/rules/);
  await expect(page.getByRole("link", { name: "Core rules" })).toHaveAttribute("aria-current", "page");
});

test("reduced motion: nothing moves, and the roundabout steps by hand", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/india/rules");
  const card = page.locator("#india-rules-roundabout-direction");
  await expect(card.getByRole("button", { name: "Play" })).toBeVisible();
  const pose = () => card.locator("svg g[transform*='rotate']").last().getAttribute("transform");
  const a = await pose(); await page.waitForTimeout(400); expect(await pose()).toBe(a);
  await card.getByRole("button", { name: "Next step" }).click();
  await expect.poll(pose).not.toBe(a);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.locator(".rise")).toHaveCount(0);
});

test("the roundabout loop can be paused", async ({ page }) => {
  await page.goto("/india/rules");
  const card = page.locator("#india-rules-roundabout-direction");
  await card.getByRole("button", { name: "Pause" }).click();
  await expect(card.getByRole("button", { name: "Play" })).toBeVisible();
});

test("the About page has no accessibility problems", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("About this guide");
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
});

test("on a phone the current topic is visible in the pill bar", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/india/rules?lang=hi");
  await expect(page.locator(".card").first()).toBeVisible();
  // Scroll the page only. Scrolling the link itself would move the bar and hide a failure.
  await page.evaluate(() => scrollTo(0, 600));
  await expect(page.locator(".tabs [aria-current]")).toBeInViewport({ ratio: 1 });
});

test("the current topic stays in view when the web font arrives late", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.route("**/*.woff2", async (route) => { await new Promise((r) => setTimeout(r, 700)); await route.continue(); });
  await page.goto("/india/rules?lang=hi");
  await page.locator(".card").first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => scrollTo(0, 600));
  await expect(page.locator(".tabs [aria-current]")).toBeInViewport({ ratio: 1 });
});

test("cards below the fold rise in when scrolled to, and all end up visible", async ({ page }) => {
  await page.goto("/india/signs");
  await expect(page.locator(".rise").first()).toBeAttached();
  const last = page.locator(".rise").last();
  await expect(last).toHaveCSS("opacity", "0");
  await last.scrollIntoViewIfNeeded();
  await expect(last).toHaveCSS("opacity", "1");
});

test("changing region keeps the topic, moves focus to the title and announces it", async ({ page }) => {
  await page.goto("/india/lines");
  await expect(page.locator(".card").first()).toBeVisible();
  await choose(page.getByRole("combobox", { name: "Region" }), "Singapore");
  await expect(page).toHaveURL(/\/singapore\/lines/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Read the road in Singapore");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.getByRole("status").filter({ hasText: "Showing Singapore" })).toHaveCount(1);
  await expect(page.locator("#singapore-lines-double-solid-centre-line")).toBeVisible();
  await page.goto("/");
  await expect(page).toHaveURL(/\/singapore\/signs$/);
});

test("the place menu shows a flag beside every name and works from the keyboard", async ({ page }) => {
  await page.goto("/india/signs");
  const picker = page.getByRole("combobox", { name: "Region" });
  await expect(picker).toContainText("India");
  await expect(picker.locator("svg[data-flag='india']")).toBeVisible();
  await picker.focus();
  await page.keyboard.press("ArrowDown");
  const options = page.getByRole("option");
  await expect(options).toHaveCount(6);
  for (const o of await options.all()) await expect(o.locator("svg[data-flag]")).toHaveCount(1);
  await expect(page.getByRole("option", { selected: true })).toContainText("India");
  const axe = await new AxeBuilder({ page }).include(".pick").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(options).toHaveCount(0);
  await expect(picker).toBeFocused();
  await page.keyboard.press("m");
  await expect(page.locator(".pick-list .at")).toContainText("Malaysia");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/malaysia\/signs/);
  await expect(picker.locator("svg[data-flag='malaysia']")).toBeVisible();
});

for (const width of [320, 375, 1280]) test(`the open place menu stays on the screen at ${width}px, in Hindi too`, async ({ page }) => {
  await page.setViewportSize({ width, height: 640 });
  for (const url of ["/india/signs", "/india/signs?lang=hi", "/compare/india/us/signs"]) {
    await page.goto(url);
    for (const picker of await page.getByRole("combobox").all()) {
      await picker.click();
      const box = (await page.getByRole("listbox").boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      await page.keyboard.press("Escape");
    }
  }
});
