import { expect, test, type Page } from "@playwright/test";

const paint = (page: Page) => page.locator("[data-dashes]").first().getAttribute("d");

test("the hero road drives in, comes to rest within 5 seconds, then moves only with the page", async ({ page }) => {
  await page.goto("/india/signs");
  const a = await paint(page);
  await expect.poll(() => paint(page)).not.toBe(a);
  await page.waitForTimeout(4500);
  const rest = await paint(page);
  await page.waitForTimeout(500);
  expect(await paint(page)).toBe(rest);
  await page.evaluate(() => scrollTo(0, 200));
  await expect.poll(() => paint(page)).not.toBe(rest);
});

test("reduced motion: the hero road never moves", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/india/signs");
  const a = await paint(page);
  await page.evaluate(() => scrollTo(0, 200));
  await page.waitForTimeout(400);
  expect(await paint(page)).toBe(a);
});

for (const [region, side] of [["india", "left"], ["us", "right"], ["australia", "left"], ["singapore", "left"], ["europe", "right"], ["malaysia", "left"]] as const) {
  test(`${region}: your car keeps ${side} in the hero, and no words lie under a road sign`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [width, lang] of [[1200, "en"], [1200, "hi"], [1920, "en"], [820, "hi"], [320, "hi"]] as const) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/${region}/signs?lang=${lang}`);
      await page.locator(".road-scene").waitFor();
      await page.evaluate(() => document.fonts.ready);
      const r = await page.evaluate(() => {
        const svg = document.querySelector(".road-scene")!, box = (e: Element) => e.getBoundingClientRect();
        const car = box(svg.lastElementChild!), other = [...svg.querySelectorAll<SVGGElement>("[data-pace='2.1']")].filter((g) => g.style.display !== "none").map(box)[0]!;
        const signs = [...svg.querySelectorAll("[data-z] svg")].map(box);
        const words = [...document.querySelectorAll(".hero h1, .hero .lead, .hero .btn, .hero .more a")].flatMap((e) => { const g = document.createRange(); g.selectNodeContents(e); return [...g.getClientRects()]; });
        return { car: car.x + car.width / 2, other: other.x + other.width / 2, hits: signs.filter((s) => words.some((w) => w.left < s.right && s.left < w.right && w.top < s.bottom && s.top < w.bottom)).length };
      });
      expect(Math.sign(r.car - r.other), `${width} ${lang}`).toBe(side === "left" ? -1 : 1);
      expect(r.hits, `signs under words at ${width} ${lang}`).toBe(0);
    }
  });
}
