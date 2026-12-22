import { test } from "@playwright/test";

const region = process.env.REGION ?? "india";
/** REGION=singapore picks the region. Files are named region-width-tab-language. */
for (const [w, scale] of [[1280, 1], [375, 2]] as const) for (const tab of ["signs", "lines", "symbols", "rules"]) for (const q of ["", "?mode=full&lang=hi"]) {
  test(`${w} ${tab} ${q}`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ viewport: { width: w, height: 800 }, deviceScaleFactor: w === 375 ? 1 : scale, reducedMotion: "reduce" });
    await page.goto(`${baseURL}/${region}/${tab}${q}`);
    await page.locator(".card").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    const name = `screenshots/${region}-${w}-${tab}${q ? "-hi-full" : "-en"}`;
    await page.screenshot({ path: `${name}-top.png` });
    await page.addStyleTag({ content: ".tabs{position:static!important}.top{position:static!important}" });
    await page.screenshot({ path: `${name}.png`, fullPage: true });
  });
}
