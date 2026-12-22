/**
 * Runs after `vite build`. Writes a ready-made page for every region and topic, so words and pictures show before any
 * script has loaded. The app then takes the page over without redrawing it (see src/main.tsx).
 * The page itself is in English with Simple text. dist/ready/ holds its content in Hindi and with Full rule, which a
 * small script swaps in for readers who chose those.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router-dom";
import { TAB_IDS } from "../src/content/constants";
import { regions } from "../src/content/registry";
import { loadRegion } from "../src/features/useRegion";
import { tabNames, ui } from "../src/i18n/ui";
import { loadCompare, routes } from "../src/routes";

type Chunk = { file: string; src?: string; imports?: string[]; css?: string[] };
const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8")) as Record<string, Chunk>;
const chunk = (key: string) => { const c = manifest[key]; if (!c) throw new Error(`Not in the build: ${key}`); return c; };
/** A file and everything it imports, without what the page loads anyway. */
const files = (key: string, seen = new Set<string>()): Set<string> => {
  if (key !== "index.html" && !seen.has(chunk(key).file)) { seen.add(chunk(key).file); chunk(key).imports?.forEach((k) => files(k, seen)); }
  return seen;
};
const region = (id: string) => [...new Set([...files(`src/content/regions/${id}/index.ts`), ...files(`src/content/scenes/${id}.ts`)])].map((f) => `/${f}`);
const font = (script: string) => { const c = Object.values(manifest).find((x) => x.file.includes(`google-sans-${script}-wght`)); if (!c) throw new Error(`Font missing: ${script}`); return `/${c.file}`; };

const css = chunk("index.html").css![0]!;
/** Adds the Hindi font for Hindi readers and, on Compare, what its two places need. */
const early = `var add = function (href, as, low) { var l = document.createElement("link"); l.rel = as ? "preload" : "modulepreload"; if (as) { l.as = as; l.type = "font/woff2"; } l.crossOrigin = ""; if (low) l.fetchPriority = "low"; l.href = href; document.head.appendChild(l); };
        if (hindi) add(${JSON.stringify(font("devanagari"))}, "font");`;
const compare = `var files = ${JSON.stringify(Object.fromEntries(regions.map((r) => [r.id, region(r.id)])))}, parts = path.split("/");
        if (parts[1] === "compare") ${JSON.stringify([...files("src/features/ComparePage.tsx")].map((f) => `/${f}`))}.forEach(function (f) { add(f); }), (files[parts[2]] || []).concat(files[parts[3]] || []).forEach(function (f) { add(f, "", true); });`;

const fetchView = `if (want && !/list/.test(want)) window.swapped = fetch("/ready" + path.replace(/\\/$/, "") + "." + want + ".html").then(function (r) { if (!r.ok) throw 0; return r.text(); });`;
/** Straight after the page content, because it needs that to be there. */
const swapView = `<script>if (window.swapped) window.swapped = window.swapped.then(function (text) { var root = document.getElementById("root"), html = document.documentElement; root.innerHTML = text; root.dataset.view = html.dataset.want; html.classList.remove("wait"); });</script>`;

const swap = (s: string, from: string | RegExp, to: string) => { if (!(typeof from === "string" ? s.includes(from) : from.test(s))) throw new Error(`Not in index.html: ${from}`); return s.replace(from, () => to); };
let shell = readFileSync("dist/index.html", "utf8");
shell = swap(shell, /<link rel="stylesheet"[^>]*>/, `<link rel="preload" href="${font("latin")}" as="font" type="font/woff2" crossorigin>\n    <style>${readFileSync(`dist/${css}`, "utf8")}</style>`);
const fallback = swap(shell, "/*preload*/", `${early}\n        ${compare}`);
shell = swap(shell, "/*preload*/", `${early}\n        ${fetchView}`);

const handler = createStaticHandler(routes);
async function draw(path: string, query = "") {
  const context = await handler.query(new Request(`http://localhost${path}${query}`));
  if (context instanceof Response) throw new Error(`${path} redirects`);
  return renderToString(<StrictMode><StaticRouterProvider router={createStaticRouter(routes, context)} context={context} hydrate={false} /></StrictMode>);
}
const save = (path: string, text: string) => { mkdirSync(`dist${path.slice(0, path.lastIndexOf("/"))}`, { recursive: true }); writeFileSync(`dist${path}.html`, text); };

async function write(path: string, title: string, preload: string[]) {
  let html = swap(shell, "<title>World Road Rules</title>", `<title>${title} | ${ui.app.en}</title>${preload.map((f) => `\n    <link rel="modulepreload" crossorigin href="${f}">`).join("")}`);
  html = swap(html, '<div id="root"></div>', `<div id="root" data-page="${path}" data-view="">${await draw(path)}</div>\n    ${swapView}`);
  save(path, html);
  save(`/ready${path}.hi`, await draw(path, "?lang=hi"));
  save(`/ready${path}.full`, await draw(path, "?mode=full"));
  save(`/ready${path}.hi-full`, await draw(path, "?mode=full&lang=hi"));
}

// index.html also opens Compare. It holds the top of that page, drawn before any region has loaded.
await loadCompare();
const top = async (lang: string) => `<template id="compare-${lang}">${await draw("/compare/india/us/signs", `?lang=${lang}`)}</template>`;
const showTop = `<script>(function () { var p = location.pathname.split("/"), html = document.documentElement, root = document.getElementById("root"); if (p[1] !== "compare") return; root.appendChild(document.getElementById("compare-" + (html.lang === "hi" ? "hi" : "en")).content.cloneNode(true)); root.querySelectorAll("select").forEach(function (s, i) { if (p[i + 2]) s.value = p[i + 2]; }); html.classList.remove("wait"); })();</script>`;
writeFileSync("dist/index.html", swap(fallback, '<div id="root"></div>', `<div id="root"></div>\n    ${await top("en")}\n    ${await top("hi")}\n    ${showTop}`));

for (const r of regions) {
  await loadRegion(r.id);
  for (const tab of TAB_IDS) await write(`/${r.id}/${tab}`, `${r.name.en}: ${tabNames[tab].en}`, region(r.id));
}
await write("/about", ui.about.en, []);
rmSync("dist/.vite", { recursive: true });
console.log(`${regions.length * TAB_IDS.length + 1} pages ready`);
