import type { ReactNode } from "react";
import type { PictogramName } from "../../content/schema";

interface P { colour: string; red: string; white: string }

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
  no_entry_bar: ({ colour }) => <path d="M-6 21h72v18H-6z" fill={colour} />,
};
