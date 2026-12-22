import type { ReactNode } from "react";
import type { RegionId } from "../content/schema";

/** Points of a star with n tips, first tip up unless turned. */
const star = (x: number, y: number, R: number, n = 5, inner = 0.382, turn = 0) =>
  `M${Array.from({ length: n * 2 }, (_, i) => { const a = (i * Math.PI) / n + turn, r = i % 2 ? R * inner : R; return `${+(x + r * Math.sin(a)).toFixed(2)} ${+(y - r * Math.cos(a)).toFixed(2)}`; }).join("L")}Z`;
const stripes = (n: number, w: number, h: number) => Array.from({ length: Math.ceil(n / 2) }, (_, i) => `M0 ${+((i * 2 * h) / n).toFixed(2)}h${w}v${+(h / n).toFixed(2)}H0Z`).join("");

const usStars = Array.from({ length: 9 }, (_, row) => Array.from({ length: row % 2 ? 5 : 6 }, (_, i) => star((row % 2 ? 12.67 : 6.33) + i * 12.67, 5.38 * (row + 1), 3.08)).join("")).join("");
const euStars = Array.from({ length: 12 }, (_, i) => star(27 + 12 * Math.sin((i * Math.PI) / 6), 18 - 12 * Math.cos((i * Math.PI) / 6), 2)).join("");
const sgStars = Array.from({ length: 5 }, (_, i) => star(63 + 13 * Math.sin((i * 2 * Math.PI) / 5), 31 - 13 * Math.cos((i * 2 * Math.PI) / 5), 5.4)).join("");
const spokes = Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 12, x = +(8 * Math.sin(a)).toFixed(2), y = +(8 * Math.cos(a)).toFixed(2); return `M${45 - x} ${30 - y}L${45 + x} ${30 + y}`; }).join("");

/** width, height, picture. Proportions are the official ones; "Continental Europe" uses the flag of Europe. */
const flags: Record<RegionId, [number, number, ReactNode]> = {
  india: [90, 60, <><path d="M0 0H90V20H0Z" fill="#ff9933" /><path d="M0 20H90V40H0Z" fill="#fff" /><path d="M0 40H90V60H0Z" fill="#138808" /><circle cx="45" cy="30" r="8.2" fill="none" stroke="#000080" strokeWidth="1.6" /><path d={spokes} stroke="#000080" strokeWidth=".7" /><circle cx="45" cy="30" r="1.8" fill="#000080" /></>],
  us: [190, 100, <><path d="M0 0H190V100H0Z" fill="#fff" /><path d={stripes(13, 190, 100)} fill="#b22234" /><path d="M0 0H76V53.85H0Z" fill="#3c3b6e" /><path d={usStars} fill="#fff" /></>],
  australia: [120, 60, <><path d="M0 0H120V60H0Z" fill="#012169" /><path d="M0 0 60 30M60 0 0 30" stroke="#fff" strokeWidth="6" /><path d="M30 15 0 0V2.24L25.53 15ZM30 15 60 0H55.530L30 12.760ZM30 15 60 30V27.760L34.470 15ZM30 15 0 30H4.470L30 17.240Z" fill="#c8102e" /><path d="M30 0V30M0 15H60" stroke="#fff" strokeWidth="10" /><path d="M30 0V30M0 15H60" stroke="#c8102e" strokeWidth="6" /><path d="M0 30H60V34H0ZM60 0H64V30H60Z" fill="#012169" />
    <path d={[star(30, 45, 9, 7, 0.444), star(90, 50, 4.29, 7, 0.444), star(75, 26.25, 4.29, 7, 0.444), star(90, 10, 4.29, 7, 0.444), star(103.33, 22.25, 4.29, 7, 0.444), star(96, 32.5, 2.5)].join("")} fill="#fff" /></>],
  singapore: [180, 120, <><path d="M0 0H180V60H0Z" fill="#ee2536" /><path d="M0 60H180V120H0Z" fill="#fff" /><circle cx="42" cy="31" r="23" fill="#fff" /><circle cx="54" cy="31" r="23" fill="#ee2536" /><path d={sgStars} fill="#fff" /></>],
  europe: [54, 36, <><path d="M0 0H54V36H0Z" fill="#039" /><path d={euStars} fill="#fc0" /></>],
  malaysia: [280, 140, <><path d="M0 0H280V140H0Z" fill="#fff" /><path d={stripes(14, 280, 140)} fill="#cc0001" /><path d="M0 0H140V80H0Z" fill="#010066" /><circle cx="60" cy="40" r="30" fill="#fc0" /><circle cx="69" cy="40" r="26.500" fill="#010066" /><path d={star(88, 40, 22, 14, 0.56)} fill="#fc0" /></>],
};

/** Decoration: the name of the place always stands beside it. */
export function Flag({ id }: { id: RegionId }) {
  const [w, h, art] = flags[id];
  return <svg className="flag" viewBox={`0 0 ${w} ${h}`} data-flag={id} aria-hidden="true">{art}<rect width={w} height={h} fill="none" stroke="#202124" strokeOpacity=".35" strokeWidth={h / 18} /></svg>;
}
