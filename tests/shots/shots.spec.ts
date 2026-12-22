import { test } from "@playwright/test";

const regions = (process.env.REGION ?? "india").split(",");
/** REGION=singapore,malaysia picks the regions. Files are named region-width-tab-language. */
for (const region of regions) for (const [w, scale] of [[1280, 1], [375, 2]] as const) for (const tab of ["signs", "lines", "symbols", "rules"]) for (const q of ["", "?mode=full&lang=hi"]) {
  test(`${region} ${w} ${tab} ${q}`, async ({ browser, baseURL }) => {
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
