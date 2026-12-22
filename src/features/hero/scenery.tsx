import type { ReactNode } from "react";
import type { RegionId } from "../../content/schema";

/** Height of the horizon in the 1440 x 720 hero picture. */
export const HORIZON = 440;

type Tree = "round" | "palm" | "pine" | "gum" | "cactus" | "rain";
interface Place { sky: string; land: string; verge: string; trees: Tree[]; far: ReactNode }

const block = (d: string, fill: string) => <path d={d} fill={fill} />;
/** A pavilion with a dome, standing on the horizon. */
const dome = (x: number, w: number, y = HORIZON) => `M${x} ${y + 4}V${y - w * 0.5}h${w * 0.08}a${w * 0.42} ${w * 0.46} 0 0 1 ${w * 0.84} 0h${w * 0.08}V${y + 4}ZM${x + w * 0.48} ${y - w * 0.92}h${w * 0.04}v${-w * 0.2}h${-w * 0.04}Z`;
const tower = (x: number, w: number, h: number) => `M${x} ${HORIZON + 4}V${HORIZON - h}h${w}V${HORIZON + 4}Z`;
/** A steep limestone hill with a rounded top. */
const karst = (x: number, w: number, h: number) => `M${x} ${HORIZON + 4}C${x + w * 0.1} ${HORIZON - h * 0.7} ${x + w * 0.22} ${HORIZON - h} ${x + w * 0.5} ${HORIZON - h}S${x + w * 0.9} ${HORIZON - h * 0.6} ${x + w} ${HORIZON + 4}Z`;
const mesa = (x: number, w: number, h: number) => `M${x} ${HORIZON + 4}L${x + w * 0.16} ${HORIZON - h * 0.45}L${x + w * 0.22} ${HORIZON - h}H${x + w * 0.76}L${x + w * 0.84} ${HORIZON - h * 0.45}L${x + w} ${HORIZON + 4}Z`;
const peak = (x: number, w: number, h: number) => `M${x} ${HORIZON + 4}L${x + w * 0.46} ${HORIZON - h}L${x + w} ${HORIZON + 4}Z`;
const cap = (x: number, w: number, h: number) => { const tx = x + w * 0.46, ty = HORIZON - h, k = 0.3; return `M${tx} ${ty}L${tx + w * 0.54 * k} ${ty + h * k}l${-w * 0.07} ${-h * 0.05}l${-w * 0.07} ${h * 0.1}l${-w * 0.08} ${-h * 0.08}L${tx - w * 0.46 * k} ${ty + h * k}Z`; };

