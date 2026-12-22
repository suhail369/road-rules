import type { ReactNode } from "react";
import { Line, Word, type AuProps } from "./australia";

/**
 * Continental Europe sign art, drawn after the pictures of the Convention on Road Signs and Signals reprinted in the
 * Finnish Government Bill HE 20/2026, with the Swiss (SR 741.21, Annex 2) and Polish (Dz.U. 2019 poz. 2310) pictures
 * where the bill's own picture is missing. Names in `europeBoards` use the whole 100 x 100 sign box; the others use
 * the 60 x 60 symbol box of a triangle or circle.
 */
type P = AuProps;

/** Walking person facing left, 34 wide and 60 tall. */
const Man = ({ colour, at = "" }: { colour: string; at?: string }) => (
  <g transform={at || undefined} fill={colour}>
    <circle cx="16" cy="5.4" r="5.4" /><path d="M13 12.4Q18 10.6 22 13L25 24 22 36H13L12 24Z" />
    <Line colour={colour} w={4.2} d="M13.6 15 7 23 3 31M22 15 27 24 32 30" /><Line colour={colour} w={5.6} d="M15 35 12 46 4 57M20 35 25 46 30 57" />
  </g>
);
/** Running child facing left. */
const Runner = ({ colour, at }: { colour: string; at: string }) => (
  <g transform={at} fill={colour}>
    <circle cx="14" cy="5" r="5" /><path d="M12 11 21 12 24 28 14 29Z" />
    <Line colour={colour} w={3.6} d="M13 14 5 18 1 12M20 14 27 19 32 14" /><Line colour={colour} w={4.6} d="M15 28 9 36 11 47M22 27 29 34 38 34" />
  </g>
);
const Bike = ({ colour, at, w = 3 }: { colour: string; at: string; w?: number }) => (
  <g transform={at}><circle cx="12" cy="26" r="10" fill="none" stroke={colour} strokeWidth={w} /><circle cx="46" cy="26" r="10" fill="none" stroke={colour} strokeWidth={w} /><Line colour={colour} w={w} d="M12 26 19 8H40L28 26M46 26 38 3M20 12 28 26H46M14 5H21M38 3H44" /></g>
);
/** Car seen from the front, 50 wide. The windows and lamps take the colour of the ground. */
const Car = ({ colour, hole, at }: { colour: string; hole: string; at: string }) => (
  <g transform={at}><path d="M10 14 14 2Q15 0 17 0H33Q35 0 36 2L40 14Q48 15 48 21V30H43V36H35V30H15V36H7V30H2V21Q2 15 10 14Z" fill={colour} /><path d="M14 14 17.4 4H32.6L36 14Z" fill={hole} /><circle cx="9.5" cy="21.5" r="3" fill={hole} /><circle cx="40.5" cy="21.5" r="3" fill={hole} /></g>
);
/** Grown-up holding a child by the hand. */
const Family = ({ colour, at }: { colour: string; at: string }) => (
  <g transform={at} fill={colour}>
    <circle cx="20" cy="6" r="6" /><path d="M10 14H30Q34 15 34 20V33H30V22H28.6V60H21V38H19V60H11.4V22H10V36H5V20Q5 15 10 14Z" />
    <circle cx="43" cy="25" r="4.6" /><path d="M37 31H49Q52 32 52 36V45H49V38H48V60H43.8V48H42.2V60H38V38H33V34Z" />
  </g>
);
/** Arrow pointing up with its foot at (0,30), 60 tall. */
const Up = ({ colour, at, w = 9, head = 24 }: { colour: string; at: string; w?: number; head?: number }) => (
  <g transform={at}><path d={`M${-w / 2} 30V-8H${-head / 2}L0 -30 ${head / 2} -8H${w / 2}V30Z`} fill={colour} /></g>
);
/** Red band of an "end of" sign, from the lower left corner to the upper right. */
const EndBand = ({ p, w = 100, h = 100, t = 9 }: { p: P; w?: number; h?: number; t?: number }) => {
  const x = 50 - w / 2 + 3, y = 50 - h / 2 + 3, r = 100 - x, b = 100 - y;
  return <g><path d={`M${x} ${b}V${b - t - 1.6}L${r - t - 1.6} ${y}H${r}V${y + t + 1.6}L${x + t + 1.6} ${b}Z`} fill={p.white} /><path d={`M${x} ${b}V${b - t}L${r - t} ${y}H${r}V${y + t}L${x + t} ${b}Z`} fill={p.red} /></g>;
};
const turn = (d: string, head: string) => ({ colour }: P) => <g><path d={d} fill="none" stroke={colour} strokeWidth="11" /><path d={head} fill={colour} /></g>;
/** Three arrows that chase each other, against the clock for traffic on the right. */
const Ring = ({ colour }: { colour: string }) => {
  const q = (deg: number, r: number) => { const a = (deg * Math.PI) / 180; return `${(30 + r * Math.cos(a)).toFixed(2)} ${(30 - r * Math.sin(a)).toFixed(2)}`; };
  return <g fill={colour}>{[-52, 68, 188].map((a) => <path key={a} d={`M${q(a, 28)}A28 28 0 0 0 ${q(a + 66, 28)}L${q(a + 64, 33)}L${q(a + 100, 23)}L${q(a + 66, 11)}L${q(a + 66, 17.5)}A17.5 17.5 0 0 1 ${q(a, 17.5)}Z`} />)}</g>;
};

