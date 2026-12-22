import type { RegionTokens } from "../../content/schema";

/**
 * Continental Europe drawing tokens.
 * Line widths: Convention on Road Signs and Signals, Annex 2, paragraphs 2 (lines at least 0.10 m), 30 (stop line, 0.30 m
 * recommended) and 33 (give way line, 0.20 to 0.60 m). Dashes: paragraph 5 (strokes of 2 to 10 m; before a solid line the
 * strokes are two to three times as long as the gaps). The exact values inside those ranges are ours, for a clear picture.
 * Sign border shares are ours too: the Convention gives no figure.
 * Colours: matched by eye to the pictures reprinted in the Finnish Government Bill HE 20/2026.
 */
export const europeTokens: RegionTokens = {
  side: "right", centre: "markWhite", arrow: "slim", zigzag: "wide",
  colours: {
    signRed: "#df1f26", signBlue: "#0560ab", signGreen: "#0b7a46", signYellow: "#ffdc00", signWhite: "#ffffff", signBlack: "#1c1a19",
    asphalt: "#55585c", markWhite: "#fbfbf8", markYellow: "#f7c200", markBlue: "#5aa9ea",
    kerb: "#c9c9c4", verge: "#dcdfd8", footpath: "#e6e3dd",
  },
  borderRatio: { circle: 0.115, triangle: 0.066, octagon: 0.034, rectangle: 0.03 },
  triangleArt: 0.86,
  widths: { line: 120, edge: 200, stop: 300 },
  dashes: {
    centre: { mark: 4000, gap: 8000 },
    warning: { mark: 6000, gap: 3000 },
    giveWay: { mark: 600, gap: 400 },
  },
  fonts: { sign: "Google Sans, Arial, sans-serif", road: "Google Sans, Arial, sans-serif" },
};