/** Landscapes are invented, in the character of each region. They show no real place. */
export const places: Record<RegionId, Place> = {
  india: {
    sky: "#ffdf9b", land: "#c9bd6c", verge: "#dccb8b", trees: ["round", "palm", "round"],
    far: <><circle cx="1216" cy="262" r="104" fill="#fff1cf" />
      {block("M0 444V382C170 336 300 352 440 380S740 330 900 356 1210 316 1440 352V444Z", "#f0be72")}
      {block(tower(700, 420, 34) + tower(690, 34, 52) + tower(822, 30, 48) + tower(960, 30, 48) + tower(1096, 34, 52) + dome(742, 38, 406) + dome(872, 56, 406) + dome(1012, 38, 406) + tower(560, 44, 40) + tower(596, 60, 30) + tower(1180, 52, 38) + tower(1226, 70, 28) + tower(1330, 46, 42) + tower(1370, 60, 30) + "M0 444V420C120 408 260 424 420 414S700 426 860 420 1240 410 1440 422V444Z", "#d29650")}</>,
  },
  us: {
    sky: "#bfe6ec", land: "#e2b981", verge: "#eccfa2", trees: ["cactus", "cactus", "round"],
    far: <><circle cx="1250" cy="176" r="58" fill="#f5fbf6" />
      {block(mesa(560, 330, 118) + mesa(1130, 360, 150) + mesa(-60, 420, 84), "#eba47c")}
      {block(mesa(760, 170, 176) + mesa(1010, 120, 126) + mesa(300, 240, 70) + "M0 444V424C240 410 480 426 720 418S1200 410 1440 420V444Z", "#cf7750")}</>,
  },
  australia: {
    sky: "#ffd5bd", land: "#d9834f", verge: "#e6a071", trees: ["gum", "gum", "round"],
    far: <><circle cx="1160" cy="250" r="86" fill="#fff0e2" />
      {block("M640 444C664 372 690 352 760 344C900 330 1040 326 1150 344C1220 356 1240 400 1262 444Z", "#e38b62")}
      {block("M0 444V410C200 396 360 414 560 404S900 416 1080 408 1300 398 1440 408V444Z", "#bf6440")}</>,
  },
  singapore: {
    sky: "#c3ecdf", land: "#8cc488", verge: "#b3d9a4", trees: ["rain", "palm", "rain"],
    far: <>{block([[600, 46, 96], [664, 60, 158], [742, 40, 120], [800, 70, 222], [888, 48, 176], [954, 62, 262], [1034, 44, 198], [1096, 72, 236], [1186, 50, 150], [1254, 64, 206], [1336, 48, 130], [1398, 50, 176], [420, 52, 70], [500, 44, 88]].map(([x, w, h]) => tower(x!, w!, h!)).join(""), "#9fdbcd")}
      {block([[628, 40, 72], [716, 58, 104], [846, 46, 128], [920, 40, 92], [1002, 54, 146], [1080, 34, 100], [1146, 58, 124], [1226, 40, 96], [1300, 60, 112], [1378, 44, 84]].map(([x, w, h]) => tower(x!, w!, h!)).join("") + "M0 444V418C160 404 330 424 520 412S860 424 1040 414 1300 408 1440 418V444Z", "#5fb3a1")}</>,
  },
  malaysia: {
    sky: "#e0efc0", land: "#7fbb63", verge: "#abd283", trees: ["palm", "palm", "rain"],
    far: <><circle cx="1010" cy="196" r="62" fill="#fbfde9" />
      {block(karst(560, 220, 150) + karst(730, 210, 226) + karst(1090, 240, 250) + karst(1290, 220, 176) + karst(300, 260, 96), "#a5d3a0")}
      {block(karst(660, 160, 112) + karst(900, 170, 138) + karst(1210, 170, 128) + karst(1030, 130, 84) + "M0 444V416C200 402 400 424 640 412S1100 422 1440 412V444Z", "#58a37c")}</>,
  },
  europe: {
    sky: "#cfdefa", land: "#a5cc80", verge: "#c3dc9d", trees: ["pine", "pine", "round"],
    far: <>{block(peak(540, 380, 196) + peak(760, 420, 288) + peak(1050, 460, 240) + peak(220, 420, 120), "#9fb5e2")}
      {block(cap(540, 380, 196) + cap(760, 420, 288) + cap(1050, 460, 240), "#ffffff")}
      {block("M0 444V404C180 372 340 384 520 400S820 360 1000 384 1290 366 1440 392V444Z", "#7fb08c")}
      {block("M1236 444V398h26l0 -26l9 -34l9 34v26h14V444ZM1296 444V416l16 -14 16 14V444ZM1206 444V420l13 -12 13 12V444ZM1332 444V422l12 -11 12 11V444Z", "#fdf6e6")}</>,
  },
};

const LEAF = "#2f7d5b", LEAF_2 = "#46966c", TRUNK = "#6b4a36";
/** Roadside plants, base at 0,0. */
export function Plant({ kind }: { kind: Tree }) {
  switch (kind) {
    case "palm": return <g><path d="M-9 0C-4 -110 6 -190 26 -262L36 -258C22 -180 14 -100 11 0Z" fill={TRUNK} /><path d="M30 -262C-10 -322 -72 -316 -104 -262C-66 -286 -24 -286 30 -262ZM30 -262C74 -326 134 -316 160 -256C122 -284 84 -286 30 -262ZM30 -262C-14 -272 -64 -250 -78 -192C-48 -232 -12 -250 30 -262ZM30 -262C76 -270 122 -246 132 -188C104 -230 70 -250 30 -262Z" fill={LEAF} /><path d="M30 -262C14 -318 34 -352 66 -366C54 -330 50 -300 30 -262ZM30 -262C24 -226 34 -200 52 -178C56 -212 50 -238 30 -262Z" fill={LEAF_2} /></g>;
    case "pine": return <g><rect x="-9" y="-46" width="18" height="46" fill={TRUNK} /><path d="M0 -330L62 -200H34L82 -112H46L96 -34H-96L-46 -112H-82L-34 -200H-62Z" fill="#2c6b57" /><path d="M0 -330L62 -200H34L82 -112H46L96 -34H0Z" fill="#22584a" /></g>;
    case "gum": return <g><path d="M-9 0C-6 -80 -22 -120 -58 -178L-48 -184C-26 -152 -8 -132 0 -112C6 -150 26 -176 56 -204L64 -196C30 -160 14 -110 12 0Z" fill="#f3e6d8" /><path d="M-128 -196C-128 -242 -86 -262 -54 -246C-34 -290 30 -296 50 -258C92 -274 132 -244 122 -204C96 -176 52 -186 34 -204C8 -184 -30 -184 -48 -202C-72 -178 -108 -174 -128 -196Z" fill="#5f8a63" /></g>;
    case "cactus": return <g fill="none" strokeLinecap="round" strokeLinejoin="round" stroke="#3e8161"><path d="M0 -12V-236" strokeWidth="42" /><path d="M0 -96H-62V-164M0 -132H58V-206" strokeWidth="27" /></g>;
    case "rain": return <g><path d="M-10 0C-6 -90 -40 -130 -92 -176L-82 -184C-44 -156 -14 -138 0 -112C16 -142 50 -160 88 -186L96 -178C42 -130 10 -90 12 0Z" fill={TRUNK} /><path d="M-176 -178C-176 -236 -92 -278 0 -278S176 -236 176 -178C140 -166 118 -184 84 -176S26 -168 0 -178S-50 -166 -84 -176S-140 -166 -176 -178Z" fill={LEAF} /><path d="M-120 -218C-90 -256 -40 -266 6 -264C40 -262 76 -252 96 -236C40 -246 -60 -248 -120 -218Z" fill={LEAF_2} /></g>;
    default: return <g><rect x="-10" y="-120" width="20" height="120" fill={TRUNK} /><path d="M-98 -150C-112 -200 -78 -236 -46 -238C-30 -284 38 -286 54 -240C92 -236 114 -194 98 -152C74 -112 -70 -108 -98 -150Z" fill={LEAF} /><path d="M-60 -196C-46 -230 -16 -252 20 -250C38 -248 48 -238 54 -226C16 -238 -28 -226 -60 -196Z" fill={LEAF_2} /></g>;
  }
}

