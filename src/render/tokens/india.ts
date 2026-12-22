import type { RegionTokens } from "../../content/schema";

/**
 * India drawing tokens.
 * Line widths and dash patterns: IRC:35-2015 Annexure A (LM02, LM09, LM28, LM18, TM05-TM07).
 * Border ratios: measured from IRC:67-2012 (circle 60/750 mm, triangle 70/900 mm, octagon 30/900 mm).
 * Colours are screen approximations; the standards define them by reflective-sheeting colour, not hex.
 */
export const indiaTokens: RegionTokens = {
  arrow: "slim", zigzag: "strokes",
  colours: {
    signRed: "#c8102e", signBlue: "#1d3f94", signGreen: "#00684a", signWhite: "#ffffff", signBlack: "#161616",
    asphalt: "#55585c", markWhite: "#fbfbf8", markYellow: "#f7c600", markBlue: "#2f6fb5", markGreen: "#2f8f5b",
    kerb: "#c9c9c4", verge: "#dcdfd8", footpath: "#e6e3dd",
  },
  borderRatio: { circle: 0.09, triangle: 0.078, octagon: 0.034, rectangle: 0.03 },
  widths: { line: 150, thin: 100, wide: 200, stop: 200 },
  dashes: {
    lane: { mark: 3000, gap: 6000 },
    warning: { mark: 6000, gap: 3000 },
    combination: { mark: 1000, gap: 1000 },
    giveWay: { mark: 600, gap: 300 },
  },
  fonts: { sign: "Google Sans, Arial, sans-serif", road: "Google Sans, Arial, sans-serif" },
};
