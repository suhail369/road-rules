import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" } as never);

for (const [width, height] of [[320, 640], [360, 740], [390, 844], [430, 932], [560, 900], [561, 900], [667, 375], [760, 1024], [761, 1024], [844, 390], [932, 430]] as const) {
  test(`${width}x${height}: all four topics in view, short header, nothing sideways`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const path of ["/india/signs", "/us/rules", "/europe/lines?lang=hi", "/malaysia/symbols?lang=hi", "/compare/india/us/signs", "/compare/europe/australia/rules?lang=hi", "/about?lang=hi"]) {
      await page.goto(path);
      await page.locator("h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      const r = await page.evaluate(() => ({
        sideways: document.documentElement.scrollWidth - innerWidth,
        cut: [...document.querySelectorAll(".tabs a")].filter((a) => { const b = a.getBoundingClientRect(), u = a.closest("ul")!.getBoundingClientRect(); return b.left < u.left - 1 || b.right > u.right + 1 || a.scrollWidth > a.clientWidth + 1; }).map((a) => a.textContent),
        header: document.querySelector(".top")!.getBoundingClientRect().height,
        stuck: [".tabs ul", ".top"].map((s) => document.querySelector(s)).filter((e) => e && getComputedStyle(e.closest(".tabs, .top")!).position === "sticky").reduce((n, e) => n + e!.getBoundingClientRect().height, 0),
      }));
      expect(r.sideways, path).toBeLessThanOrEqual(0);
      expect(r.cut, path).toEqual([]);
      expect(r.header, path).toBeLessThanOrEqual(width < 360 ? 172 : 120);
      expect(r.stuck / page.viewportSize()!.height, `${path}: share of the screen that stays covered`).toBeLessThan(0.2);
    }
  });
}