const symbols = {
  bend_left_eu: ({ colour }: P) => <path fill={colour} d="M50 58 43 51 36 58V46C36 33 28 25 14 22L6 14 17 7C38 11 50 26 50 45Z" />,
  bend_right_eu: ({ colour }: P) => <path fill={colour} d="M10 58 17 51 24 58V46C24 33 32 25 46 22L54 14 43 7C22 11 10 26 10 45Z" />,
  crossroads_eu: ({ colour }: P) => <path d="M10 10 50 50M50 10 10 50" stroke={colour} strokeWidth="12" />,
  side_road_eu: ({ colour }: P) => <g fill={colour}><path d="M19 60V16L30 2 41 16V60L30 50Z" /><path d="M2 27H58V36H2Z" /></g>,
  ring_eu: ({ colour }: P) => <Ring colour={colour} />,
  two_way_eu: ({ colour }: P) => <g><g transform="translate(16 30) rotate(180)"><Up colour={colour} at="" w={8} head={20} /></g><Up colour={colour} at="translate(44 30)" w={8} head={20} /></g>,
  lights_eu: ({ colour, red, c }: P) => <g>{[[red, 8], [c("signYellow"), 30], [c("signGreen"), 52]].map(([f, y]) => <circle key={y} cx="30" cy={y} r="8.4" fill={f as string} stroke={colour} strokeWidth="2.4" />)}</g>,
  crossing_eu: ({ colour }: P) => <g><Man colour={colour} at="translate(14 -7) scale(1)" /><path d="M2 60 7 47H13L9 60ZM15 60 17.4 52H22L20 60ZM38 60 37 52H42L44 60ZM49 60 46 47H52L57 60Z" fill={colour} /></g>,
  children_eu: ({ colour }: P) => <g><Runner colour={colour} at="translate(24 -1) scale(1.06 1.24)" /><Runner colour={colour} at="translate(-3 19) scale(.82 .86)" /></g>,
  bicycle_eu: ({ colour }: P) => <Bike colour={colour} at="translate(-1 12) scale(1.06)" w={3.4} />,
  skid_eu: ({ colour, white }: P) => <g><g transform="translate(7 -4) rotate(9 25 18)"><Car colour={colour} hole={white} at="scale(.94)" /></g><Line colour={colour} w={3.4} d="M14 38C26 38 26 43 14 45S2 51 14 53 22 56 16 60M38 39C52 40 52 45 40 47S28 52 40 54 58 55 60 53" /></g>,
  hump_eu: ({ colour }: P) => <path d="M-2 48H9C18 48 20 34 30 34S42 48 51 48H62V54H-2Z" fill={colour} />,
  works_eu: ({ colour }: P) => (
    <g fill={colour}><circle cx="33" cy="5" r="5.4" /><path d="M19 12Q24 7 30 11L34 17 26 33 15 30Z" /><Line colour={colour} w={5.2} d="M17 30 12 43 3 55M22 31 28 42 25 56" /><Line colour={colour} w={3.8} d="M29 14 33 24 27 29" /><Line colour={colour} w={2.4} d="M20 20 45 44" /><path d="M-4 60C-1 53 5 52 9 55L16 60ZM30 60C36 53 40 44 47 43S58 53 65 60Z" /></g>
  ),
  cow_eu: ({ colour }: P) => <path fill={colour} d="M0 17 5 13 9 9 10 13 15 13H44C52 13 56 15 57 21L58 38 56 40 55 27 53 34V54H48L47 40 43 36C36 41 28 41 23 38L22 54H17L16 40 13 37 11 27 7 25 2 25Z" />,
  deer_eu: ({ colour }: P) => (
    <g fill={colour}><path d="M4 17 11 12 17 15 21 25C30 25 39 29 44 34L51 33 49 38C53 44 58 48 61 57L57 58C54 51 49 47 43 44 35 43 28 42 22 38L11 41 1 38 2 34 11 36 17 32 3 28 -3 31 -4 28 4 23 16 26 11 20Z" /><Line colour={colour} w={2.2} d="M13 13 9 5 10 -1M10 7 4 3M16 13 17 4 22 -1M17 5 14 0" /></g>
  ),
  barrier_eu: ({ colour, red, white }: P) => (
    <g><path d="M-2 55H62" stroke={colour} strokeWidth="4" /><path d="M8 49 4 61M20 49 16 61M32 49 28 61M44 49 40 61" stroke={colour} strokeWidth="2.4" /><path d="M48 30H58V55H48Z" fill={colour} /><path d="M54 37-2 18" stroke={colour} strokeWidth="9" /><path d="M54 37-2 18" stroke={white} strokeWidth="6" /><path d="M54 37-2 18" stroke={red} strokeWidth="6" strokeDasharray="10 9" /><circle cx="53" cy="37" r="4.6" fill={colour} stroke={white} strokeWidth="1.4" /></g>
  ),
  steam_eu: ({ colour, white }: P) => (
    <g fill={colour}><path d="M4 30H12V22H8V17H20V22H17V30H34V14H31V9H60V14H57V44H4Z" /><path d="M40 16H50V27H40Z" fill={white} /><path d="M4 42V52L-3 55V58H4Z" /><circle cx="13" cy="49" r="6.4" /><circle cx="29" cy="49" r="6.4" /><circle cx="46" cy="48" r="7.6" /><path d="M-5 58H64V61H-5Z" /><circle cx="17" cy="10" r="4" /><circle cx="24" cy="4" r="5.4" /><circle cx="34" cy="2" r="4.6" /></g>
  ),
  tram_eu: ({ colour, white }: P) => (
    <g fill={colour}><path d="M-3 26H63L60 50H0Z" /><path d="M2 30H8V46H3.4ZM12 30H21V38H12ZM25 30H35V38H25ZM39 30H48V38H39ZM52 30H58L56.6 46H52Z" fill={white} /><path d="M30 26 20 18 30 10 40 18Z" fill="none" stroke={colour} strokeWidth="2.2" /><path d="M22 9H38" stroke={colour} strokeWidth="2.6" /><circle cx="14" cy="51" r="4.4" /><circle cx="46" cy="51" r="4.4" /><path d="M-5 57H65V60H-5Z" /></g>
  ),
  car_eu: ({ colour, white }: P) => <Car colour={colour} hole={white} at="translate(2 10) scale(1.12)" />,
  man_eu: ({ colour }: P) => <Man colour={colour} at="translate(12 -1) scale(1.04)" />,
  pass_cars_eu: ({ colour, red, white }: P) => <g><Car colour={red} hole={white} at="translate(-7 19) scale(.7)" /><Car colour={colour} hole={white} at="translate(32 19) scale(.7)" /></g>,
  trumpet_eu: ({ colour }: P) => <g><path d="M-4 16C2 25 9 26 18 27H56V33H18C9 34 2 35 -4 44Z" fill={colour} /><path d="M24 33V36Q24 43 31 43H42Q49 43 49 36V33" fill="none" stroke={colour} strokeWidth="4" /><circle cx="59" cy="30" r="4.4" fill={colour} /></g>,
  oncoming_first_eu: ({ colour, red }: P) => <g><g transform="translate(17 30) rotate(180)"><Up colour={colour} at="scale(1 .9)" w={8} head={20} /></g><Up colour={red} at="translate(43 30) scale(1 .9)" w={8} head={20} /></g>,
  turn_left_eu: turn("M45 60V34Q45 24 35 24H22", "M-2 24 25 6V42Z"),
  turn_right_eu: turn("M15 60V34Q15 24 25 24H38", "M62 24 35 6V42Z"),
  u_turn_eu: turn("M47 60V26C47 4 17 4 17 26V36", "M17 60 2 34H32Z"),
  ahead_eu: ({ colour }: P) => <Up colour={colour} at="translate(30 30) scale(1.08)" w={11} head={32} />,
  pass_left_eu: ({ colour }: P) => <g transform="translate(30 30) rotate(225)"><Up colour={colour} at="scale(1.05)" w={10} head={30} /></g>,
  pass_right_eu: ({ colour }: P) => <g transform="translate(30 30) rotate(135)"><Up colour={colour} at="scale(1.05)" w={10} head={30} /></g>,
  family_eu: ({ colour }: P) => <Family colour={colour} at="translate(1 0)" />,
  shared_path_eu: ({ colour }: P) => <g><Family colour={colour} at="translate(17 -7) scale(.56)" /><Bike colour={colour} at="translate(11 33) scale(.66)" w={3.6} /></g>,
  chains_eu: ({ colour, c }: P) => {
    const b = c("signBlue");
    return <g><ellipse cx="27" cy="30" rx="17" ry="31" fill={colour} /><path d="M27 -1H34C45 -1 53 13 53 30S45 61 34 61H27Z" fill={colour} /><ellipse cx="25" cy="30" rx="8" ry="17" fill={b} /><path d="M35 3 51 18M44 -1 53 27M36 17 53 38M37 31 50 50M36 44 42 58M50 13 36 21M53 25 37 36M52 40 37 48" stroke={b} strokeWidth="2.4" /></g>;
  },
};

