import type { RegionTokens } from "../../content/schema";

/**
 * Australia drawing tokens.
 * AS 1742, the national standard with the exact dimensions, has to be bought and was not read. Border ratios,
 * colours and dash proportions are matched to the pictures in the Australian Road Rules (9 June 2023) and the
 * NSW Road User Handbook (02/2026), slightly softened for screens. Line widths are for drawing only.
 */
export const australiaTokens: RegionTokens = {
  arrow: "barbed_foot",
  colours: {
    signRed: "#e8212b", signBlue: "#1f3fd0", signGreen: "#00713d", signYellow: "#ffc90c", signLime: "#d6e021", signOrange: "#f26a21", signWhite: "#ffffff", signBlack: "#161616",
    asphalt: "#55585c", markWhite: "#fbfbf8", markYellow: "#f7d300", markGreen: "#2f8f55",
    kerb: "#c9c9c4", verge: "#dcdfd8", footpath: "#e6e3dd",
  },
  borderRatio: { circle: 0.1, triangle: 0.075, octagon: 0.034, rectangle: 0.03 },
  widths: { line: 100, edge: 150 },
  dashes: {
    centre: { mark: 3000, gap: 9000 },
    clearway: { mark: 2400, gap: 2400 },
    giveWay: { mark: 600, gap: 600 },
  },
  fonts: { sign: "Google Sans, Arial, sans-serif", road: "Google Sans, Arial, sans-serif" },
};
