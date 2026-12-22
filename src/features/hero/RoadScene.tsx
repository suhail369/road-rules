import { useLayoutEffect, useRef } from "react";
import type { ContentItem, RegionConfig, SignFace } from "../../content/schema";
import { useTokens } from "../../render/shared";
import { Sign, signViewBox } from "../../render/Sign";
import { HORIZON, MyCar, OtherCar, places, Plant } from "./scenery";

/**
 * The road ahead, seen from behind your car. Everything has a place on a flat ground: u across the road
 * (0 = centre line), z away from the viewer. scale = 1 / z puts it on screen, so things grow as they come near.
 */
const HALF = 430, POST = 372, SIGN = 270;
const DRIVE_MS = 3400, DRIVE = 10;

const project = (u: number, z: number, side: number) => {
  const s = 1 / z;
  return { s, x: (side < 0 ? 985 : 1005) + (u + side * 60) * s - (side * 17 * z) / (1 + z / 16), y: HORIZON + 330 * s };
};
const n = (v: number) => v.toFixed(1);
const strip = (u: number, w: number, from: number, to: number, side: number, steps = 1) => {
  const at = Array.from({ length: steps + 1 }, (_, i) => from * (to / from) ** (i / steps));
  const edge = (o: number, zs: number[]) => zs.map((z) => { const p = project(u + o, z, side); return `${n(p.x)} ${n(p.y)}`; });
  return `M${edge(-w / 2, at).join("L")}L${edge(w / 2, [...at].reverse()).join("L")}Z`;
};
const dashes = (moved: number, side: number) => {
  const gap = 1.3, first = gap - (((moved % gap) + gap) % gap);
  return Array.from({ length: 26 }, (_, i) => first + (i - 1) * gap).filter((z) => z + 0.55 > 0.8).map((z) => strip(0, 15, Math.max(z, 0.8), z + 0.55, side)).join("");
};
const place = (u: number, z: number, side: number) => { const p = project(u, z, side); return `translate(${n(p.x)} ${n(p.y)}) scale(${p.s.toFixed(4)})`; };

/** Three real signs of this region for the roadside. */
export function roadsideSigns(items: ContentItem[]): SignFace[] {
  return ["stop_sign", "sharp_curve_sign", "mandatory_turn_sign"].flatMap((c) => {
    const v = items.find((i) => i.conceptId === c)?.visual;
    return v?.kind === "sign" ? [v.spec.faces[0]!] : [];
  });
}

/** Drives up once, comes to rest, then moves only with the page. Stays still when reduced motion is asked for. */
export function RoadScene({ config, items }: { config: RegionConfig; items: ContentItem[] }) {
  const { c, centre } = useTokens();
  const svg = useRef<SVGSVGElement>(null);
  /** Left traffic: your half of the road is on the left (-1). */
  const side = config.trafficKeeps === "left" ? -1 : 1;
  const p = places[config.id];

  useLayoutEffect(() => {
    const el = svg.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const things = [...el.querySelectorAll<SVGGElement>("[data-z]")].map((g) => ({ g, u: Number(g.dataset.u), z: Number(g.dataset.z), pace: Number(g.dataset.pace) }));
    const paint = el.querySelector("[data-dashes]")!;
    let frame = 0, left = 1;
    const draw = () => {
      const rolled = (Math.max(0, scrollY) / Math.max(1, el.clientHeight)) * 1.5;
      const beside = innerWidth >= 1200;
      for (const { g, u, z, pace } of things) {
        const now = z + (left * DRIVE - rolled) * pace;
        g.style.display = now > 0.7 ? "" : "none";
        if (now <= 0.7) continue;
        g.setAttribute("transform", place(u, now, side));
        // Where the words stand beside the road, things that would pass behind them fade out first.
        g.style.opacity = beside ? String(Math.min(1, Math.max(0, (project(u, now, side).x - 460) / 80))) : "";
      }
      paint.setAttribute("d", dashes(rolled - left * DRIVE, side));
    };
    const start = performance.now();
    const drive = (time: number) => {
      left = (1 - Math.min(1, Math.max(0, time - start) / DRIVE_MS)) ** 3;
      draw();
      frame = left > 0 ? requestAnimationFrame(drive) : 0;
    };
    const onScroll = () => { frame ||= requestAnimationFrame(() => { frame = 0; draw(); }); };
    draw();
    frame = requestAnimationFrame(drive);
    addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", onScroll); };
  }, [config.id, side]);

  const signs = roadsideSigns(items).map((face, i) => ({ z: [1.72, 3.1, 5.4][i]!, u: side * (HALF + 105), pace: 1, art: <Post face={face} /> }));
  const plants = [-7.5, -5.5, -3.6, -1.8, -0.4, 2.3, 3.6, 5, 6.8, 9, 12].flatMap((z, i) => [
    { z: z + 0.12, u: -side * (HALF + 260 + (i % 3) * 150), pace: 1, art: <Plant kind={p.trees[i % 3]!} /> },
    { z: z + 0.7, u: side * (HALF + 420 + (i % 2) * 190), pace: 1, art: <Plant kind={p.trees[(i + 1) % 3]!} /> },
  ]);
  const cars = [{ z: -9, u: -side * HALF * 0.5, pace: 2.1, art: <OtherCar /> }, { z: 3.3, u: -side * HALF * 0.5, pace: 2.1, art: <OtherCar /> }];
  const things = [...signs, ...plants, ...cars].sort((a, b) => b.z - a.z);

  return (
    <svg ref={svg} className="road-scene" viewBox="0 0 1440 720" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <rect y="-900" width="1440" height="1400" fill={p.sky} />
      {p.far}
      <rect y={HORIZON} width="1440" height="280" fill={p.land} />
      <path d={strip(0, HALF * 2 + 150, 0.8, 60, side, 24)} fill={p.verge} />
      <path d={strip(0, HALF * 2, 0.8, 60, side, 24)} fill={c("asphalt")} />
      {[-1, 1].map((e) => <path key={e} d={strip(e * (HALF - 26), 13, 0.8, 40, side, 24)} fill={c("markWhite")} />)}
      <path data-dashes="" d={dashes(0, side)} fill={centre} />
      {things.map((t) => <g key={`${t.z} ${t.u}`} data-z={t.z} data-u={t.u} data-pace={t.pace} transform={t.z > 0.7 ? place(t.u, t.z, side) : undefined} style={t.z > 0.7 ? undefined : { display: "none" }}>{t.art}</g>)}
      <g transform={place(side * HALF * 0.5, 1.42, side)}><MyCar keeps={config.trafficKeeps} /></g>
    </svg>
  );
}

function Post({ face }: { face: SignFace }) {
  const [, , w, h] = signViewBox({ faces: [face] }).split(" ").map(Number) as [number, number, number, number];
  const height = (SIGN * h) / w;
  return (
    <g>
      <ellipse cx="0" cy="0" rx="34" ry="8" fill="#000" opacity=".22" />
      <rect x="-7" y={-POST - 60} width="14" height={POST + 60} fill="#6d747c" /><rect x="-7" y={-POST - 60} width="5" height={POST + 60} fill="#969da4" />
      <svg x={-SIGN / 2} y={-POST - SIGN / 2} width={SIGN} height={height} viewBox={`0 0 ${w} ${h}`}><Sign spec={{ faces: [face] }} /></svg>
    </g>
  );
}
