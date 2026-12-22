import type { ReactNode } from "react";
import type { SceneSpec } from "../content/schema";
import { DrivingGear } from "./Gear";
import { CentreLine, FOCUS_BODY, INK, OVERLAY, Route, useTokens } from "./shared";
import { Vehicle } from "./Vehicle";

type Lamp = NonNullable<SceneSpec["signals"]>[number];

export function SignalHead({ lamp, x, y, k = 1 }: { lamp: Lamp; x: number; y: number; k?: number }) {
  const turn = lamp.lamp.endsWith("arrow_left") ? 0 : 180;
  const arrow = lamp.lamp.includes("arrow");
  const lit = lamp.lamp === "bus_b" || lamp.lamp.startsWith("red") ? 0 : lamp.lamp.startsWith("amber") ? 1 : 2;
  const colours = ["#e0212f", "#f5a800", "#1fa35b"];
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x="-17" y="-50" width="34" height="100" rx="8" fill="#1d1d20" /><rect x="-3" y="50" width="6" height="22" fill="#77777b" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${-32 + i * 32})`}>
          <circle r="12.5" fill={lamp.lamp === "red_amber" ? (i < 2 ? colours[i] : "#3a3a3f") : i === lit ? (arrow ? "#0c0c0d" : colours[i]) : "#3a3a3f"} />
          {i === lit && arrow && <path d="M-9 0 0 -8V-3H9V3H0V8Z" transform={`rotate(${turn})`} fill={colours[i]} />}
          {i === lit && lamp.flashing && <path d="M17 -10 24 -14M19 0H27M17 10 24 14M-17 -10-24 -14M-19 0H-27M-17 10-24 14" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />}
        </g>
      ))}
      {lamp.lamp === "bus_b" && <g transform="translate(35 -32)"><rect x="-18" y="-17" width="34" height="34" rx="8" fill="#1d1d20" /><circle r="12.5" fill="#0c0c0d" /><path d="M-6 -9H2C8 -9 8 -1 3 -.6 9 0 9 9 2 9H-6ZM-2 -5.6V-2H1C4 -2 4 -5.6 1 -5.6ZM-2 1.4V5.6H1.6C5 5.6 5 1.4 1.6 1.4Z" fillRule="evenodd" fill={colours[2]} /></g>}
    </g>
  );
}

export function RoundaboutBase() {
  const { c } = useTokens();
  return (
    <g>
      <rect width="240" height="180" fill={c("verge")} />
      <path d="M94 0H146V180H94ZM0 64H240V116H0Z" fill={c("asphalt")} /><circle cx="120" cy="90" r="66" fill={c("asphalt")} />
      <CentreLine d="M120 0V22M120 158V180M0 90H52M188 90H240" w={2.6} />
      <circle cx="120" cy="90" r="24" fill={c("verge")} stroke={c("kerb")} strokeWidth="4" />
    </g>
  );
}

export function Scene({ spec }: { spec: SceneSpec }) {
  const { c, mx, centre, right } = useTokens();
  const white = c("markWhite");
  const zebra = (x: number, y: number, w: number) => Array.from({ length: Math.floor(w / 9) }, (_, i) => <rect key={i} x={x + i * 9} y={y} width="4.6" height="16" fill={c(spec.crossingColour ?? "markWhite")} />);
  let base: ReactNode = null;
  switch (spec.layout) {
    case "straight":
      base = (<><rect width="240" height="180" fill={c("footpath")} /><rect x="50" width="140" height="180" fill={c("asphalt")} />
        <path d="M50 0V180M190 0V180" stroke={c("kerb")} strokeWidth="5" />
        {spec.crossing ? <><CentreLine d="M120 0V56M120 116V180" w={3} /><g>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={56 + i * 16.6} y="68" width="8.3" height="34" fill={c(spec.crossingColour ?? "markWhite")} />)}</g><path d={`M${mx(54, 64)} 116h64M${mx(122, 64)} 56h64`} stroke={white} strokeWidth="4.4" /></>
          : <path d="M120 0V180" stroke={centre} strokeWidth="3" strokeDasharray="22 11" />}</>);
      break;
    case "crossroads":
      base = (<><rect width="240" height="180" fill={c("verge")} /><path d="M84 0H156V180H84ZM0 54H240V126H0Z" fill={c("asphalt")} />
        <path d={`M120 0V40M120 ${right && spec.crossing ? 156 : 140}V180M0 90H70M170 90H240`} stroke={centre} strokeWidth="2.6" strokeDasharray="11 6" />
        {spec.crossing && <>{zebra(87, 132, 68)}<path d={`M${mx(86, 33)} 154h33`} stroke={white} strokeWidth="4" /></>}</>);
      break;
    case "side_road":
      base = (<><rect width="240" height="180" fill={c("verge")} /><path d="M0 34H240V122H0ZM78 122H132V180H78Z" fill={c("asphalt")} />
        <path d="M0 78H240" stroke={centre} strokeWidth="2.6" strokeDasharray="11 6" /><CentreLine d="M105 136V180" w={2} />
        {spec.giveWayRows !== 0 && <path d={spec.giveWayRows === 1 ? "M80 128H104" : "M80 125H104M80 131H104"} stroke={white} strokeWidth="2.6" strokeDasharray="6 3" />}</>);
      break;
    case "divider_gap":
      base = (<><rect width="240" height="180" fill={c("footpath")} /><rect x="36" width="168" height="180" fill={c("asphalt")} /><path d="M36 0V180M204 0V180" stroke={c("kerb")} strokeWidth="5" />
        <path d="M112 0H128V28C128 36 112 36 112 28ZM112 180V100C112 92 128 92 128 100V180Z" fill={c("verge")} stroke={c("kerb")} strokeWidth="3" /></>);
      break;
    case "roundabout": base = <RoundaboutBase />; break;
    case "level_crossing":
      base = (<><rect width="240" height="180" fill={c("verge")} /><rect x="76" width="88" height="180" fill={c("asphalt")} /><CentreLine d="M120 0V40M120 124V180" w={3} />
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={4 + i * 15.5} y="50" width="6" height="42" fill="#8a7d70" />)}
        <path d="M0 58H240M0 84H240" stroke="#2f2f33" strokeWidth="4" />
        <path d={`M${mx(66, 56)} 108h56`} stroke="#ffffff" strokeWidth="6" /><path d={`M${mx(66, 56)} 108h56`} stroke={spec.boomColour ? c(spec.boomColour) : INK} strokeWidth="6" strokeDasharray="9 9" /><rect x={mx(58, 11)} y="101" width="11" height="14" rx="2" fill={INK} /></>);
      break;
    case "hill":
      base = (<><rect width="240" height="180" fill={c("verge")} /><path d="M0 180V152L240 48V180Z" fill="#b9beb2" /><path d="M0 152 240 48" stroke={c("asphalt")} strokeWidth="9" />
        <SideCar x={66} y={112} rotate={-23.4} focus /><SideCar x={176} y={64.5} rotate={-23.4} flip /></>);
      break;
    case "signals": base = <rect width="240" height="180" fill="#f1f3f4" />; break;
    case "gear": base = <rect width="240" height="180" fill="#f1f3f4" />; break;
  }
  const heads = spec.signals ?? [];
  return (
    <g>
      {base}
      {spec.layout === "gear" && spec.gear && <Gear kind={spec.gear} />}
      {spec.layout === "signals" ? heads.map((l, i) => <SignalHead key={i} lamp={l} x={120 + (i - (heads.length - 1) / 2) * 68} y={78} k={1.12} />)
        : heads.map((l, i) => <SignalHead key={i} lamp={l} x={40 + i * 40} y={150} k={0.42} />)}
      {(spec.actors ?? []).map((a, i) => <Vehicle key={i} {...a} />)}
      {(spec.paths ?? []).map((p, i) => <Route key={i} points={p.points} allowed={p.allowed} />)}
    </g>
  );
}

/** Side view, drawn separately for each direction so nothing is mirrored by a transform. */
function SideCar({ x, y, rotate, focus, flip }: { x: number; y: number; rotate: number; focus?: boolean; flip?: boolean }) {
  const body = focus ? FOCUS_BODY : "#dadce0";
  const d = flip ? "M30 5V-4C28 -8 16 -9 11 -10L3 -19H-12L-20 -9C-27 -8 -30 -6 -30 0V5Z" : "M-30 5V-4C-28 -8 -16 -9 -11 -10L-3 -19H12L20 -9C27 -8 30 -6 30 0V5Z";
  const glass = flip ? "M7 -10 1 -16H-10L-15 -10Z" : "M-7 -10-1 -16H10L15 -10Z";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={d} fill={body} stroke={INK} strokeWidth="1.4" /><path d={glass} fill="#3b3f46" />
      <circle cx="-17" cy="5" r="6" fill={INK} /><circle cx="17" cy="5" r="6" fill={INK} />
      {flip ? <g stroke={INK} strokeWidth="3.4" strokeLinecap="round"><path d="M-7 -33V-24M3 -33V-24" /></g>
        : <path d="M-10 -31H8M2 -37 9 -31 2 -25" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  );
}

function Gear({ kind }: { kind: NonNullable<SceneSpec["gear"]> }) {
  const skin = "#a9a4ab";
  switch (kind) {
    case "seatbelt":
      return (<g>
        <path d="M70 176V110C70 90 84 84 98 82V66H142V82C156 84 170 90 170 110V176Z" fill="#c9c9ce" />
        <circle cx="120" cy="48" r="24" fill={skin} /><path d="M80 176V116C80 98 96 90 120 90S160 98 160 116V176Z" fill="#f7f7f8" stroke={INK} strokeWidth="2" />
        <path d="M150 92 88 172" stroke={FOCUS_BODY} strokeWidth="13" /><path d="M80 168H160" stroke={FOCUS_BODY} strokeWidth="11" /><rect x="82" y="158" width="18" height="18" rx="3" fill={INK} />
      </g>);
    case "helmet":
      return (<g>
        <Rider x={92} /><Rider x={150} small />
        <path d="M52 146H186" stroke={INK} strokeWidth="13" strokeLinecap="round" /><circle cx="62" cy="156" r="18" fill="none" stroke={INK} strokeWidth="7" /><circle cx="178" cy="156" r="18" fill="none" stroke={INK} strokeWidth="7" />
        <path d="M66 140 50 104 40 100" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>);
    case "horn":
      return (<g transform="translate(74 44) scale(1.55)">
        <path d="M2 17v26c5-7 12-9 20-9h16v-8H22c-8 0-15-2-20-9z" fill={INK} /><path d="M28 34v5c0 3 2 4 4 4h10c3 0 5-2 5-5v-4" fill="none" stroke={INK} strokeWidth="3.4" /><ellipse cx="49" cy="30" rx="10" ry="7.5" fill={FOCUS_BODY} />
        <path d="M-6 20-14 14M-7 30H-17M-6 40-14 46" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </g>);
    case "bicycle_helmet":
      return (<g>
        <circle cx="66" cy="132" r="32" fill="none" stroke={INK} strokeWidth="6" /><circle cx="174" cy="132" r="32" fill="none" stroke={INK} strokeWidth="6" />
        <path d="M66 132 92 92H148L174 132M92 92 116 132H66M116 132 148 92 142 76H154M84 80H100M92 92 90 80" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M92 78 108 50 144 74" fill="none" stroke="#c9c9ce" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /><path d="M92 80 112 104 114 130" fill="none" stroke="#c9c9ce" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="124" cy="32" r="12" fill={skin} /><path d="M108 28C108 8 142 6 144 28Z" fill={FOCUS_BODY} stroke={INK} strokeWidth="2" /><path d="M116 28 122 44 132 28" fill="none" stroke={INK} strokeWidth="2" />
      </g>);
    case "look_right_first":
    case "look_left_first": {
      const f = kind === "look_left_first" ? -1 : 1;
      return (<g>
        <rect width="240" height="58" fill="#55585c" /><rect y="58" width="240" height="7" fill="#c9c9c4" />
        <circle cx="120" cy="88" r="17" fill={INK} /><path d="M98 180V132C98 118 108 111 120 111S142 118 142 132V180Z" fill={FOCUS_BODY} />
        {([1, 2, 3] as const).map((n) => [n === 2 ? -f : f, n] as const).map(([s, n], i) => (
          <g key={n} transform={`translate(${120 + s * 66} ${i === 2 ? 146 : 96})`}>
            <path d={`M${s * -26} 0H${s * 28}M${s * 16} -11 ${s * 28} 0 ${s * 16} 11`} fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={s * -20} r="11" fill="#fff" stroke={INK} strokeWidth="2" /><text x={s * -20} y="5" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>{n}</text>
          </g>
        ))}
      </g>);
    }
    case "look_both_ways":
      return (<g>
        <rect y="140" width="240" height="40" fill="#55585c" /><rect y="133" width="240" height="7" fill="#c9c9c4" />
        <circle cx="120" cy="44" r="20" fill={INK} /><path d="M96 133V88C96 74 106 69 120 69S144 74 144 88V133Z" fill={FOCUS_BODY} />
        {[[72, -1], [168, 1]].map(([x, s]) => <path key={x} d={`M${x} 40h${s! * 30}m${-s! * 11} -11 l${s! * 11} 11 l${-s! * 11} 11`} fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />)}
      </g>);
    default:
      return <DrivingGear kind={kind} />;
  }
}

function Rider({ x, small }: { x: number; small?: boolean }) {
  const k = small ? 0.86 : 1;
  return (
    <g transform={`translate(${x} ${small ? 62 : 48}) scale(${k})`}>
      <path d="M-6 4H12V34H-6Z" fill="#a9a4ab" />
      <path d="M-14 94V40C-14 28-6 23 4 23S20 28 20 40V94Z" fill="#c9c9ce" stroke={INK} strokeWidth="2" />
      <path d="M-20 4C-20 -14-8 -22 4 -22S28 -14 28 4V16H4L-4 8H-20Z" fill={FOCUS_BODY} stroke={INK} strokeWidth="2.4" />
      <path d="M-20 -2H2V8H-4L-20 8Z" fill={OVERLAY} stroke={INK} strokeWidth="1.6" />
    </g>
  );
}
