import type { RegionTokens } from "../content/schema";
import { useTokens } from "./shared";

type Dir = "left" | "straight" | "right";
type Style = NonNullable<RegionTokens["arrow"]>;
interface Shape { d: string[]; from: number; to: number; length: number }

/*
 * Painted arrows, in millimetres: x across the lane from the foot of the stem, y forward along the road.
 * s = 1 bends right, s = -1 bends left. Each side is written out from these numbers; no artwork is mirrored.
 */

/** Tapering stem and tall narrow heads: IRC:35-2015 Table B.1, AM01 to AM07. */
const slim = {
  straight: "M-150 0H150L50 2300H250L0 3500L-250 2300H-50Z",
  turn: (s: number) => `M${-150 * s} 0H${150 * s}L${50 * s} 1950C${60 * s} 2200 ${110 * s} 2310 ${200 * s} 2420V2000L${500 * s} 2650L${200 * s} 3500V2710C${30 * s} 2450 ${-50 * s} 2250 ${-50 * s} 1950Z`,
  branch: (s: number) => `M0 850H${110 * s}C${115 * s} 1050 ${230 * s} 1180 ${400 * s} 1220V900L${600 * s} 1300L${400 * s} 1900V1500C${300 * s} 1440 ${150 * s} 1380 ${60 * s} 1340H0Z`,
};
/** Even stem, curved side arm and barbed heads: ATJ 2D/85 Figure 3.28. The turn arrow gets a short straight foot elsewhere. */
const barbed = {
  straight: "M-92 0H92V1950L412 1875L0 3000L-412 1875L-92 1950Z",
  turn: (s: number, foot: number) => `M${-120 * s} 0H${120 * s}V${foot}C${120 * s} ${foot + 400} ${480 * s} ${foot + 700} ${860 * s} ${foot + 830}V${foot + 450}L${1350 * s} ${foot + 1150}L${720 * s} ${foot + 1580}L${820 * s} ${foot + 1130}C${370 * s} ${foot + 1040} ${-120 * s} ${foot + 620} ${-120 * s} ${foot}Z`,
  branch: (s: number) => `M0 0H${160 * s}V300C${160 * s} 700 ${380 * s} 1030 ${620 * s} 1160L${640 * s} 760L${1130 * s} 1420L${520 * s} 1850L${590 * s} 1410C${300 * s} 1330 ${130 * s} 1130 ${75 * s} 880H0Z`,
};
/** Heavier stem and swept-back barbs: MUTCD Figure 3B-21, arrows A to C. */
const swept = {
  straight: (length: number) => `M-147 0H147V${length - 1300}L500 ${length - 1590}L0 ${length}L-500 ${length - 1590}L-147 ${length - 1300}Z`,
  turn: (s: number) => `M${-140 * s} 0H${140 * s}V450C${140 * s} 900 ${360 * s} 1170 ${700 * s} 1170H${900 * s}L${770 * s} 550L${1575 * s} 1490L${770 * s} 2170L${900 * s} 1620H${700 * s}C${150 * s} 1620 ${-140 * s} 1150 ${-140 * s} 450Z`,
};

function shapeFor(style: Style, dirs: Dir[]): Shape {
  const ahead = dirs.includes("straight");
  const sides = dirs.filter((d) => d !== "straight").map((d) => (d === "left" ? -1 : 1));
  const reach = (n: number, own: number) => ({ from: Math.min(-own, ...sides.map((s) => s * n)), to: Math.max(own, ...sides.map((s) => s * n)) });
  if (style === "slim" || style === "slim_wide") {
    const d = ahead ? [slim.straight, ...sides.map(slim.branch)] : sides.map(slim.turn);
    return { d, ...reach(ahead ? 600 : 500, ahead ? 250 : 150), length: 3500 };
  }
  if (style === "swept") {
    const length = ahead && sides.length ? 3460 : ahead ? 3000 : 2170;
    return { d: [...(ahead ? [swept.straight(length)] : []), ...sides.map(swept.turn)], ...reach(1575, ahead ? 500 : 140), length };
  }
  const foot = style === "barbed_foot" ? 700 : 0;
  const d = ahead ? [barbed.straight, ...sides.map(barbed.branch)] : sides.map((s) => barbed.turn(s, foot));
  return { d, ...reach(ahead ? 1130 : 1350, ahead ? 412 : 120), length: ahead ? 3000 : foot + 1580 };
}

/** Turns a path in road millimetres (y forward) into drawing units (y down), so no flip transform is needed. Absolute M, L, C, H, V, Z only. */
const place = (d: string, fx: (mm: number) => number, fy: (mm: number) => number) =>
  d.replace(/([MLCHV])([^MLCHVZ]*)/g, (_, cmd: string, nums: string) =>
    cmd + (nums.match(/-?[\d.]+/g) ?? []).map((n, i) => +(cmd === "H" || (cmd !== "V" && i % 2 === 0) ? fx(+n) : fy(+n)).toFixed(2)).join(" "));

/** Painted lane arrow in the region's own style, centred on x and y. k: drawing units for one metre along the road. */
export function LaneArrow({ dirs, x, y, k = 43, fill }: { dirs: Dir[]; x: number; y: number; k?: number; fill: string }) {
  const style = useTokens().t.arrow ?? "slim";
  const { d, from, to, length } = shapeFor(style, dirs);
  const ky = k / 1000, kx = ky * (style === "slim_wide" ? 1.6 : style === "slim" ? 1.15 : 1);
  const parts = d.map((p) => place(p, (mm) => x + (mm - (from + to) / 2) * kx, (mm) => y - (mm - length / 2) * ky));
  return <g fill={fill}>{parts.map((p) => <path key={p} d={p} />)}</g>;
}

/** Long arrow that leans to one side, as in IRC:35-2015 Figure 8.2 (AM17). Drawn twice as wide as it is, so the lean can be seen. */
export function DeflectionArrow({ s, x, y, length, fill }: { s: 1 | -1; x: number; y: number; length: number; fill: string }) {
  const p = (a: number, b: number) => `${(a - 300) * s} ${b}`;
  const ky = length / 4500;
  return (
    <path fill={fill}
      d={place(`M${p(0, 0)}C${p(0, 1200)} ${p(60, 2200)} ${p(240, 3080)}L${p(80, 3380)}L${p(660, 4500)}L${p(500, 2640)}L${p(345, 2930)}C${p(200, 2200)} ${p(150, 1200)} ${p(150, 0)}Z`, (mm) => x + mm * ky * 2, (mm) => y + length / 2 - mm * ky)} />
  );
}
