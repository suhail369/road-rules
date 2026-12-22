import type { ReactNode } from "react";
import { Line, Word, type AuProps } from "./australia";

/**
 * United States sign art, drawn after the figures in the MUTCD, 11th Edition (December 2023).
 * Names in `unitedStatesBoards` use the whole 100 x 100 sign box; the others use the 60 x 60 symbol box.
 */
type P = AuProps;

const eight = (r: number, x: number, y: number) =>
  Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 8 + (i * Math.PI) / 4; return `${(x + r * Math.cos(a)).toFixed(2)},${(y + r * Math.sin(a)).toFixed(2)}`; }).join(" ");
const StopFace = ({ x, y, r, p }: { x: number; y: number; r: number; p: P }) => (
  <g><polygon points={eight(r, x, y)} fill={p.white} stroke={p.c("kerb")} strokeWidth=".8" /><polygon points={eight(r * 0.94, x, y)} fill={p.red} /><Word x={x} y={y + r * 0.27} size={r * 0.74} w={r * 1.5} fill={p.white}>STOP</Word></g>
);
/** Small plate hung under a sign. */
const Plate = ({ x, y, w, h, fill, line, edge, children }: { x: number; y: number; w: number; h: number; fill: string; line: string; edge: string; children: ReactNode }) => (
  <g><rect x={x} y={y} width={w} height={h} rx="3.4" fill={edge} /><rect x={x + 0.8} y={y + 0.8} width={w - 1.6} height={h - 1.6} rx="2.8" fill={fill} /><rect x={x + 2.2} y={y + 2.2} width={w - 4.4} height={h - 4.4} rx="2" fill="none" stroke={line} strokeWidth="1.5" />{children}</g>
);
/** Red ring with a bar from top left to bottom right. */
const Ban = ({ p, y = 50, r = 38, children }: { p: P; y?: number; r?: number; children: ReactNode }) => {
  const d = r * 0.9 * Math.SQRT1_2;
  return <g>{children}<circle cx="50" cy={y} r={r * 0.9} fill="none" stroke={p.red} strokeWidth={r * 0.2} /><path d={`M${50 - d} ${y - d}L${50 + d} ${y + d}`} stroke={p.red} strokeWidth={r * 0.19} /></g>;
};
const Camera = ({ x, y, k, p }: { x: number; y: number; k: number; p: P }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} fill={p.colour}>
    <path d="M-10 -4H-4V-7H4V-4H10V8H-10Z" /><circle cy="2" r="4.2" fill={p.white} /><circle cy="2" r="2.2" /><path d="M-3.4 -8.6H3.4V-12H-3.4ZM-1 -13H1V-18H-1Z" />
    <Line colour={p.colour} w={1.5} d="M-6 -12-11 -15.4M6 -12 11 -15.4M-6.6 -9.4H-12M6.6 -9.4H12" />
  </g>
);
/** Red words with an arrow for the stretch of curb they cover. */
const curb = (verb: string, w: number, d: string) => (p: P) => (
  <g fill={p.red}>
    <Word y={23} size={18} w={21}>NO</Word><Word y={41} size={16} w={w}>{verb}</Word><Word y={56} size={12} w={20}>ANY</Word><Word y={70} size={12} w={26}>TIME</Word>
    <path d="M36 83H64" stroke={p.red} strokeWidth="4" /><path d={d} />
  </g>
);
const LEFT_HEAD = "M40 76 27 83 40 90Z", RIGHT_HEAD = "M60 76 73 83 60 90Z";
const lane = (header: ReactNode, words: [string, string], w: [number, number]) => (p: P) => (
  <g fill={p.colour}>
    <path d="M18 31V8Q18 5 21 5H79Q82 5 82 8V31Z" />{header}
    <Word y={49} size={17} w={w[0]}>{words[0]}</Word><Word y={66} size={17} w={w[1]}>{words[1]}</Word><Word y={79} size={8} w={50}>6:30AM-9:30AM</Word><Word y={89} size={8} w={30}>MON-FRI</Word>
  </g>
);

