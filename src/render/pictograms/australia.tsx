import type { ReactNode } from "react";
import type { ColourToken } from "../../content/schema";

/**
 * Australian sign art, drawn after the pictures in the Australian Road Rules (Schedules 2 and 3)
 * and the NSW Road User Handbook. Names in `australiaBoards` use the whole 100 x 100 sign box;
 * the others use the 60 x 60 symbol box of a diamond or circle.
 */
export interface AuProps { colour: string; red: string; white: string; c: (name: ColourToken) => string }

export const Line = ({ d, colour, w }: { d: string; colour: string; w: number }) => <path d={d} fill="none" stroke={colour} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;

/** A word squeezed or stretched to an exact width, so it always fits its board. */
export const Word = ({ x = 50, y, size, w, fill, children }: { x?: number; y: number; size: number; w: number; fill?: string; children: string }) => (
  <text lang="en" x={x} y={y} fontSize={size} fontWeight="700" textAnchor="middle" textLength={w} lengthAdjust="spacingAndGlyphs" fill={fill}>{children}</text>
);
const Ring = ({ x = 50, y, r, n, p }: { x?: number; y: number; r: number; n: string; p: AuProps }) => (
  <g><circle cx={x} cy={y} r={r} fill={p.red} /><circle cx={x} cy={y} r={r * 0.82} fill={p.white} /><Word x={x} y={y + r * 0.35} size={r} w={r * 1.12} fill={p.colour}>{n}</Word></g>
);
/** Crossed-out letter with an arrow showing which side of the post it covers. */
const Kerb = ({ letter, left, p }: { letter: ReactNode; left: boolean; p: AuProps }) => (
  <g>
    <circle cx="50" cy="40" r="18" fill={p.red} /><circle cx="50" cy="40" r="14.4" fill={p.white} />{letter}
    <path d="M38.6 51.4 61.4 28.6" stroke={p.red} strokeWidth="3.6" />
    <path d="M38 82H62" stroke={p.red} strokeWidth="3.6" /><path d={left ? "M41 75.5 32 82 41 88.5Z" : "M59 75.5 68 82 59 88.5Z"} fill={p.red} />
  </g>
);
const Legs = ({ colour }: { colour: string }) => (
  <g fill={colour}>
    <path d="M18 8 29.5 5 32 10 18.5 43 6 38.5ZM31 5 42 8 54 38.5 41.5 43 30.5 16Z" />
    <path d="M5 41.5 17.5 46 16.5 50.5C12 50 9 53 4 51.5L0 48.5ZM42.5 46 55 41.5 60 48.5 56 52 43 50.5Z" />
  </g>
);
const Person = ({ colour, x, y, k, skirt }: { colour: string; x: number; y: number; k: number; skirt?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} fill={colour}>
    <circle cx="1" cy="4.6" r="4.6" />
    {skirt ? <path d="M-3.4 10H4.4L8 26H-7Z" /> : <path d="M-4 10H5L4 25H-4Z" />}
    <Line colour={colour} w={4} d="M2.5 24 6 32 11 39M-1.5 24-4 32-10 38M10.5 39.4H13.5" />
  </g>
);
const BusSide = ({ colour, white }: { colour: string; white: string }) => (
  <g>
    <path d="M24 26C24 22.6 25.4 21 28 21H71C74 21 75 22 75.4 25L76.4 41H24Z" fill={colour} />
    <path d="M27 25H34V32H27ZM36 25H43V32H36ZM45 25H52V32H45ZM54 25H61V32H54ZM64 25H72L73 34H64Z" fill={white} />
    <circle cx="35" cy="42" r="5" fill={colour} stroke={white} strokeWidth="1.4" /><circle cx="65" cy="42" r="5" fill={colour} stroke={white} strokeWidth="1.4" />
  </g>
);
const transit = (n: string) => (p: AuProps) => (
  <g fill={p.colour}>
    <Word y={20} size={13} w={50}>TRANSIT</Word><Word y={36} size={13} w={34}>LANE</Word>
    <path d="M30 46Q50 42 70 46Q74 59 70 72Q50 76 30 72Q26 59 30 46Z" fill={p.red} /><Word y={69} size={28} w={29} fill={p.white}>{n}</Word>
  </g>
);
const only = (d: string, head: string) => (p: AuProps) => (
  <g fill={p.colour}><path d={d} fill="none" stroke={p.colour} strokeWidth="9" /><path d={head} /><Word y={88} size={17} w={46}>ONLY</Word></g>
);
const keep = (side: string, d: string, head: string) => (p: AuProps) => (
  <g fill={p.colour}><Word y={22} size={17} w={42}>KEEP</Word><Word y={41} size={17} w={side === "LEFT" ? 40 : 50}>{side}</Word><path d={d} fill="none" stroke={p.colour} strokeWidth="9" /><path d={head} /></g>
);

