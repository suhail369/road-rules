import type { SignFace, SignSpec } from "../content/schema";
import { fullBoard, pictograms } from "./pictograms";
import { polygon, useTokens } from "./shared";

const octagon = (r: number): [number, number][] =>
  Array.from({ length: 8 }, (_, i) => {
    const a = Math.PI / 8 + (i * Math.PI) / 4;
    return [50 + r * Math.cos(a), 50 + r * Math.sin(a)];
  });

/** Equilateral triangle, centroid at (50, cy); down = apex at the bottom. */
const triangle = (side: number, cy: number, down: boolean): [number, number][] => {
  const R = side / Math.sqrt(3);
  const s = down ? -1 : 1;
  return [[50, cy - s * R], [50 + side / 2, cy + (s * R) / 2], [50 - side / 2, cy + (s * R) / 2]];
};

/** One sign face, drawn inside a 100 x 100 box. */
function Face({ face }: { face: SignFace }) {
  const { t, c } = useTokens();
  const fill = c(face.fill);
  const border = c(face.border);
  const red = c("signRed");
  let plate = null;
  let art = { x: 22, y: 22, k: 56 / 60 };
  let legendX = 50;
  let fitted: number[] = [];
  let legendY = 50;
  let legendSize = 26;

  switch (face.shape) {
    case "octagon":
      plate = face.outline ? (<><polygon points={polygon(octagon(50))} fill={c(face.outline)} /><polygon points={polygon(octagon(49))} fill={border} />
        <polygon points={polygon(octagon(46))} fill={fill} /></>) : (<><polygon points={polygon(octagon(50))} fill={fill} />
        <polygon points={polygon(octagon(45))} fill="none" stroke={border} strokeWidth={t.borderRatio.octagon * 100} /></>);
      legendSize = 27;
      break;
    case "triangle":
    case "inverted_triangle": {
      const down = face.shape === "inverted_triangle";
      const side = 98;
      const cy = down ? 35 : 63;
      const inradius = side / (2 * Math.sqrt(3));
      const inner = (side * (inradius - t.borderRatio.triangle * side - 2)) / inradius;
      plate = (<><polygon points={polygon(triangle(side - 8, cy, down))} fill={border} stroke={border} strokeWidth="8" strokeLinejoin="round" />
        <polygon points={polygon(triangle(inner, cy, down))} fill={fill} /></>);
      art = down ? { x: 34, y: 18, k: 32 / 60 } : { x: 29.5, y: 40, k: 41 / 60 };
      if (!down && t.triangleArt) art = { x: 50 - 20.5 * t.triangleArt, y: 81 - 41 * t.triangleArt, k: (41 / 60) * t.triangleArt };
      legendY = 29.5;
      legendSize = 12.5;
      break;
    }
    case "circle":
      plate = face.outline ? (<><circle cx="50" cy="50" r="49.5" fill={c(face.outline)} /><circle cx="50" cy="50" r="48" fill={border} /><circle cx="50" cy="50" r="45.5" fill={fill} /></>)
        : (<><circle cx="50" cy="50" r="49" fill={border} /><circle cx="50" cy="50" r={49 - t.borderRatio.circle * 98} fill={fill} /></>);
      legendSize = 44;
      break;
    case "diamond":
      plate = face.outline ? (<><path d="M50 4 96 50 50 96 4 50Z" fill={c(face.outline)} stroke={c(face.outline)} strokeWidth="7" strokeLinejoin="round" />
        <path d="M50 5.5 94.5 50 50 94.5 5.5 50Z" fill={fill} stroke={border} strokeWidth="3" strokeLinejoin="round" /></>)
        : <path d="M50 2 98 50 50 98 2 50Z" fill={fill} stroke={border} strokeWidth="2.4" strokeLinejoin="round" />;
      if (face.outline) art = { x: 25, y: 25, k: 50 / 60 };
      legendSize = 17;
      break;
    case "pentagon": {
      const p = (d: number) => `M50 ${3 + d * 1.36}L${97 - d} ${46 + d * 0.42}V${97 - d}H${3 + d}V${46 + d * 0.42}Z`;
      plate = (<><path d={p(0)} fill={c(face.outline ?? face.fill)} stroke={c(face.outline ?? face.fill)} strokeWidth="4" strokeLinejoin="round" /><path d={p(2.4)} fill={fill} stroke={border} strokeWidth="2.8" strokeLinejoin="round" /></>);
      art = { x: 23, y: 33, k: 54 / 60 };
      break;
    }
    case "pennant":
      plate = (<><path d="M4 16 96 50 4 84Z" fill={c(face.outline ?? face.fill)} stroke={c(face.outline ?? face.fill)} strokeWidth="6" strokeLinejoin="round" /><path d="M5 17.6 92.6 50 5 82.4Z" fill={fill} stroke={border} strokeWidth="2.6" strokeLinejoin="round" /></>);
      break;
    case "none":
      art = { x: 0, y: 40, k: 100 / 60 };
      break;
    default:
      if (face.size) {
        const [w, h] = face.size, x = 50 - w / 2, y = 50 - h / 2;
        const lines = face.legend?.lines ?? [], both = face.pictogram && lines.length > 0;
        let box = { x: x + 7, y: y + 7, w: w - 14, h: h - 14 };
        if (face.pictogram) {
          const side = !both ? Math.min(box.w, box.h) : face.layout === "row" ? Math.min(box.h, box.w * 0.3) : Math.min(box.w, box.h * 0.42);
          art = { x: face.layout === "row" && both ? box.x : 50 - side / 2, y: face.layout === "row" || !both ? 50 - side / 2 : box.y - 2, k: side / 60 };
          if (both) box = face.layout === "row" ? { ...box, x: box.x + side + 4, w: box.w - side - 4 } : { ...box, y: box.y + side - 2, h: box.h - side + 2 };
        }
        fitted = fitLines(lines, box.w, box.h, face.legend?.lang);
        legendX = box.x + box.w / 2;
        legendY = box.y + box.h / 2;
        plate = (<><rect x={x} y={y} width={w} height={h} rx="4.5" fill={c(face.outline ?? face.border)} /><rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx="3.8" fill={border} />
          <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx="2.6" fill={fill} />
          {face.legend?.panel && <rect x={box.x - 1} y={legendY - fitted[0]! * 0.75} width={box.w + 2} height={fitted[0]! * 1.5} rx="2" fill={c(face.legend.panel)} stroke={border} strokeWidth="1.2" />}</>);
      } else if (face.legend) {
        plate = (<><rect x="0" y="22" width="100" height="56" rx="5" fill={fill} /><rect x="3" y="25" width="94" height="50" rx="3" fill="none" stroke={border} strokeWidth="1.8" /></>);
        legendSize = 17;
      } else if (face.pictogram?.name === "bus_lane_board") {
        plate = (<><rect x="0" y="12" width="100" height="76" rx="5" fill={fill} /><rect x="3" y="15" width="94" height="70" rx="3" fill="none" stroke={border} strokeWidth="1.8" /></>);
        art = { x: 15, y: 20, k: 1.05 };
      } else {
        plate = (<><rect x="17" y="0" width="66" height="100" rx="5" fill={fill} /><rect x="19.5" y="2.5" width="61" height="95" rx="3" fill="none" stroke={border} strokeWidth="1.8" />
          <rect x="28" y="22" width="44" height="44" fill={c("signWhite")} /></>);
        art = { x: 31, y: 25, k: 38 / 60 };
      }
  }

  // Whole boards are drawn in the 100 x 100 box itself, not in the 60 x 60 symbol box.
  if (face.pictogram && fullBoard.has(face.pictogram.name)) art = { x: 0, y: 0, k: 1 };
  const Pic = face.pictogram ? pictograms[face.pictogram.name] : null;
  const lines = face.legend?.lines ?? [];
  const gap = legendSize * 0.98;
  // Long words on an eight-sided sign are narrowed, as the real condensed lettering is. The first line stays the biggest.
  let wide = null;
  if (face.shape === "octagon" && face.legend && Math.max(...lines.map((l) => ems(l))) * legendSize > 84) {
    const sizes = lines.length > 1 ? lines.map((_, i) => (i ? 11 : 27)) : [32];
    let y = 50 - sizes.reduce((a, b) => a + b, 0) / 2;
    wide = <g fontFamily={t.fonts.sign} fontWeight="700" textAnchor="middle" fill={c(face.legend.colour)}>{lines.map((l, i) => {
      const s = sizes[i]!, room = i === lines.length - 1 && i > 0 ? 60 : i ? 80 : 84;
      y += s;
      return <text key={i} lang={face.legend!.lang} fontSize={s} transform={`translate(50 ${y - s * 0.14}) scale(${Math.min(1, room / (ems(l, face.legend!.lang) * s)).toFixed(3)} 1)`}>{l}</text>;
    })}</g>;
  }
  const sign = (
    <g>
      {plate}
      {Pic && face.pictogram && <g fontFamily={t.fonts.sign} transform={`translate(${art.x} ${art.y}) scale(${art.k})`}>{Pic({ colour: c(face.pictogram.colour), red, white: c("signWhite"), c })}</g>}
      {face.legend && wide ? wide : face.legend && (
        <text lang={face.legend.lang} fontFamily={t.fonts.sign} fontWeight="700" textAnchor="middle" fill={c(face.legend.colour)} fontSize={legendSize}>
          {fitted.length ? stack(lines, fitted, legendX, legendY) : lines.map((l, i) => <tspan key={i} x={legendX} y={legendY + (i - (lines.length - 1) / 2) * gap + legendSize * 0.33}>{l}</tspan>)}
        </text>
      )}
      {face.bar && <path d={{ cross: "M21 79 79 21M21 21 79 79", single: "M21 79 79 21", single_down: "M21 21 79 79" }[face.bar]} stroke={red} strokeWidth={t.borderRatio.circle * 98} />}
      {face.postStripes && (
        <g>
          <rect x="37" y="92" width="26" height="62" fill={c("signWhite")} stroke={c("signBlack")} strokeWidth="1" />
          {Array.from({ length: face.postStripes }, (_, i) => <path key={i} d={`M37.5 ${103 + i * 17}l25 14v8l-25-14z`} fill={red} />)}
        </g>
      )}
    </g>
  );
  if (!face.backing && !face.plate && !face.limit) return sign;

  const plateY = 102, limitY = plateY + (face.plate ? PLATE + 2 : 0);
  return (
    <g>
      {face.backing ? (<><rect width="100" height="100" rx="6" fill={c("signBlack")} /><rect x="1.4" y="1.4" width="97.2" height="97.2" rx="5" fill={c(face.backing)} /><g transform="translate(6 3) scale(.88)">{sign}</g></>) : sign}
      {face.plate && (<>
        <rect y={plateY} width="100" height={PLATE} rx="6" fill={c(face.plate.fill)} />
        {face.plate.border && <rect x="2.6" y={plateY + 2.6} width="94.8" height={PLATE - 5.2} rx="4.4" fill="none" stroke={c(face.plate.border)} strokeWidth="3" />}
        <text lang={face.plate.lang} fontFamily={t.fonts.sign} fontWeight="700" textAnchor="middle" fill={c(face.plate.colour)}>
          {stack(face.plate.lines, fitLines(face.plate.lines, face.plate.border ? 82 : 90, PLATE - (face.plate.border ? 14 : 8), face.plate.lang), 50, plateY + PLATE / 2)}
        </text></>)}
      {face.limit && (<>
        <rect x="24" y={limitY} width="52" height={LIMIT} rx="4" fill={c("signWhite")} stroke={c("signBlack")} strokeWidth=".8" />
        <circle cx="50" cy={limitY + LIMIT / 2} r="23" fill={red} /><circle cx="50" cy={limitY + LIMIT / 2} r="18.4" fill={c("signWhite")} />
        <text fontFamily={t.fonts.sign} fontWeight="700" textAnchor="middle" fontSize="21" x="50" y={limitY + LIMIT / 2 + 7.2} fill={c("signBlack")}>{face.limit}</text></>)}
    </g>
  );
}
/** Rough width of bold text in ems: capitals and digits are wider than small letters. */
const ems = (l: string, lang?: string) => [...l].reduce((n, ch) => n + (lang === "ms" && /[MNOGWK]/.test(ch) ? 0.82 : /[A-Z0-9]/.test(ch) ? 0.7 : /[ .,:il-]/.test(ch) ? 0.34 : 0.57), 0);
/** Each line gets the largest size that fits the width; on boards with three or more lines, long ones end up smaller, as on real signs. */
const fitLines = (lines: string[], w: number, h: number, lang?: string) => {
  const sizes = lines.map((l) => Math.min(24, w / ems(l, lang)));
  const cap = Math.min(...sizes) * (lines.length > 2 ? 1.7 : 1);
  const capped = sizes.map((x) => Math.min(x, cap));
  const k = Math.min(1, h / (capped.reduce((a, b) => a + b, 0) * 1.12));
  return capped.map((x) => x * k);
};
const stack = (lines: string[], sizes: number[], x: number, mid: number) => {
  let y = mid - (sizes.reduce((a, b) => a + b, 0) * 1.12) / 2;
  return lines.map((l, i) => {
    const size = sizes[i]!;
    y += size * 1.12;
    return <tspan key={i} x={x} y={y - size * 0.24} fontSize={size}>{l}</tspan>;
  });
};
const PLATE = 58, LIMIT = 52;
const faceHeight = (f: SignFace) => (f.postStripes ? 154 : 100 + (f.plate ? PLATE + 2 : 0) + (f.limit ? LIMIT + 2 : 0));

export const signViewBox = (spec: SignSpec) => {
  const n = spec.faces.length;
  return `0 0 ${n * 100 + (n - 1) * 14 + 8} ${Math.max(...spec.faces.map(faceHeight)) + 8}`;
};

export function Sign({ spec }: { spec: SignSpec }) {
  return <>{spec.faces.map((f, i) => <g key={i} transform={`translate(${4 + i * 114} 4)`}><Face face={f} /></g>)}</>;
}