const symbols = {
  turn_left_us: ({ colour }: P) => <g fill={colour}><path d="M42 57V27Q42 21 36 21H22" fill="none" stroke={colour} strokeWidth="11" /><path d="M0 21 25 5 21 21 25 37Z" /></g>,
  curve_left_us: ({ colour }: P) => <g fill={colour}><path d="M46 58V48C46 36 37 28 25 19" fill="none" stroke={colour} strokeWidth="11" /><path d="M5 6 35 6 28 18 18 34Z" /></g>,
  walker_us: ({ colour }: P) => (
    <g fill={colour}><circle cx="27" cy="1.6" r="5.6" /><path d="M23 9H35L38 15 36 34H26L25 20Z" /><Line colour={colour} w={4.6} d="M25.5 13 21 22 11 27M35.6 12 43 19V31" /><path d="M26 32 34 36 27 48 23.6 63 16.4 61 20 44ZM31 33 37 32 39 44 47 61 40.6 63.4 32.4 47Z" /></g>
  ),
  deer_us: ({ colour }: P) => (
    <g fill={colour}><path d="M14 13.6 20 10.6 26 13 29 21C35 21 43 23 48 28L52.6 24.4 52 29.4C54.4 34 53 38 50.6 42L57.4 49.4 57 60H53.8L53.4 51.4 44 44C41 40.6 37.6 38.6 32 38L24 37.4 14 41.4 7 39 8 36.4 14 37.4 20 33.6 9 30.6 3 34.4 1 32 8.6 26.6 21.6 28.6C20 24.6 20 21 20 17.6L14.8 17Z" /><Line colour={colour} w={1.8} d="M20 11 15 5 15.6 -1M16 6 10.6 2.6M23 11 23.4 4 29 -1M23.4 4.6 20.6 -.6" /></g>
  ),
  skid_us: ({ colour }: P) => (
    <g><path d="M17 3H41L43.6 15.6H14.4Z" fill="none" stroke={colour} strokeWidth="2.6" strokeLinejoin="round" /><path d="M12.6 14.6H45.4Q47.6 15 47.6 18V27H42.6V30H36.6V27H23.4V30H17.4V27H10.4V18Q10.4 15 12.6 14.6Z" fill={colour} /><circle cx="23" cy="9" r="2.6" fill={colour} /><path d="M19 15C19 11.6 27 11.6 27 15Z" fill={colour} />
      <Line colour={colour} w={3} d="M19 32C19 37 4 35 4 42S24 45 24 52 18 58 16 60M41 32C41 37 28 35 28 42S48 45 48 52 42 58 40 60" /></g>
  ),
  children_us: ({ colour }: P) => (
    <g fill={colour}>
      <circle cx="17" cy="15" r="5" /><path d="M13 21H21L27 41H8Z" /><Line colour={colour} w={3.2} d="M12.6 23 8.6 33 1 37M21 23 28 27 34 25" /><Line colour={colour} w={3.8} d="M13.6 41 5 60M20.6 41 27 60" />
      <circle cx="39" cy="3.6" r="5.6" /><path d="M34 11H46L47 35H34Z" /><Line colour={colour} w={3.6} d="M34.4 13 30 24M45 13 53 21 49 28" /><Line colour={colour} w={4.6} d="M37 34 36 47 31 60M44 34 46 46 51 60" /><path d="M46 27 56 24 58 33 48 36ZM25 27 31 25 33 33 27 35Z" />
    </g>
  ),
  worker_us: ({ colour }: P) => (
    <g fill={colour} transform="translate(1.5 1.5) scale(.91)"><circle cx="24" cy="2" r="5" /><path d="M13 12Q18 7 25 10L30 15 23 33 13 31Z" /><Line colour={colour} w={5.4} d="M15 31 8 44 5 59M20 32 23 45 22 59" /><Line colour={colour} w={3.6} d="M24 13 31 23 25 30" /><Line colour={colour} w={2.4} d="M12 20 44 45" /><path d="M29 60C33 54 38 53 41 47 45 42 52 40 56 46L63 60Z" /></g>
  ),
  ring_us: ({ colour }: P) => {
    const q = (deg: number, r: number) => { const a = (deg * Math.PI) / 180; return `${(30 + r * Math.cos(a)).toFixed(2)} ${(30 - r * Math.sin(a)).toFixed(2)}`; };
    return <g fill={colour}>{[20, 140, 260].map((a) => <path key={a} d={`M${q(a, 26)}A26 26 0 0 0 ${q(a + 72, 26)}L${q(a + 70, 32)}L${q(a + 103, 22)}L${q(a + 70, 11)}L${q(a + 72, 17)}A17 17 0 0 1 ${q(a, 17)}Z`} />)}</g>;
  },
  lane_ends_us: ({ colour }: P) => <g fill={colour}><path d="M7 2H16V58H7ZM36 2H45V21L55 34V58H46V37L36 24Z" /><path d="M29 30H33V38H29ZM29 43H33V51H29ZM29 55H33V59H29Z" /></g>,
};

