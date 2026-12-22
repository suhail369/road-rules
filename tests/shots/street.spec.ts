import { test } from "@playwright/test";

/** Point & Learn pictures: REGION=india,us npx playwright test -c playwright.shots.ts street */
for (const region of (process.env.REGION ?? "india").split(",")) for (const w of [1280, 320]) for (const q of ["", "?lang=hi"]) {
  test(`street ${region} ${w} ${q}`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    await page.goto(`${baseURL}/${region}/rules${q}`);
    await page.locator(".spot").first().click();
    await page.locator(".opt").first().click();
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: ".tabs,.top{position:static!important}" });
    await page.locator("section[aria-labelledby=street]").screenshot({ path: `screenshots/street-${region}-${w}${q ? "-hi" : "-en"}.png` });
  });
}