const boards = {
  priority_road_eu: ({ colour, c }: P) => <path d="M50 22 78 50 50 78 22 50Z" fill={c("signYellow")} stroke={colour} strokeWidth="1.8" />,
  priority_end_eu: ({ colour, white, c }: P) => <g><path d="M50 22 78 50 50 78 22 50Z" fill={c("signYellow")} stroke={colour} strokeWidth="1.8" /><path d="M24 76 76 24" stroke={white} strokeWidth="19" /><path d="M24.8 75.2 75.2 24.8" stroke={colour} strokeWidth="15" /></g>,
  you_first_eu: ({ white, red }: P) => <g><g transform="translate(33 50) rotate(180)"><Up colour={white} at="scale(1.16 1.2)" w={12} head={27} /><Up colour={red} at="scale(1 1.1)" w={9.4} head={21} /></g><Up colour={white} at="translate(67 50) scale(1.1 1.16)" w={10} head={25} /></g>,
  height_eu: ({ colour }: P) => <g fill={colour}><path d="M39 13.6Q50 10 61 13.6L50 26Z" /><path d="M39 86.4Q50 90 61 86.4L50 74Z" /><Word y={59} size={25} w={62}>3,5 m</Word></g>,
  weight_eu: ({ colour }: P) => <Word y={61} size={32} w={56} fill={colour}>5,5 t</Word>,
  limit_end_eu: ({ colour, c }: P) => <g><Word y={67} size={48} w={60} fill={c("kerb")}>50</Word><path d="M22 71 71 22M25 75 75 25M29 78 78 29" stroke={colour} strokeWidth="2.6" /></g>,
  all_end_eu: ({ colour }: P) => <path d="M18.6 67 67 18.6M21.4 73 73 21.4M25 78 78 25M29.6 82 82 29.6" stroke={colour} strokeWidth="3" />,
  motorway_eu: ({ white }: P) => <g fill={white}><path d="M40 8H48V34H37ZM52 8H60L63 34H52ZM35 52H48V94H22ZM52 52H65L78 94H52ZM18 39H82V45H70L67 50 64 45H36L33 50 30 45H18Z" /></g>,
  motorway_end_eu: (p: P) => <g><path fill={p.white} d="M40 8H48V34H37ZM52 8H60L63 34H52ZM35 52H48V94H22ZM52 52H65L78 94H52ZM18 39H82V45H70L67 50 64 45H36L33 50 30 45H18Z" /><EndBand p={p} w={76} h={100} t={10} /></g>,
  one_way_eu: ({ white }: P) => <path d="M42 86V44H30L50 14 70 44H58V86Z" fill={white} />,
  one_way_side_eu: ({ white }: P) => <path d="M8 45H70V37L92 50 70 63V55H8Z" fill={white} />,
  walk_here_eu: ({ colour, white }: P) => <g><path d="M50 11 90 84H10Z" fill={white} stroke={white} strokeWidth="3" strokeLinejoin="round" /><Man colour={colour} at="translate(37 27) scale(.8)" /><path d="M19 81 24 71H31L28 81ZM34 81 35.6 75H40L39 81ZM60 81 59 75H64L66 81ZM72 81 68 71H75L81 81Z" fill={colour} /></g>,
  town_eu: ({ colour }: P) => <Word y={57} size={21} w={70} fill={colour}>Genève</Word>,
  town_end_eu: (p: P) => <g><Word y={57} size={21} w={70} fill={p.colour}>Genève</Word><path d="M3 70 90 27M7 73 97 29M14 74 97 34" stroke={p.red} strokeWidth="2.4" /></g>,
  home_zone_eu: ({ white, c }: P) => {
    const b = c("signBlue");
    return (
      <g fill={white}><Car colour={white} hole={b} at="translate(30 24) scale(.5)" /><path d="M66 38 79 26 92 38H89V52H69V38Z" /><path d="M72 40H77V44H72ZM81 40H86V52H81Z" fill={b} /><path d="M55 42Q66 60 90 74" fill="none" stroke={white} strokeWidth="3" />
        <circle cx="17" cy="33" r="4.6" /><path d="M12 39H22L24 55H21V73H17.6V58H16.4V73H12.4V55H10Z" /><Line colour={white} w={2.8} d="M21 41 28 50" /><Runner colour={white} at="translate(40 46) scale(.5 .56)" /><circle cx="35" cy="70" r="3.4" /></g>
    );
  },
  zone_eu: ({ colour, red, white }: P) => <g><Word y={25} size={17} w={48} fill={colour}>ZONE</Word><circle cx="50" cy="60" r="27" fill={red} /><circle cx="50" cy="60" r="20.6" fill={white} /><Word y={69} size={25} w={29} fill={colour}>30</Word></g>,
  hospital_h_eu: ({ white }: P) => <path d="M25 18H40V43H60V18H75V82H60V56H40V82H25Z" fill={white} />,
  hospital_bed_eu: ({ white, red }: P) => <g><path d="M41 12H59V24H71V42H59V54H41V42H29V24H41Z" fill={white} /><path d="M43 14H57V26H69V40H57V52H43V40H31V26H43Z" fill={red} /><path d="M12 50H18V66H82V54H88V88H82V79H18V88H12Z" fill={white} /><path d="M21 63Q21 57 27 57H36Q40 57 40 63ZM43 63V58Q43 56 46 56H76Q80 56 80 63Z" fill={white} /></g>,
  fuel_eu: ({ colour, white }: P) => <g><rect x="21" y="15" width="58" height="58" fill={white} /><path d="M44 22H66Q69 22 69 25V67H43V25Q43 22 46 22Z" fill={colour} /><path d="M48 28H64V39H48Z" fill={white} /><path d="M43 30Q30 38 30 50V57Q30 63 34.6 63T40 57V38" fill="none" stroke={colour} strokeWidth="3" /><Word y={90} size={14} w={42} fill={white}>300 m</Word></g>,
  bus_stop_eu: ({ colour, white }: P) => <g><rect x="22" y="13" width="56" height="74" fill={white} /><path d="M27 40Q27 37 30 37H72Q74 37 74 39V60H27Z" fill={colour} /><path d="M30 41H36V50H30ZM38.6 41H45V50H38.6ZM47.6 41H54V50H47.6ZM56.6 41H63V50H56.6ZM65.4 41H71.4V50H65.4Z" fill={white} /><circle cx="37" cy="61" r="5" fill={colour} stroke={white} strokeWidth="1.6" /><circle cx="64" cy="61" r="5" fill={colour} stroke={white} strokeWidth="1.6" /></g>,
  rail_cross_eu: ({ red, white }: P) => <RailCross red={red} white={white} y={50} />,
  rail_cross_double_eu: ({ red, white }: P) => <g><path d="M9 90 50 68 91 90" fill="none" stroke={red} strokeWidth="15" strokeLinejoin="miter" /><path d="M13 88 50 68 87 88" fill="none" stroke={white} strokeWidth="8" /><RailCross red={red} white={white} y={38} /></g>,
  countdown_eu: ({ colour, red, white }: P) => (
    <g>{[3, 2, 1].map((n, i) => (
      <g key={n} transform={`translate(${6 + i * 33} 8)`}><rect width="22" height="84" rx="1.6" fill={white} stroke={colour} strokeWidth="1.2" />
        {Array.from({ length: n }, (_, k) => <path key={k} d={`M1 ${42 + (k - (n - 1) / 2) * 22 - 11}L21 ${42 + (k - (n - 1) / 2) * 22 + 1}V${42 + (k - (n - 1) / 2) * 22 + 11}L1 ${42 + (k - (n - 1) / 2) * 22 - 1}Z`} fill={red} />)}</g>
    ))}</g>
  ),
} satisfies Record<string, (p: P) => ReactNode>;

function RailCross({ red, white, y }: { red: string; white: string; y: number }) {
  const arm = (a: number, w: number, l: number, f: string) => <path key={`${a}-${w}`} transform={`rotate(${a} 50 ${y})`} d={`M${50 - l} ${y - w}H${50 + l}V${y + w}H${50 - l}Z`} fill={f} />;
  return <g>{[arm(28, 8.4, 52, red), arm(-28, 8.4, 52, red), arm(28, 4.6, 47, white), arm(-28, 4.6, 47, white)]}</g>;
}

export const europeArt = { ...symbols, ...boards };
export const europeBoards = Object.keys(boards) as (keyof typeof boards)[];
