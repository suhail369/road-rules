import type { VehicleKind } from "../content/schema";
import { FOCUS_BODY, INK, OTHER_BODY } from "./shared";

const GLASS = "#3b3f46";

/** Top-down road user, centred on (0,0) and facing up. "focus" marks the one the card is about. */
export function Vehicle({ kind, x, y, rotate = 0, focus = false, flashing = false, stopArm = false, k = 1 }: { kind: VehicleKind; x: number; y: number; rotate?: number; focus?: boolean; flashing?: boolean; stopArm?: boolean; k?: number }) {
  const body = focus ? FOCUS_BODY : stopArm ? "#ffc21a" : OTHER_BODY;
  const st = { stroke: INK, strokeWidth: 1.2 };
  let art;
  switch (kind) {
    case "bus":
      art = <g><rect x="-11" y="-29" width="22" height="58" rx="3.5" fill={body} {...st} /><rect x="-9" y="-27" width="18" height="6" rx="1.5" fill={GLASS} /><path d="M-6 -14H6M-6 0H6M-6 14H6" stroke={INK} strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />{flashing && <path d="M-9 33V39M9 33V39M-14 31-18 35M14 31 18 35" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />}{stopArm && <><path d="M-11 -12H-17" stroke={INK} strokeWidth="2.4" /><path d="M-27 -15.3-24.3 -18H-19.7L-17 -15.3V-10.7L-19.7 -8H-24.3L-27 -10.7Z" fill="#c1301c" stroke="#ffffff" strokeWidth="1.4" /><path d="M-9 -33-11 -37M9 -33 11 -37M-9 33-11 37M9 33 11 37" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" /></>}</g>;
      break;
    case "motorcycle":
      art = <g><rect x="-2" y="-14" width="4" height="28" rx="2" fill={INK} /><path d="M-7 -7H7" stroke={INK} strokeWidth="2.2" strokeLinecap="round" /><ellipse cx="0" cy="2" rx="6" ry="4.4" fill={body} {...st} /><circle cx="0" cy="0" r="3.6" fill={focus ? "#ffffff" : INK} stroke={INK} /></g>;
      break;
    case "bicycle":
      art = <g><path d="M0 -13V-4M0 5V13" stroke={INK} strokeWidth="2.4" strokeLinecap="round" /><path d="M-6 -6H6" stroke={INK} strokeWidth="1.8" strokeLinecap="round" /><ellipse cx="0" cy="2" rx="5.6" ry="3.8" fill={body} {...st} /><circle cx="0" cy="0" r="3" fill={INK} /></g>;
      break;
    case "auto":
      art = <g><path d="M-8 14V-4C-8 -11 -4 -15 0 -15S8 -11 8 -4V14Z" fill={body} {...st} /><path d="M-5 -5C-4 -9 -2 -11 0 -11S4 -9 5 -5Z" fill={GLASS} /><path d="M-5 2H5M-5 8H5" stroke={INK} strokeOpacity=".45" strokeWidth="1.6" /></g>;
      break;
    case "ambulance":
      art = <g><rect x="-10" y="-23" width="20" height="46" rx="4" fill="#ffffff" {...st} /><path d="M-7 -13 -5.5 -18H5.5L7 -13Z" fill={GLASS} /><path d="M-8 -10H-1V-7H-8ZM1 -10H8V-7H1Z" fill={INK} /><path d="M-2.4 0H2.4V4.6H7V9.4H2.4V14H-2.4V9.4H-7V4.6H-2.4Z" fill={FOCUS_BODY} /><path d="M-14 -14-19 -17M-14 -8H-20M14 -14 19 -17M14 -8H20" stroke={INK} strokeWidth="1.8" strokeLinecap="round" /></g>;
      break;
    case "pedestrian":
      art = <g><ellipse cx="0" cy="0" rx="7.6" ry="4.2" fill={body} {...st} /><circle cx="0" cy="-.6" r="3.7" fill={INK} /></g>;
      break;
    default:
      art = <g><rect x="-10" y="-19" width="20" height="38" rx="5.5" fill={body} {...st} /><path d="M-7 -6 -5.6 -11.5H5.6L7 -6Z" fill={GLASS} /><path d="M-6.6 9.5-5.6 13H5.6L6.6 9.5Z" fill={GLASS} /><rect x="-7" y="-4.6" width="14" height="12.6" rx="2" fill="#ffffff" fillOpacity={focus ? 0.16 : 0.5} /></g>;
  }
  return <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${k})`}>{art}</g>;
}
