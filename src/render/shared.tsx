import { createContext, useContext } from "react";
import type { ColourToken, RegionTokens } from "../content/schema";

export const TokensContext = createContext<RegionTokens | null>(null);

export function useTokens() {
  const t = useContext(TokensContext);
  if (!t) throw new Error("TokensContext is missing");
  const c = (name: ColourToken) => t.colours[name] ?? "#888888";
  /** Mirrors an x in a 240-wide drawing written for left traffic. Only positions use it; art and words are never flipped. */
  const right = t.side === "right";
  const mx = (x: number, w = 0) => (right ? 240 - x - w : x);
  return { t, c, right, mx, centre: c(t.centre ?? "markWhite") };
}

/** Unbroken paint between opposite directions. US manual, 3B.01: never one solid yellow line, so yellow is drawn double. */
export function CentreLine({ d, w }: { d: string; w: number }) {
  const { t, c, centre } = useTokens();
  if (t.centre !== "markYellow") return <path d={d} stroke={centre} strokeWidth={w} />;
  return <><path d={d} stroke={centre} strokeWidth={w * 2.4} /><path d={d} stroke={c("asphalt")} strokeWidth={w * 0.8} /></>;
}

/** Diagram colours that belong to the app, not to any road standard. */
export const INK = "#202124";
export const OVERLAY = "#e9d2fd";
export const FOCUS_BODY = "#7627bb";
export const OTHER_BODY = "#dadce0";

export const polygon = (pts: [number, number][]) => pts.map((p) => p.map((n) => +n.toFixed(2)).join(",")).join(" ");

/** Tick or cross badge. Shape carries the meaning; no red or green. */
export function Badge({ x, y, ok }: { x: number; y: number; ok: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="9.5" fill={ok ? "#ffffff" : INK} stroke={ok ? INK : "#ffffff"} strokeWidth="1.8" />
      <path d={ok ? "M-4.4 .4 -1.2 3.8 4.8 -3.6" : "M-3.8 -3.8 3.8 3.8M3.8 -3.8 -3.8 3.8"} fill="none"
        stroke={ok ? INK : "#ffffff"} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export interface Pt { x: number; y: number }

/** Route arrow. 2 points: straight; 3: one bend; 4: cubic curve. */
export function Route({ points, allowed }: { points: Pt[]; allowed: boolean }) {
  const [a, b, c, d] = points as [Pt, Pt, Pt?, Pt?];
  const end = d ?? c ?? b;
  const prev = d ? c! : c ? b : a;
  const path = d ? `M${a.x} ${a.y}C${b.x} ${b.y} ${c!.x} ${c!.y} ${d.x} ${d.y}`
    : c ? `M${a.x} ${a.y}Q${b.x} ${b.y} ${c.x} ${c.y}` : `M${a.x} ${a.y}L${b.x} ${b.y}`;
  const ang = (Math.atan2(end.y - prev.y, end.x - prev.x) * 180) / Math.PI;
  const mid = d ? { x: (a.x + 3 * b.x + 3 * c!.x + d.x) / 8, y: (a.y + 3 * b.y + 3 * c!.y + d.y) / 8 }
    : c ? { x: (a.x + 2 * b.x + c.x) / 4, y: (a.y + 2 * b.y + c.y) / 4 } : { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  return (
    <g>
      <path d={path} fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d={path} fill="none" stroke={OVERLAY} strokeWidth="4" strokeLinecap="round" strokeDasharray={allowed ? undefined : "2 7"} />
      <path d="M-3 -8 10 0 -3 8Z" transform={`translate(${end.x} ${end.y}) rotate(${ang})`} fill={OVERLAY} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <Badge x={mid.x} y={mid.y} ok={allowed} />
    </g>
  );
}
