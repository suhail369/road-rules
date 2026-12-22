import type { RegionTokens } from "../../content/schema";

/**
 * United States drawing tokens.
 * Colours and proportions are matched to the figures in the MUTCD, 11th Edition (December 2023), slightly softened
 * for screens. Line widths: a normal line is 4 to 6 inches (Section 3A.04); 6 inches is used here. Broken lines are
 * 10 ft of line and 30 ft of gap, dotted lane lines 3 ft and 9 ft (Section 3A.04).
 */
export const unitedStatesTokens: RegionTokens = {
  side: "right", centre: "markYellow", arrow: "swept",
  colours: {
    signRed: "#c1301c", signBlue: "#0a5c9e", signGreen: "#00704f", signYellow: "#ffc72c", signLime: "#c1d82f", signOrange: "#f7911e", signWhite: "#ffffff", signBlack: "#161616",
    asphalt: "#55585c", markWhite: "#fbfbf8", markYellow: "#fdc52f", markGreen: "#2f8f55", markRed: "#b8402a", markBlue: "#1f63a8",
    kerb: "#c9c9c4", verge: "#dcdfd8", footpath: "#e6e3dd",
  },
  borderRatio: { circle: 0.1, triangle: 0.135, octagon: 0.034, rectangle: 0.03 },
  widths: { line: 152, edge: 152, wide: 304 },
  dashes: {
    centre: { mark: 3048, gap: 9144 },
    giveWay: { mark: 600, gap: 600 },
  },
  fonts: { sign: "Google Sans, Arial, sans-serif", road: "Google Sans, Arial, sans-serif" },
};
