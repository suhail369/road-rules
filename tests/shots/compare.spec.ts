import { test } from "@playwright/test";

/** Compare pictures: PAIRS=india/us,europe/malaysia npx playwright test -c playwright.shots.ts compare */
for (const pair of (process.env.PAIRS ?? "india/us").split(",")) for (const w of [1280, 375]) for (const [tab, q] of [["signs", ""], ["lines", "?lang=hi&mode=full"]] as const) {
  test(`compare ${pair} ${w} ${tab}`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ viewport: { width: w, height: 800 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    await page.goto(`${baseURL}/compare/${pair}/${tab}${q}`);
    await page.locator(".card").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: ".tabs,.top{position:static!important}" });
    await page.screenshot({ path: `screenshots/compare-${pair.replace("/", "-")}-${w}-${tab}.png`, fullPage: true });
  });
}