const symbols = {
  no_left_au: ({ colour }: AuProps) => <g fill={colour}><path d="M43 58V31Q43 20 32 20H22" fill="none" stroke={colour} strokeWidth="9.5" /><path d="M1 20 23 5V35Z" /></g>,
  no_right_au: ({ colour }: AuProps) => <g fill={colour}><path d="M17 58V31Q17 20 28 20H38" fill="none" stroke={colour} strokeWidth="9.5" /><path d="M59 20 37 5V35Z" /></g>,
  no_u_turn_au: ({ colour }: AuProps) => <g fill={colour}><path d="M16 57V23C16 5 43 5 43 23V38" fill="none" stroke={colour} strokeWidth="9.5" /><path d="M43 57 30 36H56Z" /></g>,
  curve_right_au: ({ colour }: AuProps) => <g fill={colour}><path d="M16 58C16 38 23 26 38 21" fill="none" stroke={colour} strokeWidth="11" /><path d="M31 5 59 13 41 37Z" /></g>,
  turn_right_au: ({ colour }: AuProps) => <g fill={colour}><path d="M15 57V23H37" fill="none" stroke={colour} strokeWidth="11" /><path d="M35 8 60 23 35 38Z" /></g>,
  crossing_legs_au: ({ colour }: AuProps) => <g transform="translate(-4 -1) scale(1.13)"><Legs colour={colour} /></g>,
  crossing_ahead_au: ({ colour }: AuProps) => (
    <g fill={colour}><path d="M30-6 43 6H34V14H26V6H17Z" /><circle cx="30" cy="39" r="19.4" fill="none" stroke={colour} strokeWidth="1.8" /><g transform="translate(16.5 26.5) scale(.45)"><Legs colour={colour} /></g></g>
  ),
  children_au: ({ colour }: AuProps) => (
    <g><Person colour={colour} x={14} y={21} k={0.86} /><Person colour={colour} x={39} y={3} k={1.3} skirt /><Line colour={colour} w={3.6} d="M16 32 25 36 35 20M44 19 50 25 58 23M10 32 4 40" /></g>
  ),
  skid_au: ({ colour, c }: AuProps) => (
    <g>
      <g transform="translate(31 16) rotate(16)"><path d="M-19 14V2C-19-1-17-2-14-3L-10-14C-9-16-8-17-6-17H6C8-17 9-16 10-14L14-3C17-2 19-1 19 2V14H13V9H-13V14Z" fill={colour} /><path d="M-9-4-6.4-12.6H6.4L9-4Z" fill={c("signYellow")} /></g>
      <Line colour={colour} w={3} d="M3 36C14 30 24 36 13 41S16 54 28 49M22 34C34 38 44 36 36 43S40 48 54 45M44 58 54 45" />
    </g>
  ),
  hump_au: ({ colour }: AuProps) => <path fill={colour} d="M0 42V34H11C13 9 47 9 49 34H60V42Z" />,
  kangaroo_au: ({ colour }: AuProps) => (
    <path fill={colour} d="M-3 25C4 30 12 28 18 20C24 10 34 6 42 11L48 15 47 7 50.5 12.5 53 7.5 54 14.5C58 16.5 60.5 19 61 21.5L58.5 23.5 51 22.5C49 26 46 28 43 29L46.5 37 44 41 42.6 40.6 43 37 37.5 30.5C36.5 34 34 37.5 30.5 40L26.5 52.5 40 55.5 39.4 58.4 22.6 56.4 21.6 53 24 41.5C19 40 17 36.5 17.5 31.5C10 35.5 1 33 -3 25Z" />
  ),
  stock_au: ({ colour }: AuProps) => (
    <g fill={colour}>
      <path d="M0 18C2 14 5 14 9 14H26C29 14 31 11 33 9L32 5 36 7H39L43 4 42 9 45 14 43 17 38 17C36 22 34 26 31 29L32 45H28L26 32 21 31C16 33 12 32 9 30L8 35 9 45H5L3 34 3.4 25 3 21 1.6 34H0Z" />
      <path d="M36 33C37 29 41 28 45 28H52L55 25 59 27 60 31 56 32 54 38 54.4 46H51.8L51 40H43L42 46H39.4L39 39C36.6 38 35.6 36 36 33Z" />
    </g>
  ),
  rail_lights_au: ({ colour }: AuProps) => (
    <g><path d="M7 6 53 28M53 6 7 28" stroke={colour} strokeWidth="7" /><path d="M30 18V62M14 40H46" stroke={colour} strokeWidth="3.4" /><circle cx="15" cy="42" r="7.6" fill={colour} /><circle cx="45" cy="42" r="7.6" fill={colour} /></g>
  ),
  rail_ahead_au: ({ colour }: AuProps) => (
    <g fill={colour}><path d="M24-4H36V17H24ZM24 43H36V64H24Z" /><path d="M1 22H59V25.4H1ZM1 34.6H59V38H1Z" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={3 + i * 6.4} y="19.4" width="2.8" height="21.2" />)}</g>
  ),
};