/** Your car from behind. The driver sits on the side usual where traffic keeps to that side. */
export function MyCar({ keeps }: { keeps: "left" | "right" }) {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="122" ry="13" fill="#000" opacity=".28" />
      <path d="M-92 -34h40v36h-32q-8 0 -8 -8ZM52 -34h40v28q0 8 -8 8h-32Z" fill="#101216" />
      <path d="M-74 -104C-66 -146 -58 -158 -42 -160H42C58 -158 66 -146 74 -104Z" fill="#5a1a92" />
      <path d="M-60 -104C-55 -134 -48 -147 -38 -148H38C48 -147 55 -134 60 -104Z" fill="#dbe7ee" />
      <path d={`M${keeps === "left" ? 14 : -46} -104v-12q2 -12 16 -12t16 12v12Z`} fill="#17191e" /><circle cx={keeps === "left" ? 30 : -30} cy="-133" r="10.5" fill="#17191e" />
      <path d="M-86 -106H86Q102 -102 104 -84L108 -44Q108 -20 92 -20H-92Q-108 -20 -108 -44L-104 -84Q-102 -102 -86 -106Z" fill="#7627bb" />
      <path d="M-104 -84Q-102 -102 -86 -106H86Q102 -102 104 -84Z" fill="#9145d6" />
      <rect x="-100" y="-80" width="40" height="17" rx="6" fill="#ff5a4d" /><rect x="60" y="-80" width="40" height="17" rx="6" fill="#ff5a4d" />
      <rect x="-32" y="-74" width="64" height="21" rx="4" fill="#fff" /><path d="M-22 -63.5h44" stroke="#17191e" strokeWidth="6" strokeDasharray="9 4" />
      <path d="M-98 -36H98" stroke="#5a1a92" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

/** Someone else, coming the other way. */
export const OtherCar = () => (
  <g>
    <ellipse cx="0" cy="2" rx="118" ry="12" fill="#000" opacity=".28" />
    <path d="M-90 -32h38v34h-30q-8 0 -8 -8ZM52 -32h38v26q0 8 -8 8h-30Z" fill="#101216" />
    <path d="M-72 -98C-64 -138 -56 -150 -40 -152H40C56 -150 64 -138 72 -98Z" fill="#c3c9ce" /><path d="M-60 -98C-54 -128 -47 -140 -37 -141H37C47 -140 54 -128 60 -98Z" fill="#3b424b" />
    <path d="M-84 -100H84Q102 -94 104 -74V-40Q104 -20 90 -20H-90Q-104 -20 -104 -40V-74Q-102 -94 -84 -100Z" fill="#f4f6f7" />
    <circle cx="-78" cy="-66" r="13" fill="#ffe9a3" stroke="#17191e" strokeWidth="3" /><circle cx="78" cy="-66" r="13" fill="#ffe9a3" stroke="#17191e" strokeWidth="3" /><rect x="-46" y="-66" width="92" height="20" rx="6" fill="#3b424b" />
  </g>
);
