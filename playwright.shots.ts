/** Takes full-page review screenshots: npx playwright test -c playwright.shots.ts */
import base from "./playwright.config";
export default { ...base, testDir: "tests/shots" };
