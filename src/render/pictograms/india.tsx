import type { AuProps } from "./australia";

/** Redrawn from the plates of IRC:67-2012: figs 14.33, 14.35, 15.15, 15.16, 15.23 and 15.27. */
const arc = (from: number, to: number, r = 21, w = 11) => {
  const p = (deg: number, q: number) => `${(30 + q * Math.sin((deg * Math.PI) / 180)).toFixed(2)} ${(30 - q * Math.cos((deg * Math.PI) / 180)).toFixed(2)}`;
  const o = r + w / 2, i = r - w / 2;
  return `M${p(from, o)}A${o} ${o} 0 0 1 ${p(to, o)}L${p(to, i)}A${i} ${i} 0 0 0 ${p(from, i)}Z`;
};
export const indiaArt = {
  height_in: ({ colour }: AuProps) => <g fill={colour}><path d="M42 14H58L50 26ZM42 86H58L50 74Z" /><text x="44" y="61" textAnchor="middle" fontSize="33" fontWeight="700">3.5</text><text x="76" y="61" textAnchor="middle" fontSize="17" fontWeight="700">m</text></g>,
  load_in: ({ colour }: AuProps) => <g fill={colour} fontWeight="700" textAnchor="middle"><text x="42" y="68" fontSize="52">5</text><text x="67" y="49" fontSize="25">T</text></g>,
  roundabout_in: ({ colour }: AuProps) => <g fill={colour}><path d={arc(-110, -8)} /><path d={arc(8, 110)} /><path d={arc(130, 230)} /></g>,
  lights_in: ({ colour, red, c }: AuProps) => <g><rect x="18" y="-6" width="24" height="66" rx="12" fill={colour} />{[red, c("markYellow"), c("signGreen")].map((f, i) => <circle key={f} cx="30" cy={6 + i * 21} r="8.6" fill={f} stroke="#fff" strokeWidth="1.2" />)}</g>,
  narrow_in: ({ colour }: AuProps) => <path d="M10 60V44L20 26V4H28V28L20 46V60ZM50 60V44L40 26V4H32V28L40 46V60Z" fill={colour} />,
  steep_in: ({ colour, white }: AuProps) => <g><path d="M-4 24 64 60H-4Z" fill={colour} /><g transform="translate(30 32) rotate(27.900)"><path d="M-20 0V-8C-19 -11 -14 -12 -10 -12L-5 -20H8L14 -12C19 -11 21 -9 21 -6V0Z" fill={colour} /><path d="M-6 -12-3 -17H1V-12ZM4 -12V-17H7L10 -12Z" fill={white} />{[-11, 12].map((x) => <circle key={x} cx={x} cy="0" r="4.600" fill={colour} stroke={white} strokeWidth="1.600" />)}</g></g>,
};
export const indiaBoards = ["height_in", "load_in"] as const;
