import type { ContentItem, StreetPart, StreetScene } from "../content/schema";
import { BikeSymbol } from "./Marking";
import { Motorbike } from "./pictograms";
import { SignalHead } from "./Scene";
import { INK, useTokens } from "./shared";
import { Sign, signViewBox } from "./Sign";
import { Vehicle } from "./Vehicle";

/** Side of the square street plan, in drawing units. */
export const STREET = 640;
/** Millimetres of broken line to drawing units. Mark-to-gap ratios stay true. */
const ALONG = 0.009;

/** Crossroads seen from above: road runs 220-420 up the page and 240-380 across it. */
function Ground() {
  const { c } = useTokens();
  const blocks = [[-60, -60, 280, 300], [420, -60, 280, 300], [-60, 380, 280, 320], [420, 380, 280, 320]] as const;
  const houses = [[16, 18, 84, 96], [540, 18, 84, 140], [16, 470, 84, 150], [540, 500, 84, 122]] as const;
  const trees = [[58, 176, 20], [92, 206, 13], [580, 200, 17], [58, 434, 17], [586, 440, 21], [548, 466, 12], [500, 40, 15], [140, 40, 15]] as const;
  return (
    <g>
      <rect width={STREET} height={STREET} fill={c("asphalt")} />
      {blocks.map(([x, y, w, h]) => <g key={`${x} ${y}`}><rect x={x} y={y} width={w} height={h} rx="26" fill={c("footpath")} stroke={c("kerb")} strokeWidth="7" /><rect x={x + 26} y={y + 26} width={w - 52} height={h - 52} rx="14" fill={c("verge")} /></g>)}
      {houses.map(([x, y, w, h]) => <g key={`${x} ${y}`}><rect x={x} y={y} width={w} height={h} rx="5" fill="#f1efea" stroke="#b9b6ae" strokeWidth="2" /><path d={`M${x} ${y}l${w / 2} ${w / 2}l${w / 2} ${-w / 2}M${x} ${y + h}l${w / 2} ${-w / 2}l${w / 2} ${w / 2}M${x + w / 2} ${y + w / 2}V${y + h - w / 2}`} fill="none" stroke="#b9b6ae" strokeWidth="2" /></g>)}
      {trees.map(([x, y, r]) => <g key={`${x} ${y}`}><circle cx={x} cy={y} r={r} fill="#b7c4b0" /><circle cx={x - r * 0.2} cy={y - r * 0.2} r={r * 0.6} fill="#c8d3c1" /></g>)}
    </g>
  );
}

function Part({ p, items }: { p: StreetPart; items: ContentItem[] }) {
  const { t, c } = useTokens();
  switch (p.type) {
    case "sign": {
      const v = items.find((i) => i.id === p.item)?.visual;
      const face = v?.kind === "sign" ? v.spec.faces[p.face ?? 0] : undefined;
      if (!face) return null;
      return <svg x={p.x - p.size / 2} y={p.y - p.size / 2} width={p.size} height={p.size} viewBox={signViewBox({ faces: [face] })}><Sign spec={{ faces: [face] }} /></svg>;
    }
    case "line": {
      const [ax, ay] = p.a, [bx, by] = p.b;
      const w = p.w ?? 5, len = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / len, ny = (bx - ax) / len;
      const dash = p.dash ? t.dashes[p.dash] : undefined;
      if (p.zigzag) {
        // Separate strokes with a small gap, as the zigzags before a crossing are painted.
        const n = Math.round(len / 16);
        const point = (i: number, s: number) => `${ax + ((bx - ax) * i) / n + nx * s} ${ay + ((by - ay) * i) / n + ny * s}`;
        return <path d={Array.from({ length: n }, (_, i) => `M${point(i + 0.08, i % 2 ? 5 : -5)}L${point(i + 0.92, i % 2 ? -5 : 5)}`).join("")} fill="none" stroke={c(p.colour)} strokeWidth={w} />;
      }
      return <>{(p.count === 2 ? [-w * 0.95, w * 0.95] : [0]).map((o) => <path key={o} d={`M${ax + nx * o} ${ay + ny * o}L${bx + nx * o} ${by + ny * o}`} stroke={c(p.colour)} strokeWidth={w} strokeDasharray={dash ? `${dash.mark * ALONG} ${dash.gap * ALONG}` : undefined} />)}</>;
    }
    case "zebra": {
      const n = Math.floor(p.w / 22);
      return <>{Array.from({ length: n }, (_, i) => <rect key={i} x={p.x + (p.w - n * 22 + 11) / 2 + i * 22} y={p.y} width="11" height={p.h} fill={c(p.colour)} />)}</>;
    }
    case "box": {
      const n = Math.ceil((p.w + p.h) / 34);
      return (
        <svg x={p.x} y={p.y} width={p.w} height={p.h}>
          <path fill="none" stroke={c(p.colour)} strokeWidth="5" d={p.fill === "cross" ? `M0 0L${p.w} ${p.h}M${p.w} 0L0 ${p.h}` : Array.from({ length: n }, (_, i) => `M${i * 34 - p.h} ${p.h}l${p.h} ${-p.h}M${i * 34 - p.h} 0l${p.h} ${p.h}`).join("")} />
          <rect width={p.w} height={p.h} fill="none" stroke={c(p.colour)} strokeWidth="11" />
        </svg>
      );
    }
    case "area": return <rect x={p.x} y={p.y} width={p.w} height={p.h} fill={c(p.colour)} />;
    case "words":
      return (
        <g transform={`translate(${p.x} ${p.y}) rotate(${p.rotate ?? 0}) scale(1 1.5)`}>
          <text lang={p.lang} textAnchor="middle" fontFamily={t.fonts.road} fontWeight="700" fontSize={p.size} fill={c(p.colour)}>{p.lines.map((l, i) => <tspan key={l} x="0" y={(i - (p.lines.length - 1) / 2) * p.size + p.size * 0.35}>{l}</tspan>)}</text>
        </g>
      );
    case "bicycle": return <BikeSymbol x={p.x} y={p.y} k={p.k} stroke={c("markWhite")} />;
    case "motorcycle": return <g transform={`translate(${p.x} ${p.y}) scale(${p.k}) translate(-30 -28)`}><Motorbike colour={c(p.colour)} /></g>;
    case "beacon": return <circle cx={p.x} cy={p.y} r="8" fill={c("markYellow")} stroke={INK} strokeWidth="1.6" />;
    case "signal": return <SignalHead lamp={{ lamp: p.lamp }} x={p.x} y={p.y} k={0.8} />;
    case "vehicle": return <Vehicle {...p} k={p.k ?? 1.6} />;
  }
}

/** The whole street as one picture. The buttons over it are drawn by the page. */
export function Street({ scene, items, alt }: { scene: StreetScene; items: ContentItem[]; alt: string }) {
  return (
    <svg className="visual" viewBox={`0 0 ${STREET} ${STREET}`} role="img" aria-label={alt}>
      <Ground />
      {scene.parts.map((p, i) => <Part key={i} p={p} items={items} />)}
    </svg>
  );
}