const boards = {
  no_entry_au: ({ white }: AuProps) => <g fill={white}><Word y={33} size={20} w={27}>NO</Word><rect x="11" y="40" width="78" height="20" /><Word y={81} size={18} w={50}>ENTRY</Word></g>,
  limit_board_au: (p: AuProps) => <Ring y={50} r={31} n="50" p={p} />,
  no_stopping_au: (p: AuProps) => <Kerb p={p} left={false} letter={<Word y={48.6} size={24} w={14} fill={p.colour}>S</Word>} />,
  no_parking_au: (p: AuProps) => <Kerb p={p} left letter={<Word y={48.6} size={24} w={14} fill={p.colour}>P</Word>} />,
  clearway_au: ({ colour, red, white }: AuProps) => (
    <g fill={colour}>
      <Word y={18} size={11} w={53}>CLEARWAY</Word><path d="M39 26Q50 23 61 26Q64 40 61 54Q50 57 39 54Q36 40 39 26Z" fill={red} /><Word y={50} size={27} w={17} fill={white}>C</Word>
      <g fill="none" stroke={colour} strokeWidth=".9" strokeDasharray="2 1.6"><path d="M27 62H45V74H27ZM55 62H73V74H55ZM27 78H45V90H27ZM55 78H73V90H55Z" /></g><path d="M47.6 68H52.4M47.6 84H52.4" stroke={colour} strokeWidth="1.8" />
    </g>
  ),
  one_way_au: ({ colour }: AuProps) => <g fill={colour}><Word y={27} size={22} w={42}>ONE</Word><Word y={51} size={22} w={46}>WAY</Word><path d="M40 73H74" stroke={colour} strokeWidth="8.4" /><path d="M42 60 24 73 42 86Z" /></g>,
  u_turn_ok_au: ({ colour }: AuProps) => <g fill={colour}><Word y={53} size={50} w={31}>U</Word><Word y={71} size={15} w={35}>TURN</Word><Word y={86} size={12} w={52}>PERMITTED</Word></g>,
  roadwork_ahead_au: ({ colour }: AuProps) => <g fill={colour}><Word y={48} size={18} w={80}>ROADWORK</Word><Word y={67} size={18} w={50}>AHEAD</Word></g>,
  left_only_au: only("M65 66C65 44 57 34 44 30", "M50 14 25 22 42 44Z"),
  ahead_only_au: only("M50 68V30", "M35 34 50 9 65 34Z"),
  keep_left_au: keep("LEFT", "M72 52 44 77", "M26 91 33 62 54 86Z"),
  keep_right_au: keep("RIGHT", "M28 52 56 77", "M74 91 67 62 46 86Z"),
  hook_turn_au: ({ colour }: AuProps) => (
    <g fill={colour}>
      <path d="M20 5H34V19H20ZM66 5H80V19H66ZM20 42H34V61H20ZM66 42H80V61H66ZM20 61H80V64H20Z" /><path d="M43 61V30H59" fill="none" stroke={colour} strokeWidth="9" /><path d="M57 18 76 30 57 42Z" />
      <Word y={74} size={9} w={51}>RIGHT TURN</Word><Word y={83.6} size={9} w={46}>FROM LEFT</Word><Word y={93} size={9} w={22}>ONLY</Word>
    </g>
  ),
  bus_lane_au: ({ colour, white }: AuProps) => <g fill={colour}><g transform="translate(-2 -2) scale(1.04)"><BusSide colour={colour} white={white} /></g><Word y={80} size={24} w={50}>LANE</Word></g>,
  bus_only_au: ({ colour, red, white }: AuProps) => <g><BusSide colour={colour} white={white} /><rect x="23" y="59" width="54" height="29" rx="4" fill={red} /><Word y={81} size={21} w={45} fill={white}>ONLY</Word></g>,
  transit_t2_au: transit("T2"),
  transit_t3_au: transit("T3"),
  shared_zone_au: (p: AuProps) => (
    <g fill={p.colour}>
      <Ring y={23} r={16} n="10" p={p} /><Word y={52} size={10.5} w={44}>SHARED</Word><Word y={63} size={10.5} w={32}>ZONE</Word>
      <Person colour={p.colour} x={31} y={67} k={0.64} /><Line colour={p.colour} w={2.4} d="M33 75 38 80M30 75 25.5 80" />
      <path d="M46 91V80C46 78 47 77.4 49 77L52 70C52.6 69 53.4 68.6 54.6 68.6H67.4C68.6 68.6 69.4 69 70 70L73 77C75 77.4 76 78 76 80V91H71V88H51V91Z" /><path d="M52.4 77 54.8 71.4H67.2L69.6 77Z" fill={p.white} /><circle cx="51" cy="82.6" r="1.9" fill={p.white} /><circle cx="71" cy="82.6" r="1.9" fill={p.white} />
    </g>
  ),
  school_zone_au: (p: AuProps) => (
    <g fill={p.colour}>
      <rect x="23" y="1" width="54" height="64" rx="4" fill={p.white} stroke={p.c("kerb")} strokeWidth="1.2" /><Ring y={33} r={24} n="40" p={p} />
      <rect x="23" y="68" width="54" height="31" rx="4" fill={p.white} /><rect x="24.6" y="69.6" width="50.8" height="27.8" rx="3" fill="none" stroke={p.colour} strokeWidth="2.2" /><Word y={82} size={10} w={38}>SCHOOL</Word><Word y={93} size={10} w={27}>ZONE</Word>
    </g>
  ),
  school_board_au: (p: AuProps) => (
    <g fill={p.colour}>
      <path d="M3 41V18Q3 15 6 15H94Q97 15 97 18V41Z" fill={p.red} /><path d="M3 41H97M45 41V84" stroke={p.colour} strokeWidth="1.8" />
      <Word y={27} size={12} w={48}>SCHOOL</Word><Word y={38.6} size={12} w={33}>ZONE</Word>
      <Word x={24} y={53} size={10} w={36}>8-9.30 AM</Word><Word x={24} y={65} size={10} w={36}>2.30-4 PM</Word><Word x={24} y={74} size={6.6} w={27}>SCHOOL</Word><Word x={24} y={81} size={6.6} w={18}>DAYS</Word>
      <Ring x={71} y={62.6} r={19} n="40" p={p} />
    </g>
  ),
  crossbuck_au: ({ colour, white }: AuProps) => {
    const arm = (a: number) => <g key={a} transform={`rotate(${a} 50 50)`}><rect x="0" y="40.6" width="100" height="18.8" rx="1" fill={colour} /><rect x="1" y="41.6" width="98" height="16.8" fill={white} /></g>;
    return (
      <g fill={colour}>
        {arm(31)}{arm(-31)}
        <g transform="rotate(31 50 50)"><Word x={20} y={54.6} size={13} w={31}>RAIL</Word><Word x={81} y={54.6} size={13} w={29}>WAY</Word></g>
        <g transform="rotate(-31 50 50)"><Word y={54.6} size={13} w={86}>CROSSING</Word></g>
      </g>
    );
  },
  road_worker_au: ({ colour }: AuProps) => (
    <g fill={colour}>
      <circle cx="47" cy="25" r="5.6" /><path d="M35 33C39 29 45 31 47 35L41 55 28 52Z" />
      <Line colour={colour} w={6.6} d="M31 53 21 65 18 79M37 53 41 65 39 79" /><Line colour={colour} w={4.6} d="M44 36 52 46 45 54" /><Line colour={colour} w={2.4} d="M30 39 63 70" />
      <path d="M46 82C50 75 55 74 58 68 62 62 70 60 76 65 82 68 86 76 91 82ZM14 79H22V82H14ZM36 79H44V82H36Z" />
    </g>
  ),
  accessible_au: ({ white, c }: AuProps) => {
    const green = c("signGreen"), blue = c("signBlue");
    return (
      <g>
        <Word y={29} size={33} w={20} fill={green}>P</Word><rect x="36" y="34" width="28" height="28" fill={blue} />
        <g transform="translate(38.6 36) scale(.4)"><circle cx="25" cy="6" r="5.4" fill={white} /><Line colour={white} w={5} d="M25 14V34H42L48 51 55 48M25 22H40" /><Line colour={white} w={4.6} d="M20 26A16 16 0 1 0 41 45" /></g>
        <Word y={74} size={11} w={29} fill={blue}>ONLY</Word><path d="M40 86H68" stroke={green} strokeWidth="4.4" /><path d="M42 78.6 30 86 42 93.4Z" fill={green} />
      </g>
    );
  },
  info_i_au: ({ c }: AuProps) => <g fill={c("signYellow")}><circle cx="55" cy="24" r="8" /><path d="M36 42H60L52 74C51 78 54 78 59 74L60 78C54 85 48 88 43 87 38 86 37 82 38 77L44 52C45 48 42 47 36 47Z" /></g>,
};

export const australiaArt = { ...symbols, ...boards };
export const australiaBoards = Object.keys(boards) as (keyof typeof boards)[];