const boards = {
  yield_us: ({ red }: P) => <Word y={33.6} size={11.5} w={27} fill={red}>YIELD</Word>,
  all_way_us: (p: P) => <g><StopFace x={50} y={37} r={38} p={p} /><Plate x={21} y={77} w={58} h={21} fill={p.red} line={p.white} edge={p.c("kerb")}><Word y={92} size={12.6} w={44} fill={p.white}>ALL WAY</Word></Plate></g>,
  speed_limit_us: ({ colour }: P) => <g fill={colour}><Word y={25} size={18} w={50}>SPEED</Word><Word y={43} size={18} w={42}>LIMIT</Word><Word y={84} size={46} w={52}>50</Word></g>,
  do_not_enter_us: ({ red, white }: P) => <g fill={white}><circle cx="50" cy="50" r="43" fill={red} /><Word y={35} size={14.5} w={46}>DO NOT</Word><rect x="14" y="42" width="72" height="16" /><Word y={76} size={14.5} w={40}>ENTER</Word></g>,
  no_left_us: (p: P) => <Ban p={p}><path d="M60 74V52Q60 42 50 42H42" fill="none" stroke={p.colour} strokeWidth="10" /><path d="M24 42 45 28V56Z" fill={p.colour} /></Ban>,
  no_right_us: (p: P) => <Ban p={p}><path d="M40 74V52Q40 42 50 42H58" fill="none" stroke={p.colour} strokeWidth="10" /><path d="M76 42 55 28V56Z" fill={p.colour} /></Ban>,
  no_u_turn_us: (p: P) => <Ban p={p}><path d="M62 74V44C62 25 38 25 38 44V52" fill="none" stroke={p.colour} strokeWidth="9.6" /><path d="M38 72 25 50H51Z" fill={p.colour} /></Ban>,
  no_parking_us: (p: P) => <Ban p={p}><path fill={p.colour} fillRule="evenodd" d="M35 25H53C65 25 70 32 70 41.5S65 58 53 58H46V75H35ZM46 34.6V48.6H51.6C57 48.6 59 45.6 59 41.6S57 34.6 51.6 34.6Z" /></Ban>,
  no_parking_time_us: curb("PARKING", 45, LEFT_HEAD),
  no_standing_us: curb("STANDING", 45, `${LEFT_HEAD}${RIGHT_HEAD}`),
  no_stopping_us: curb("STOPPING", 45, `${LEFT_HEAD}${RIGHT_HEAD}`),
  one_way_arrow_us: ({ white, colour }: P) => <g><path d="M8 50 26 35V42H94V58H26V65Z" fill={white} /><Word x={58} y={55.4} size={14.6} w={62} fill={colour}>ONE WAY</Word></g>,
  one_way_us: ({ colour }: P) => <g fill={colour}><Word y={28} size={21} w={42}>ONE</Word><Word y={51} size={21} w={46}>WAY</Word><path d="M42 74H76" stroke={colour} strokeWidth="9" /><path d="M45 60 23 74 45 88Z" /></g>,
  left_only_us: ({ colour }: P) => <g fill={colour}><path d="M66 68V54C66 42 58 35 45 28" fill="none" stroke={colour} strokeWidth="10" /><path d="M24 17 53 15 46 27 38 43Z" /><Word y={88} size={17} w={48}>ONLY</Word></g>,
  ahead_only_us: ({ colour }: P) => <g fill={colour}><path d="M50 68V32" stroke={colour} strokeWidth="10" /><path d="M34 38 50 10 66 38 50 32Z" /><Word y={88} size={17} w={48}>ONLY</Word></g>,
  keep_right_us: ({ colour }: P) => <g fill={colour}><path d="M24 16H45Q47 36 38 49Q35 52 32 49Q23 36 24 16Z" /><path d="M40 90C40 74 50 68 56 60 62 52 62 46 62 32" fill="none" stroke={colour} strokeWidth="11" /><path d="M46 37 62 9 78 37 62 32Z" /></g>,
  bus_lane_us: lane(<g><Word y={17} size={10.5} w={30} fill="#ffffff">RIGHT</Word><Word y={28} size={10.5} w={25} fill="#ffffff">LANE</Word></g>, ["BUSES", "ONLY"], [44, 36]),
  hov_us: lane(<path d="M50 8.4 56.4 18 50 27.6 43.6 18Z" fill="none" stroke="#ffffff" strokeWidth="2.4" />, ["HOV 2+", "ONLY"], [50, 38]),
  move_over_us: ({ colour, c }: P) => (
    <g fill={colour}><path d="M3 30V13Q3 11 5 11H95Q97 11 97 13V30Z" fill={c("signYellow")} /><path d="M3 30H97" stroke={colour} strokeWidth="2" />
      <Word y={26} size={12.4} w={60}>STATE LAW</Word><Word y={45} size={12.4} w={80}>MOVE OVER OR</Word><Word y={58.6} size={12.4} w={82}>REDUCE SPEED</Word><Word y={70} size={8.6} w={58}>FOR VEHICLES</Word><Word y={81} size={8.6} w={84}>STOPPED ON SHOULDER</Word></g>
  ),
  signal_camera_us: ({ colour, red, c }: P) => <g fill={colour}><rect x="38" y="7" width="24" height="56" />{[red, c("signYellow"), c("signGreen")].map((f, i) => <circle key={f} cx="50" cy={16.4 + i * 18.6} r="7.4" fill={f} />)}<Word y={77} size={13} w={46}>PHOTO</Word><Word y={91} size={13} w={54}>ENFORCED</Word></g>,
  limit_camera_us: (p: P) => (
    <g fill={p.colour}>
      <Plate x={24} y={1} w={52} h={66} fill={p.white} line={p.colour} edge={p.c("kerb")}><Word y={18} size={13} w={37}>SPEED</Word><Word y={31} size={13} w={31}>LIMIT</Word><Word y={59} size={32} w={37}>50</Word></Plate>
      <Plate x={27} y={69} w={46} h={29} fill={p.white} line={p.colour} edge={p.c("kerb")}><Camera x={50} y={86} k={0.72} p={p} /></Plate>
    </g>
  ),
  school_limit_us: ({ colour, c }: P) => (
    <g fill={colour}><path d="M26 21V7Q26 5 28 5H72Q74 5 74 7V21Z" fill={c("signLime")} /><path d="M26 21H74" stroke={colour} strokeWidth="1.6" />
      <Word y={17} size={10} w={36}>SCHOOL</Word><Word y={34} size={12.4} w={35}>SPEED</Word><Word y={46.6} size={12.4} w={30}>LIMIT</Word><Word y={74} size={31} w={35}>20</Word><Word y={83.6} size={7.4} w={20}>WHEN</Word><Word y={92} size={7.4} w={33}>FLASHING</Word></g>
  ),
  no_passing_us: ({ colour }: P) => <g fill={colour}><Word x={17} y={40.6} size={11.4} w={16}>NO</Word><Word x={33.5} y={53.6} size={11.4} w={49}>PASSING</Word><Word x={21.5} y={66.6} size={11.4} w={25}>ZONE</Word></g>,
  speed_hump_us: ({ colour }: P) => <g fill={colour}><Word y={47} size={18} w={50}>SPEED</Word><Word y={67} size={18} w={42}>HUMP</Word></g>,
  road_work_us: ({ colour }: P) => <g fill={colour}><Word y={38.6} size={13.6} w={34}>ROAD</Word><Word y={54.6} size={13.6} w={38}>WORK</Word><Word y={70.4} size={13.6} w={40}>1000 FT</Word></g>,
  rail_ahead_us: ({ colour }: P) => <g fill={colour}><path d="M18 18 82 82M82 18 18 82" stroke={colour} strokeWidth="11" /><Word x={21} y={58.6} size={24} w={15}>R</Word><Word x={79} y={58.6} size={24} w={15}>R</Word></g>,
  crossbuck_us: (p: P) => {
    const arm = (a: number) => <g key={a} transform={`rotate(${a} 50 50)`}><rect x="-10" y="38.6" width="120" height="22.8" fill={p.colour} /><rect x="-9" y="39.6" width="118" height="20.8" fill={p.white} /></g>;
    return (
      <g fill={p.colour}>{arm(45)}{arm(-45)}
        <g transform="rotate(45 50 50)"><Word x={16} y={55.6} size={16} w={36}>RAIL</Word><Word x={85} y={55.6} size={16} w={38}>ROAD</Word></g>
        <g transform="rotate(-45 50 50)"><Word y={55.6} size={16} w={104}>CROSSING</Word></g></g>
    );
  },
  hospital_us: ({ white }: P) => <path d="M29 20H42V44H58V20H71V80H58V55H42V80H29Z" fill={white} />,
  gas_us: ({ white, c }: P) => <g><path d="M26 22Q26 18 30 18H54Q58 18 58 22V79H26Z" fill={white} /><rect x="32" y="25" width="20" height="15" fill={c("signBlue")} /><path d="M21 78H63V84H21Z" fill={white} /><path d="M58 48H63Q67 48 67 53V66C67 73 77 73 77 66V38L69 29" fill="none" stroke={white} strokeWidth="4" strokeLinejoin="round" /></g>,
  wrong_way_us: ({ white }: P) => <g fill={white}><Word y={46.6} size={26} w={74}>WRONG</Word><Word y={73} size={26} w={52}>WAY</Word></g>,
  guide_us: ({ white }: P) => (
    <g fill={white}><path d="M3 38.6H97M3 61.4H97" stroke={white} strokeWidth="1.6" />
      <path d="M11 34V24" stroke={white} strokeWidth="3.4" /><path d="M5.6 26 11 18 16.4 26Z" /><Word x={42} y={32} size={15} w={27}>Troy</Word><Word x={85} y={32} size={15} w={15}>35</Word>
      <path d="M19 50H10" stroke={white} strokeWidth="3.4" /><path d="M13 44.4 5 50 13 55.6Z" /><Word x={42} y={55} size={15} w={33}>Utica</Word><Word x={85} y={55} size={15} w={15}>15</Word>
      <Word x={27} y={78} size={15} w={42}>Albany</Word><Word x={65} y={78} size={15} w={15}>30</Word><path d="M80 73H89" stroke={white} strokeWidth="3.4" /><path d="M87 67.4 95 73 87 78.6Z" /></g>
  ),
  accessible_us: ({ white, c }: P) => {
    const green = c("signGreen"), blue = c("signBlue");
    return (
      <g fill={green}><Word y={18} size={11} w={42}>RESERVED</Word><Word y={31} size={11} w={38}>PARKING</Word><rect x="33" y="37" width="34" height="34" rx="2" fill={blue} />
        <g transform="translate(36 39) scale(.49)"><circle cx="25" cy="6" r="5.4" fill={white} /><Line colour={white} w={5} d="M25 14V34H42L48 51 55 48M25 22H40" /><Line colour={white} w={4.6} d="M20 26A16 16 0 1 0 41 45" /></g>
        <path d="M36 83H64" stroke={green} strokeWidth="4" /><path d={`${LEFT_HEAD}${RIGHT_HEAD}`} /></g>
    );
  },
};

export const unitedStatesArt = { ...symbols, ...boards };
export const unitedStatesBoards = Object.keys(boards) as (keyof typeof boards)[];
