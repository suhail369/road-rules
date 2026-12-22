import type { RoadSegmentSpec } from "../content/schema";
import { Route, useTokens } from "./shared";
import { Vehicle } from "./Vehicle";

const W = 240, H = 180, X0 = 40, X1 = 200;
/** Across the road: 7 m drawn as 160 units. Along the road is compressed so whole dash cycles fit; mark-to-gap ratios stay true. */
const ACROSS = 160 / 7000, ALONG = 0.0075;

const zigzag = (x: number, from: number, to: number, style: "joined" | "strokes" | "wide") => {
  if (style === "strokes") {
    // IRC:35-2015 HM21 to HM24: strokes of 2000 mm, 300 mm to the side, 150 mm between them.
    const n = Math.floor((to - from + 1.6) / 14);
    return Array.from({ length: n }, (_, i) => `M${x + (i % 2 ? 3.5 : -3.5)} ${from + i * 14}L${x + (i % 2 ? -3.5 : 3.5)} ${from + i * 14 + 12.4}`).join("");
  }
  const swing = style === "wide" ? 8.5 : 3.5;
  let d = style === "wide" ? `M${x + swing} ${from}H${x - swing}` : `M${x - swing} ${from}`;
  for (let y = from + 13, s = 1; y <= to + 0.1; y += 13, s = -s) d += `L${x + swing * s} ${y}`;
  return d;
};

export function RoadSegment({ spec }: { spec: RoadSegmentSpec }) {
  const { t, c } = useTokens();
  const px = (at: number) => X0 + at * (X1 - X0);
  const edge = (side: "left" | "right") => {
    const kind = (side === "left" ? spec.leftEdge : spec.rightEdge) ?? "verge";
    const x = side === "left" ? 0 : X1;
    const kx = side === "left" ? X0 - 7 : X1;
    const paint = side === "left" ? (spec.kerbPaint ?? "plain") : kind === "median" ? (spec.kerbPaint ?? "plain") : "plain";
    return (
      <g key={side}>
        <rect x={x} width={X0} height={H} fill={c(kind === "footpath" ? "footpath" : "verge")} />
        {kind === "footpath" && <path d={Array.from({ length: 6 }, (_, i) => `M${x} ${15 + i * 30}h${X0}`).join("")} stroke="#000" strokeOpacity=".08" />}
        {kind !== "verge" && <rect x={kx} width="7" height={H} fill={paint === "yellow" || paint === "black_yellow" ? c("markYellow") : paint === "black_white" ? c("signWhite") : c("kerb")} />}
        {kind !== "verge" && (paint === "black_white" || paint === "black_yellow") && Array.from({ length: 8 }, (_, i) => <rect key={i} x={kx} y={i * 24} width="7" height="12" fill={c("signBlack")} />)}
        {kind !== "verge" && <path d={`M${kx} 0v${H}M${kx + 7} 0v${H}`} stroke="#000" strokeOpacity=".25" strokeWidth=".8" />}
      </g>
    );
  };
  return (
    <g>
      <rect width={W} height={H} fill={c("verge")} />
      <rect x={X0} width={X1 - X0} height={H} fill={c("asphalt")} />
      {edge("left")}{edge("right")}
      {spec.lines.map((l, i) => {
        const w = Math.max((t.widths[l.width ?? "line"] ?? 150) * ACROSS, 2.6);
        const n = l.count ?? 1;
        const dash = l.dash ? t.dashes[l.dash] : undefined;
        return Array.from({ length: n }, (_, k) => {
          const x = px(l.at) + (n === 2 ? (k ? 1 : -1) * w * 0.95 : 0);
          if (l.pattern === "zigzag") {
            const half = l.word ? l.word.length * 3.1 + 3 : 0;
            const parts = l.word ? [[l.ends ? 7 : 6, 90 - half], [90 + half, l.ends ? 173 : 174]] : [[6, 175]];
            return (
              <g key={`${i}-${k}`} stroke={c(l.colour)} fill="none" strokeWidth={w} strokeLinejoin="miter">
                {parts.map(([a, b]) => <path key={a} d={zigzag(x, a!, b!, t.zigzag ?? "joined")} />)}
                {l.ends && <path d={`M${x - 7} 2.4h14M${x - 7} 177.6h14`} />}
                {l.word && <text lang="en" transform={`translate(${x + 3.4} 90) rotate(-90)`} textAnchor="middle" fontFamily={t.fonts.road} fontWeight="700" fontSize="9.6" textLength={l.word.length * 6.2} lengthAdjust="spacingAndGlyphs" stroke="none" fill={c(l.colour)}>{l.word}</text>}
              </g>
            );
          }
          return <path key={`${i}-${k}`} d={l.ends ? `M${x} 14V166M${x - 6} 14h12M${x - 6} 166h12` : `M${x} ${dash ? -6 : 0}V${H}`} stroke={c(l.colour)} strokeWidth={w}
            strokeDasharray={dash ? `${dash.mark * ALONG} ${dash.gap * ALONG}` : undefined} />;
        });
      })}
      {(spec.flow ?? []).map((f, i) => (
        <path key={i} d="M-1.5 9V-3H-6L0 -11 6 -3H1.5V9Z" fill="#ffffff" fillOpacity=".55" transform={`translate(${px(f.at)} 158) rotate(${f.heading === "up" ? 0 : 180})`} />
      ))}
      {(spec.vehicles ?? []).map((v, i) => <Vehicle key={i} kind={v.kind} x={px(v.at)} y={v.y * H} rotate={v.heading === "up" ? 0 : 180} focus={v.heading === "up"} />)}
      {(spec.moves ?? []).map((m, i) => {
        const a = { x: px(m.from.at), y: m.from.y * H }, b = { x: px(m.to.at), y: m.to.y * H };
        const my = (a.y + b.y) / 2;
        return <Route key={i} allowed={m.allowed} points={[a, { x: a.x, y: my }, { x: b.x, y: my }, b]} />;
      })}
    </g>
  );
}
