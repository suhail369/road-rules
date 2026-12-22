import type { RegionTokens } from "../../content/schema";

/**
 * Malaysia drawing tokens.
 * Sign borders: ATJ 2A/85 (Pindaan 2019): prohibition circles 600 mm wide with a 60 mm ring.
 * Line widths and dashes: ATJ 2D/85 (Pindaan 2019), Tables 3.3 and 3.4 (R3 to R5 rural roads) and 3.3.2.
 * Colours: matched by eye to the manual's own pictures, slightly softened for screens. The road red has
 * no published value; the manual only names it.
 */
export const malaysiaTokens: RegionTokens = {
  arrow: "barbed",
  colours: {
    signRed: "#e2231a", signBlue: "#1531c8", signGreen: "#00713d", signYellow: "#ffe600", signWhite: "#ffffff", signBlack: "#161616",
    asphalt: "#55585c", markWhite: "#fbfbf8", markYellow: "#f7d300", markRed: "#b93a31",
    kerb: "#c9c9c4", verge: "#dcdfd8", footpath: "#e6e3dd",
  },
  borderRatio: { circle: 0.1, triangle: 0.1, octagon: 0.034, rectangle: 0.03 },
  widths: { line: 100, edge: 150, give: 200, stop: 300 },
  dashes: {
    centre: { mark: 4500, gap: 7500 },
    continuity: { mark: 1000, gap: 1000 },
    giveWay: { mark: 300, gap: 300 },
  },
  fonts: { sign: "Google Sans, Arial, sans-serif", road: "Google Sans, Arial, sans-serif" },
};
