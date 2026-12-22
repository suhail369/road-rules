import type { ReactNode } from "react";
import type { PictogramName } from "../../content/schema";
import { australiaArt, australiaBoards, type AuProps } from "./australia";
import { europeArt, europeBoards } from "./europe";
import { indiaArt, indiaBoards } from "./india";
import { unitedStatesArt, unitedStatesBoards } from "./unitedStates";

type P = AuProps;

const S = ({ children, colour, w = 5 }: { children: ReactNode; colour: string; w?: number }) => (
  <g fill="none" stroke={colour} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">{children}</g>
);

/** Walking figure, 40 units tall, feet at y=40. */
const Walker = ({ colour, x, y, k = 1 }: { colour: string; x: number; y: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle cx="1" cy="4" r="4.2" fill={colour} />
    <S colour={colour} w={5.4}><path d="M0 12.5-1 24" /></S>
    <S colour={colour} w={3.8}><path d="M-1 24 5 31 7 39M-1 24-5 32-10 38.5" /><path d="M0 12 7 19 12 20M0 12-7 18-9 24" strokeWidth="3" /></S>
  </g>
);

const Arrow = ({ d, head, colour, w = 7 }: { d: string; head: string; colour: string; w?: number }) => (
  <g><path d={d} fill="none" stroke={colour} strokeWidth={w} /><path d={head} fill={colour} /></g>
);

/** Seated figure in a wheelchair, 60 x 60, facing right. Also used as a road marking. */
export const WheelchairArt = ({ colour }: { colour: string }) => (
  <g><circle cx="25" cy="6" r="5.4" fill={colour} /><path d="M25 14V34H42L48 51 55 48M25 22H40" fill="none" stroke={colour} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 26A16 16 0 1 0 41 45" fill="none" stroke={colour} strokeWidth="4.6" strokeLinecap="round" /></g>
);
/** Rider on a small motorbike, 60 x 60, facing left. Also used as a road marking. */
export const Motorbike = ({ colour }: { colour: string }) => (
  <g>
    <g fill="none" stroke={colour} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="46" r="8.4" strokeWidth="3.6" /><circle cx="48" cy="46" r="8.4" strokeWidth="3.6" /><path d="M12 46 19 26M14 24 21 26" strokeWidth="3.6" /><path d="M32 17 21 25" strokeWidth="4" /><path d="M36 33 27 36 28 46" strokeWidth="5" />
    </g>
    <path d="M17 29 22 27 25 40H33L35 34H53C54 37 53 40 50 41L42 45H22Z" fill={colour} /><path d="M31 13C36 12 41 16 41 22L42 34H33Z" fill={colour} /><circle cx="33" cy="6.4" r="6" fill={colour} />
  </g>
);

/** Barbed block arrow pointing up. Turned with rotate, never mirrored. */
const Block = ({ colour, turn = 0, at = "" }: { colour: string; turn?: number; at?: string }) => (
  <g transform={at || undefined}><path transform={`rotate(${turn} 30 30)`} d="M30 3 50 24V37L36 22.5V57H24V22.5L10 37V24Z" fill={colour} /></g>
);
const CarFront = ({ colour, x }: { colour: string; x: number }) => (
  <path transform={`translate(${x} 18)`} fill={colour} fillRule="evenodd" d="M2 11 5 2C5 1 6 0 8 0H18C20 0 21 1 21 2L24 11C26 12 26 14 26 15V23H22V26H18V23H8V26H4V23H0V15C0 14 0 12 2 11ZM5 10H21L19 3H7ZM3 14V18H8V14ZM18 14V18H23V14Z" />
);
const Elder = ({ colour, x, skirt }: { colour: string; x: number; skirt?: boolean }) => (
  <g transform={`translate(${x} 6)`}>
    <circle cx="0" cy="5" r="5" fill={colour} />
    <path d={skirt ? "M-5 12H5L6 24 9 38H-8L-6 24Z" : "M-6 12H6V30H5V50H1V32H-1V50H-5V30H-6Z"} fill={colour} />
    {skirt && <path d="M-4 37H-1V50H-4ZM2 37H5V50H2Z" fill={colour} />}
  </g>
);

/** Every pictogram is drawn in a 60 x 60 box. Artwork is simplified from the standard's plates. */
export const pictograms: Record<PictogramName, (p: P) => ReactNode> = {
  pedestrian_crossing: ({ colour }) => (
    <g>
      <Walker colour={colour} x={30} y={2} k={1.08} />
      {[-24, -14, -4, 6, 16].map((x) => <path key={x} d={`M${30 + x * 1} 47h6l${x * 0.25} 11h-8z`} fill={colour} />)}
    </g>
  ),
  school_children: ({ colour }) => (
    <g><Walker colour={colour} x={22} y={4} k={1.32} /><Walker colour={colour} x={45} y={19} k={0.94} /></g>
  ),
  curve_left: ({ colour }) => <Arrow colour={colour} w={9} d="M41 58V48C41 37 36 32 27 30" head="M12 28 29 18 28 42Z" />,
  slippery_road: ({ colour, white }) => (
    <g>
      <g transform="rotate(-12 30 18)">
        <path d="M16 18 20 6h20l4 12c3 0 4 2 4 5v8H12v-8c0-3 1-5 4-5z" fill={colour} />
        <path d="M20 17 23 9h14l3 8z" fill={white} /><path d="M14 30h7v5h-7zM39 30h7v5h-7z" fill={colour} />
      </g>
      <S colour={colour} w={4}><path d="M20 41c10 2 14 5 4 8s-8 6 2 9M38 38c10 2 14 6 4 9s-8 7 2 11" /></S>
    </g>
  ),
  men_at_work: ({ colour }) => (
    <g>
      <circle cx="25" cy="7" r="5" fill={colour} />
      <S colour={colour} w={6.5}><path d="M23 16 17 32" /></S>
      <S colour={colour} w={4.6}><path d="M17 32 25 42 23 56M17 32 11 44 4 56" /><path d="M23 17 31 26 38 24" strokeWidth="3.6" /></S>
      <S colour={colour} w={2.8}><path d="M22 22 45 40" /></S>
      <path d="M34 57c3-9 8-16 13-16s9 8 12 16z" fill={colour} />
    </g>
  ),
  gate: ({ colour }) => (
    <g fill={colour} transform="translate(7 14) scale(.77)">
      {[4, 16, 28, 40, 52].map((x) => <path key={x} d={`M${x - 1} 18l4-6 4 6v34h-8z`} />)}
      <path d="M0 23h60v5H0zM0 40h60v5H0z" />
    </g>
  ),
  train: ({ colour, white }) => (
    <g transform="translate(4 8) scale(.87)">
      <path d="M8 12c0-4 3-6 7-6h32c7 0 11 8 11 18v14H8z" fill={colour} />
      <path d="M13 13h9v10h-9zM26 13h9v10h-9zM39 13h7c4 0 6 5 6 10H39z" fill={white} />
      <circle cx="18" cy="42" r="5" fill={colour} /><circle cx="46" cy="42" r="5" fill={colour} />
      <path d="M2 49h56v3.5H2zM8 52h4v5H8zM22 52h4v5h-4zM36 52h4v5h-4zM50 52h4v5h-4z" fill={colour} />
    </g>
  ),
  cattle: ({ colour }) => (
    <path fill={colour} transform="translate(5.5 9) scale(.82)" d="M4 18c1-3 4-5 7-5l-3-5 6 4 5-3-2 5c3 1 6 1 8-1 3-4 8-5 11-1 2 2 6 2 10 2 6 0 9 2 9 7l1 16-3 3-1-13-1 8c-1 3-2 4-2 8v11h-5l-1-14-3-3H26l-2 7 1 10h-5l-2-15c-3-3-4-6-5-10-3 0-7-1-9-3-1-3-1-5 0-8z" />
  ),
  deer: ({ colour }) => (
    <g transform="translate(5 9) scale(.86)">
      <path fill={colour} d="M43 8c3 0 7 3 9 6l-2 3-6 0-5 11c2 3 0 7-4 9l-13 5-4-1-9 4-6 11-3-1 5-13 10-7c0-6 5-10 12-11l8-5z" />
      <S colour={colour} w={3}><path d="M34 36 46 40 50 48M30 38 38 47 36 54M44 9 40 1M44 5 49 1M41 4 36 3" /></S>
    </g>
  ),
  horn: ({ colour }) => (
    <g>
      <path d="M2 17v26c5-7 12-9 20-9h16v-8H22c-8 0-15-2-20-9z" fill={colour} />
      <path d="M28 34v5c0 3 2 4 4 4h10c3 0 5-2 5-5v-4" fill="none" stroke={colour} strokeWidth="3.4" />
      <ellipse cx="49" cy="30" rx="10" ry="7.5" fill={colour} />
    </g>
  ),
  letter_p: ({ colour }) => <path fill={colour} fillRule="evenodd" d="M17 4h17c11 0 17 6 17 16s-6 16-17 16h-7v20H17zm10 9v14h6c5 0 8-2 8-7s-3-7-8-7z" />,
  u_turn: ({ colour }) => <Arrow colour={colour} w={9} d="M15 57V22C15 6 41 6 41 22V38" head="M27 36h28L41 56Z" />,
  overtake: ({ colour }) => (
    <g>
      <Arrow colour={colour} w={8} d="M15 56V22" head="M4 25h22L15 5Z" />
      <Arrow colour={colour} w={8} d="M41 56C54 44 54 32 45 22" head="M31 9 53 13 38 31Z" />
    </g>
  ),
  two_way_arrows: ({ colour }) => (
    <g><Arrow colour={colour} w={9} d="M17 56V24" head="M4 27h26L17 4Z" /><Arrow colour={colour} w={9} d="M43 4V36" head="M30 33h26L43 56Z" /></g>
  ),
  oncoming_priority: ({ colour, red }) => (
    <g><Arrow colour={red} w={9} d="M17 56V24" head="M4 27h26L17 4Z" /><Arrow colour={colour} w={9} d="M43 4V36" head="M30 33h26L43 56Z" /></g>
  ),
  arrow_left: ({ colour }) => <path d="M2 30 22 17v8l36-3v16l-36-3v8z" fill={colour} />,
  arrow_down_left: ({ colour }) => <g transform="rotate(-45 30 30)"><path d="M0 30 20 17v8l40-3v16l-40-3v8z" fill={colour} /></g>,
  hospital_bed: ({ colour, red, white }) => (
    <g>
      <path d="M34 2h20v20H34z" fill={red} /><path d="M39 6v12M49 6v12M39 12h10" stroke={white} strokeWidth="3" />
      <S colour={colour} w={3}><path d="M6 22V54M54 34V54M6 44H54M6 28H18V44" /><path d="M20 38h32" strokeWidth="6" /></S>
    </g>
  ),
  fuel_pump: ({ colour, white }) => (
    <g>
      <path d="M12 6h26v50H12z" fill={colour} /><path d="M17 12h16v13H17z" fill={white} /><path d="M8 54h34v4H8z" fill={colour} />
      <path d="M38 30h5v14c0 6 8 6 8 0V22l-7-8" fill="none" stroke={colour} strokeWidth="3.4" strokeLinejoin="round" />
    </g>
  ),
  bus_lane_board: ({ colour }) => (
    <g>
      <path d="M4 18h40v24H4z" fill={colour} /><path d="M54 6v48" stroke={colour} strokeWidth="6" />
      <g fill="#1d3f94"><path d="M8 22h7v8H8zM18 22h7v8h-7zM28 22h7v8h-7zM38 22h4v8h-4z" /></g>
      <circle cx="13" cy="43" r="4.6" fill={colour} stroke="#1d3f94" strokeWidth="1.6" /><circle cx="35" cy="43" r="4.6" fill={colour} stroke="#1d3f94" strokeWidth="1.6" />
    </g>
  ),
  block_ahead: ({ colour }) => <Block colour={colour} />,
  block_left: ({ colour }) => <Block colour={colour} turn={-90} />,
  block_right: ({ colour }) => <Block colour={colour} turn={90} />,
  block_keep_left: ({ colour }) => <Block colour={colour} turn={-145} />,
  block_split: ({ colour }) => <g><Block colour={colour} turn={-150} at="translate(-7 12) scale(.6)" /><Block colour={colour} turn={150} at="translate(31 12) scale(.6)" /></g>,
  block_turn_left: ({ colour }) => <Arrow colour={colour} w={12} d="M41 57V26H14" head="M4 26 21 9H34L17 26 34 43H21Z" />,
  block_turn_right: ({ colour }) => <Arrow colour={colour} w={12} d="M19 57V26H46" head="M56 26 39 9H26L43 26 26 43H39Z" />,
  no_turn_left: ({ colour }) => <Arrow colour={colour} w={9} d="M42 57V21H22" head="M2 21 23 7V35Z" />,
  no_turn_right: ({ colour }) => <Arrow colour={colour} w={9} d="M18 57V21H38" head="M58 21 37 7V35Z" />,
  two_cars: ({ colour }) => <g><CarFront colour={colour} x={2} /><CarFront colour={colour} x={32} /></g>,
  bend_left: ({ colour }) => <Arrow colour={colour} w={10} d="M42 58V44C42 33 35 30 24 26" head="M27 20.6 12 22 21 32Z" />,
  bend_right: ({ colour }) => <Arrow colour={colour} w={10} d="M18 58V44C18 33 25 30 36 26" head="M33 20.6 48 22 39 32Z" />,
  walker_lines: ({ colour }) => (
    <g><Walker colour={colour} x={30} y={3} k={1.1} /><path d="M10 49H50" stroke={colour} strokeWidth="1.8" strokeDasharray="4 2" /><path d="M2 58H58" stroke={colour} strokeWidth="1.8" strokeDasharray="4 2" /></g>
  ),
  children_pair: ({ colour }) => (
    <g><Walker colour={colour} x={17} y={16} k={1} /><Walker colour={colour} x={38} y={4} k={1.3} /><path d="M34 20H42L47 38H30Z" fill={colour} /><S colour={colour} w={3}><path d="M22 34 30 27" /></S></g>
  ),
  elders: ({ colour }) => <g><Elder colour={colour} x={20} /><Elder colour={colour} x={38} skirt /><S colour={colour} w={2.4}><path d="M43 20 50 30V56" /></S></g>,
  car_skid: ({ colour }) => (
    <g>
      <g transform="translate(6 -2) rotate(8 30 18)"><CarFront colour={colour} x={13} /></g>
      <S colour={colour} w={4}><path d="M22 46C36 42 46 48 32 52S24 58 44 58" /></S>
    </g>
  ),
  horse: ({ colour }) => <path fill={colour} transform="translate(9 13) scale(.72)" d="M2 40C4 34 3 28 7 24 11 20 17 21 22 21H33C38 20 40 14 43 9L45 4 48 8C52 10 55 14 58 19L55 23 49 20C48 25 48 29 45 33L52 41 48 49 44 47 46 42 38 37 35 44 38 53 33 54 30 44 31 37 20 36 16 42 20 53 15 54 10 42 11 33C9 31 9 29 8 28 7 33 6 38 2 40Z" />,
  steam_train: ({ colour }) => (
    <g transform="translate(3 4) scale(.9)" fill={colour}>
      <path fillRule="evenodd" d="M4 18H22V26H40V16H37V12H49V16H46V26H52C55 28 55 34 52 38V42H4ZM8 22V29H18V22Z" /><path d="M46 42 58 47V50H44Z" />
      <circle cx="12" cy="47" r="6" /><circle cx="27" cy="47" r="6" /><circle cx="41" cy="47" r="5" /><path d="M0 55H60V58H0Z" />
      <circle cx="34" cy="7" r="5.5" /><circle cx="24" cy="5" r="4.6" /><circle cx="43" cy="7" r="4" />
    </g>
  ),
  u_turn_arch: ({ colour }) => <path fill={colour} d="M11 57V26C11-2 49-2 49 26V47L42 57 35 47V26C35 14 25 14 25 26V57L18 50Z" />,
  bus_side: ({ colour }) => (
    <path fill={colour} fillRule="evenodd" d="M2 16C2 14 3 13 5 13H56C57 13 58 14 58 16V44H50A6 6 0 0 0 38 44H22A6 6 0 0 0 10 44H2ZM5 18V29H11V18ZM14 18V26H22V18ZM25 18V26H33V18ZM36 18V26H44V18ZM47 18V38H54V18ZM12 45A4 4 0 1 0 20 45 4 4 0 1 0 12 45ZM40 45A4 4 0 1 0 48 45 4 4 0 1 0 40 45Z" />
  ),
  bus_exit: ({ colour }) => (
    <g fill={colour}>
      <path fillRule="evenodd" d="M4 32C4 29 6 28 9 28H27C30 28 32 29 32 32L33 52H30V57H25V52H11V57H6V52H3ZM8 33V43H28V33ZM7 46V49H11V46ZM25 46V49H29V46Z" />
      <path d="M12 25C12 12 28 18 32 8" fill="none" stroke={colour} strokeWidth="7" /><path d="M23 9 38 1 41 15Z" />
      <path d="M40 22V58" stroke={colour} strokeWidth="1.8" strokeDasharray="5 3" /><path d="M45 40 50.5 26 56 40H53V58H48V40Z" />
    </g>
  ),
  sun: ({ colour, white }) => (
    <g>
      <path d="M1 36A29 29 0 0 1 59 36Z" fill={white} stroke="#161616" strokeWidth="2" /><path d="M13 36A17 17 0 0 1 47 36Z" fill={colour} stroke="#161616" strokeWidth="1.6" />
      <path d="M30 17V10M20 20 16 14M40 20 44 14M14 27 8 23M46 27 52 23M25 31C28 34 32 34 35 31" fill="none" stroke="#161616" strokeWidth="1.8" strokeLinecap="round" /><circle cx="25" cy="26" r="1.5" fill="#161616" /><circle cx="35" cy="26" r="1.5" fill="#161616" />
    </g>
  ),
  exclamation: ({ colour }) => <g fill={colour}><path d="M22 6C22-2 38-2 38 6L33 40H27Z" /><circle cx="30" cy="51" r="6.5" /></g>,
  walker_ms: ({ colour }) => (
    <g><Walker colour={colour} x={30} y={-1} k={1.28} /><path d="M-1 39H18M43 39H61M15 54H46" stroke={colour} strokeWidth="1.9" strokeDasharray="5 2.6" /></g>
  ),
  bend_left_ms: ({ colour }) => <path fill={colour} d="M46 57V31C46 19 38 13 27 13H19L11 18.8 19 24.6H26C32 24.6 34.6 27 34.6 33V57L40.3 51Z" />,
  bend_right_ms: ({ colour }) => <path fill={colour} d="M14 57V31C14 19 22 13 33 13H41L49 18.8 41 24.6H34C28 24.6 25.4 27 25.4 33V57L19.7 51Z" />,
  cow_ms: ({ colour }) => <path fill={colour} d="M5 21C6 18 9 17 14 17H36C41 17 43 15 47 14L44 9 49 12H53L58 8 56 14 60 20 58 23 52 22 48 28C47 32 45 34 43 35L44 51H40L38 38 35 38 35 51H31L30 36C25 38 20 38 17 35L15 41 16 51H12L10 41 8 33 7 25 6 35 3 38 4 25Z" />,
  deer_ms: ({ colour }) => (
    <g><path fill={colour} d="M8 32C9 28 14 27 20 27H31C36 26 38 23 39 17L42 14 40 11 45 13 50 11 49 14 54 18 53 20 47 21 46 28C45 33 43 36 41 38L42 57H39L37 41 34 40 35 57H32L30 39C26 39 22 38 19 37L16 43 14 49 15 57H12L10 48 12 39C9 38 8 35 8 32Z" />
      <S colour={colour} w={1.8}><path d="M43 13 39 6 35 4M40.5 8 42 2M48 13 51 6 56 4M50 8 48 2" /></S></g>
  ),
  slow_board_ms: ({ colour }) => (
    <g textAnchor="middle" fontWeight="700" fill={colour}>
      <path d="M5 57H95" stroke={colour} strokeWidth="2.4" /><text lang="ms" x="50" y="31" fontSize="13">KURANGKAN</text><text lang="ms" x="50" y="49" fontSize="13">LAJU</text><text lang="ms" x="50" y="79" fontSize="17">40 km/j</text>
    </g>
  ),
  children_lines: ({ colour }) => (
    <g><g transform="translate(4 -3) scale(.96)"><Walker colour={colour} x={18} y={3} k={1.24} /><Walker colour={colour} x={41} y={9} k={1.08} /><path d="M37 23H45L50 39H32Z" fill={colour} /></g>
      <path d="M-3 39H7M54 39H63M13 54H47" stroke={colour} strokeWidth="1.8" strokeDasharray="5 2.6" /></g>
  ),
  elephant: ({ colour }) => (
    <path fill={colour} d="M4 31C3 19 10 12 20 11 27 8 34 10 38 12 41 8 49 8 53 13 56 17 57 21 57 26 58 32 57 37 57 42 57 47 60 47 60 44L60 50C56 53 53 50 53 45L52 34C51 36 49 37 47 37L49 41 45 39C44 37 43 36 42 35L43 50H35L34 41C29 43 24 43 20 41L19 50H11L12 41C9 39 8 36 7 33L6 43 3 45Z" />
  ),
  tram: ({ colour, white }) => (
    <g fill={colour} transform="translate(-1 2) scale(1.04)">
      <path d="M2 42C3 33 8 26 14 24H57V42Z" /><path d="M7 33C9 30 12 28 15 27H18V33ZM22 28H29V34H22ZM32 28H39V34H32ZM42 28H48V40H42ZM50 28H55V34H50Z" fill={white} />
      <path d="M20 17H50V19H20Z" /><path d="M30 24 36 18 42 24" fill="none" stroke={colour} strokeWidth="1.6" /><path d="M0 46H60V49H0Z" /><path d="M10 42H20V45H10ZM40 42H50V45H40Z" />
    </g>
  ),
  hump: ({ colour }) => <path fill={colour} d="M2 38V34H8C16 22 44 22 52 34H58V38Z" />,
  roundabout_ring: ({ colour }) => {
    // Three bands running clockwise, each with a notched tail and a pointed front.
    const p = (deg: number, r: number) => { const a = (deg * Math.PI) / 180; return `${(30 + r * Math.sin(a)).toFixed(2)} ${(30 - r * Math.cos(a)).toFixed(2)}`; };
    return <g fill={colour}>{[-52, 68, 188].map((a) => <path key={a} d={`M${p(a, 28)}A28 28 0 0 1 ${p(a + 105, 28)}L${p(a + 118, 24)}L${p(a + 105, 20)}A20 20 0 0 0 ${p(a, 20)}L${p(a + 13, 24)}Z`} />)}</g>;
  },
  motorcycle_side: ({ colour }) => <Motorbike colour={colour} />,
  chevron_right: ({ colour }) => <path fill={colour} d="M2 2H30L54 30 30 58H2L26 30Z" />,
  rail_crossbuck_ms: ({ colour, red, white }) => {
    const board = (a: number, edge: boolean) => <path key={`${a}-${edge}`} d="M2 50 6 41H94L98 50 94 59H6Z" transform={`rotate(${a} 50 50)`} fill={white} stroke={edge ? red : white} strokeWidth={edge ? 5 : 1} strokeLinejoin="round" />;
    const inner = (a: number) => <path key={a} d="M6 50 8.4 44.4H91.6L94 50 91.6 55.6H8.4Z" transform={`rotate(${a} 50 50)`} fill={white} />;
    const word = (s: string, a: number, x: number, w: number) => <text lang="ms" transform={`rotate(${a} 50 50)`} x={x} y="52.8" textLength={w} textAnchor="start" fontSize="7.8" fontWeight="700" fill={colour}>{s}</text>;
    return <g>{[board(-26, true), board(26, true), inner(-26), inner(26)]}{word("LINTASAN", 26, 13, 74)}{word("KERETA", -26, 9.5, 31.5)}{word("API", -26, 66, 20)}</g>;
  },
  school_board_ms: ({ colour, red, white }) => (
    <g textAnchor="middle" fontWeight="700" fill={colour}>
      <path d="M29.5 19H70.5M29.5 76H70.5" stroke={colour} strokeWidth="2" /><path d="M29.6 77H70.4V95C70.4 96 69.6 96.4 69 96.4H31C30.4 96.4 29.6 96 29.6 95Z" fill={white} />
      <text lang="ms" x="50" y="14.6" fontSize="7.6">SEKOLAH</text><text lang="ms" x="50" y="29" fontSize="6.4">HAD LAJU</text>
      <circle cx="50" cy="48" r="14.4" fill={red} /><circle cx="50" cy="48" r="11" fill={white} /><text x="50" y="52.4" fontSize="12.4">30</text>
      <text lang="ms" x="50" y="85" fontSize="4">6.30 pg - 7.30 pg</text><text lang="ms" x="50" y="92.4" fontSize="4">6.30 ptg - 7.30 ptg</text>
    </g>
  ),
  camera_board_ms: ({ colour, red, white }) => (
    <g textAnchor="middle" fontWeight="700" fill={colour}>
      <rect x="27.6" y="15" width="44.8" height="23" rx="2.6" fill={white} stroke={colour} strokeWidth=".5" />
      <path d="M38.6 17.6 47.6 26.6 38.6 35.6 29.6 26.6Z" fill={white} stroke={colour} strokeWidth="1" /><path d="M36.6 20.6H40.6V23.6H36.6Z" fill="none" stroke={colour} strokeWidth=".9" /><path d="M34 26H37V24.4H40.2V26H43.2V31H34Z" />
      <circle cx="61" cy="26.5" r="8.6" fill={red} /><circle cx="61" cy="26.5" r="6.4" fill={white} /><text x="61" y="29.2" fontSize="7.4">50</text>
      <text lang="ms" x="50" y="54" fontSize="9.4">ZON</text><text lang="ms" x="50" y="71" fontSize="9.4">OPERASI</text><text lang="ms" x="50" y="88" fontSize="9.4">KAMERA</text>
    </g>
  ),
  oku_parking_ms: ({ colour }) => (
    <g fill={colour}>
      <path fillRule="evenodd" d="M40 9H52C58 9 61.5 12.4 61.5 18S58 27 52 27H47V37H40ZM47 14.4V21.6H51C53.4 21.6 54.6 20.4 54.6 18S53.4 14.4 51 14.4Z" />
      <rect x="31" y="42" width="38" height="36" rx="2" fill="none" stroke={colour} strokeWidth="1.8" /><g transform="translate(35 45) scale(.5)"><WheelchairArt colour={colour} /></g>
      <text lang="ms" x="50" y="90.4" textAnchor="middle" fontWeight="700" fontSize="7.6">PEMANDU OKU</text>
    </g>
  ),
  no_entry_bar: ({ colour }) => <path d="M-6 21h72v18H-6z" fill={colour} />,
  ...australiaArt, ...unitedStatesArt, ...europeArt, ...indiaArt,
};

/** Symbols that fill a whole board and are drawn in the 100 x 100 sign box. */
export const fullBoard = new Set<PictogramName>(["slow_board_ms", "rail_crossbuck_ms", "school_board_ms", "camera_board_ms", "oku_parking_ms", ...australiaBoards, ...unitedStatesBoards, ...europeBoards, ...indiaBoards]);
