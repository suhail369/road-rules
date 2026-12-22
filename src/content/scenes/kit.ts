import { tx, type T } from "../author";
import type { Hotspot, RegionId, StreetPart, StreetScene } from "../schema";

/** Positions below are written for left traffic, by their centre. For right traffic only the x of each centre changes. */
export const kit = (side: "left" | "right") => {
  const X = (x: number) => (side === "left" ? x : 640 - x);
  const row = (y: number, x1: number, x2: number, more: Partial<Extract<StreetPart, { type: "line" }>>): StreetPart => ({ type: "line", a: [X(x1), y], b: [X(x2), y], colour: "markWhite", ...more });
  const col = (x: number, y1: number, y2: number, more: Partial<Extract<StreetPart, { type: "line" }>>): StreetPart => ({ type: "line", a: [X(x), y1], b: [X(x), y2], colour: "markWhite", ...more });
  return {
    X, row, col,
    /** Thick line across each lane that enters the junction. */
    stopLines: (southY = 400): StreetPart[] => [row(southY, 224, 316, { w: 9 }), row(222, 324, 416, { w: 9 }), col(436, 313, 375, { w: 9 }), col(204, 245, 307, { w: 9 })],
    sign: (item: string, x: number, y: number, size = 88, face?: number): StreetPart => ({ type: "sign", item, x: X(x), y, size, ...(face !== undefined && { face }) }),
    zebra: (colour: "markWhite" | "markYellow" = "markWhite"): StreetPart => ({ type: "zebra", x: 224, y: 92, w: 192, h: 56, colour }),
    walker: (x = 300): StreetPart => ({ type: "vehicle", kind: "pedestrian", x: X(x), y: 120, rotate: side === "left" ? 90 : -90, k: 2 }),
    /** heading: up, down, or across the page towards the middle of the junction from the near side. */
    car: (x: number, y: number, rotate = 0, more: Partial<Extract<StreetPart, { type: "vehicle" }>> = {}): StreetPart => ({ type: "vehicle", kind: "car", x: X(x), y, rotate: side === "left" ? rotate : -rotate, ...more }),
    at: (x: number, y: number, w: number, h: number) => ({ x: X(x) - w / 2, y: y - h / 2, w, h }),
  };
};

export interface Spot { id: string; label: T; item: string; at: Pick<Hotspot, "x" | "y" | "w" | "h">; ask: T; options: T[]; answer: number; right: T; hint: T }
export const YES_NO: T[] = [["Yes", "हाँ"], ["No", "नहीं"]];

export const scene = (region: RegionId, alt: T, parts: StreetPart[], spots: Spot[]): StreetScene => ({
  region, alt: tx(alt), parts: parts.map((p) => (p.type === "sign" ? { ...p, item: `${region}-${p.item}` } : p)),
  spots: spots.map((s) => ({ id: s.id, label: tx(s.label), item: `${region}-${s.item}`, ...s.at, question: tx(s.ask), options: s.options.map(tx), answer: s.answer, right: tx(s.right), hint: tx(s.hint) })),
});
