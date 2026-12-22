import { expect, test } from "@playwright/test";
import { TAB_IDS } from "../../src/content/constants";
import { regions } from "../../src/content/registry";

/** The definition of done, checked on every region and topic, in English and Hindi. */
for (const r of regions) for (const tab of TAB_IDS) {
  test(`every card is complete: ${r.id}/${tab}`, async ({ page }) => {
    const { config, items } = await r.load();
    const mine = items.filter((i) => i.tab === tab);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/${r.id}/${tab}?mode=full`);
    await expect(page.locator(".card")).toHaveCount(mine.length);
    const seen = await page.evaluate(() => [...document.querySelectorAll(".card")].map((c) => {
      const svg = c.querySelector(".pic svg[role=img]"), id = svg?.getAttribute("aria-labelledby");
      return {
        id: c.id, drawn: (svg?.querySelectorAll("path,rect,circle,text,polygon,line").length ?? 0) > 0 && svg!.getBoundingClientRect().height >= 160,
        alt: id ? document.getElementById(id)?.textContent : svg?.querySelector("title")?.textContent, checking: Boolean(c.querySelector(".status")), links: c.querySelectorAll(".rule a").length,
      };
    }));
    for (const i of mine) {
      const c = seen.find((x) => x.id === i.id);
      expect(c, i.id).toMatchObject({ drawn: true, alt: i.altText.en, checking: i.reviewStatus === "needs_review", links: i.sources.filter((s) => s.url).length });
    }

    const faults = await page.evaluate(() => {
      const out: string[] = [];
      const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
      for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) out.push(`id used twice: ${id}`);
      for (const a of document.querySelectorAll<HTMLAnchorElement>("a[href^=http]")) if (a.target !== "_blank" || !a.rel.includes("noopener")) out.push(`link without noopener: ${a.href}`);
      if (document.querySelector("img, image, iframe, video")) out.push("raster image or embed");
      // Mirrored text would have a negative determinant on its way to the screen.
      for (const t of document.querySelectorAll<SVGTextElement>("svg text")) {
        const m = t.getScreenCTM()!;
        if (m.a * m.d - m.b * m.c <= 0) out.push(`mirrored text: ${t.textContent}`);
        if (t.textContent!.trim() && /\p{L}{2}/u.test(t.textContent!) && !t.closest("[lang]:not(html)")) out.push(`sign words without lang: ${t.textContent}`);
      }
      // Links inside running text are exempt (WCAG 2.5.8); buttons, menus and stand-alone links are not.
      for (const e of document.querySelectorAll("button, select, nav a, .btn, .brand")) { const b = e.getBoundingClientRect(); if (b.width && Math.min(b.width, b.height) < 24) out.push(`small target ${Math.round(b.width)}x${Math.round(b.height)}: ${e.textContent}`); }
      const moving = document.getAnimations().length;
      if (moving) out.push(`${moving} animations running with reduced motion`);
      return out;
    });
    expect(faults).toEqual([]);
    expect(config.trafficKeeps).toMatch(/left|right/);
  });

  test(`text at 200% still fits: ${r.id}/${tab}`, async ({ page }) => {
    for (const lang of ["en", "hi"]) {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(`/${r.id}/${tab}?mode=full&lang=${lang}`);
      await page.locator(".card").first().waitFor();
      await page.addStyleTag({ content: "html{font-size:200%!important}" });
      for (const width of [1280, 640]) {
        await page.setViewportSize({ width, height: 800 });
        const cut = await page.evaluate(() => [
          ...(document.documentElement.scrollWidth > innerWidth ? [`page scrolls sideways by ${document.documentElement.scrollWidth - innerWidth}px`] : []),
          ...[...document.querySelectorAll<HTMLElement>("h1,h2,h3,h4,p,dd,dt,li,button,a,label,.card,.body")].filter((e) => !e.closest(".sr, .tabs, .fold, .spot") && !e.classList.contains("sr") && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline" && e.clientWidth).map((e) => `cut off: ${e.tagName} ${e.className} ${e.textContent!.slice(0, 40)}`),
        ]);
        expect(cut.slice(0, 5), `${lang} at ${width}px`).toEqual([]);
      }
    }
  });
}

for (const path of ["/india/signs", "/us/rules?mode=full&lang=hi", "/compare/singapore/us/lines"]) test(`keyboard: every stop is visible and in order on ${path}`, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(path);
  await page.locator(".card").first().waitFor();
  const total = await page.locator("a[href]:visible, button:visible, select:visible").count();
  const seen = new Set<string>();
  for (let n = 0; n < Math.min(total, 60); n++) {
    await page.keyboard.press("Tab");
    const at = await page.evaluate(() => {
      const e = document.activeElement as HTMLElement, s = getComputedStyle(e), b = e.getBoundingClientRect();
      const all = [...document.querySelectorAll("a[href], button, select")];
      // Each line of a wrapped link on its own: the middle of the box around them can be the text next to it.
      const covered = [...e.getClientRects()].some((r) => {
        const top = document.elementFromPoint(Math.min(Math.max(r.x + r.width / 2, 1), innerWidth - 1), Math.min(Math.max(r.y + r.height / 2, 1), innerHeight - 1));
        return !(top && (e.contains(top) || top.contains(e)));
      });
      return { index: all.indexOf(e), name: e.textContent!.slice(0, 40), ring: s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2 || s.boxShadow !== "none", covered, onScreen: b.bottom > 0 && b.top < innerHeight };
    });
    expect(at.index, `stop ${n} is a control`).toBeGreaterThanOrEqual(0);
    expect(at, `stop ${n}: ${at.name}`).toMatchObject({ ring: true, onScreen: true, covered: false });
    seen.add(String(at.index));
  }
  expect(seen.size).toBe(Math.min(total, 60));
});

test("Listen reads the simple text, one card at a time, and stops when the topic changes", async ({ page }) => {
  await page.addInitScript(() => {
    const log: string[] = [];
    const voices = [{ lang: "en-IN", name: "A" }, { lang: "en-US", name: "B" }];
    Object.assign(window, { log, SpeechSynthesisUtterance: class { constructor(public text: string) {} } });
    Object.defineProperty(window, "speechSynthesis", { value: {
      getVoices: () => voices, addEventListener() {}, removeEventListener() {},
      speak: (u: { text: string; rate: number; voice: { lang: string } }) => log.push(`speak ${u.voice.lang} ${u.rate} ${u.text}`), cancel: () => log.push("cancel"),
    } });
  });
  const { items } = await regions[0]!.load();
  const [a, b] = items.filter((i) => i.tab === "signs");
  await page.goto("/india/signs");
  const button = (id: string) => page.locator(`#${id}`).getByRole("button", { name: /^Listen/ });
  const log = () => page.evaluate(() => (window as unknown as { log: string[] }).log);
  await expect(button(a!.id)).toBeVisible();
  expect((await log()).filter((x) => x.startsWith("speak"))).toEqual([]);
  await button(a!.id).click();
  expect((await log()).at(-1)).toBe(`speak en-IN 0.9 ${a!.simple.speechText?.en ?? a!.simple.text.en}`);
  await expect(button(a!.id)).toHaveAttribute("aria-pressed", "true");
  await button(b!.id).click();
  await expect(button(a!.id)).toHaveAttribute("aria-pressed", "false");
  await expect(button(b!.id)).toHaveAttribute("aria-pressed", "true");
  expect((await log()).slice(-2)[0]).toBe("cancel");
  const before = (await log()).length;
  await page.getByRole("link", { name: "Street lines" }).click();
  await expect.poll(async () => (await log()).length).toBeGreaterThan(before);
  await expect.poll(async () => (await log()).at(-1)).toBe("cancel");
  await expect(page.locator(".card [aria-pressed=true]")).toHaveCount(0);
});

test("no Listen button where the browser cannot speak", async ({ page }) => {
  await page.addInitScript(() => { Reflect.deleteProperty(Window.prototype, "speechSynthesis"); Reflect.deleteProperty(window, "speechSynthesis"); });
  await page.goto("/india/signs");
  await expect(page.locator(".card").first()).toBeVisible();
  await expect(page.getByRole("button", { name: /^Listen/ })).toHaveCount(0);
});
