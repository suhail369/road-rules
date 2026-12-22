import type { RegionTokens } from "../../content/schema";

/**
 * Singapore drawing tokens.
 * Line widths: Road Traffic (Traffic Signs) Rules r.7 and LTA SDRE Chapter 8.
 * Border ratios, colours and dash proportions: measured from the pictures in the Traffic Police
 * Basic Theory handbook (2 January 2026). The dash figures keep the picture's mark-to-gap ratio; they
 * are not dimensions from the LTA drawings, which we could not match to line types with certainty.
 */
export const singaporeTokens: RegionTokens = {
  arrow: "slim_wide",
  colours: {
    signRed: "#e31b23", signBlue: "#0092d6", signDeepBlue: "#1414d2", signGreen: "#00854a", signBrown: "#4a2413",
    signYellow: "#ffe11a", signOrange: "#f7931e", signWhite: "#ffffff", signBlack: "#161616",
    asphalt: "#55585c", markWhite: "#fbfbf8", markYellow: "#f7d300", markBlue: "#2f7fd0", markRed: "#e4483d",
    kerb: "#c9c9c4", verge: "#dcdfd8", footpath: "#e6e3dd",
  },
  borderRatio: { circle: 0.09, triangle: 0.066, octagon: 0.034, rectangle: 0.03 },
  widths: { line: 150, thin: 100, wide: 200, edge: 200, busLane: 300 },
  dashes: {
    centre: { mark: 3600, gap: 3200 },
    giveWay: { mark: 300, gap: 200 },
  },
  fonts: { sign: "Google Sans, Arial, sans-serif", road: "Google Sans, Arial, sans-serif" },
};
