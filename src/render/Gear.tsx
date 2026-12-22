import type { ReactNode } from "react";
import type { SceneSpec } from "../content/schema";
import { Badge, FOCUS_BODY, INK, OVERLAY, useTokens } from "./shared";
import { Vehicle } from "./Vehicle";

type Kind = NonNullable<SceneSpec["gear"]>;
const SKIN = "#a9a4ab", PALE = "#c9c9ce", ROAD = "#55585c";
const line = (d: string, w = 5, stroke: string = INK) => <path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;

/** Car from the side, 92 wide, wheels on y = 0, facing right. */
const Side = ({ x, y, focus = false }: { x: number; y: number; focus?: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-46 -8V-22C-44 -29 -34 -30 -25 -31L-13 -45H15L29 -31C40 -30 46 -27 46 -20V-8Z" fill={focus ? FOCUS_BODY : "#dadce0"} stroke={INK} strokeWidth="2" />
    <path d="M-18 -31-9 -41H0V-31ZM4 -31V-41H13L22 -31Z" fill="#3b3f46" />{[-26, 26].map((c) => <g key={c}><circle cx={c} cy="-8" r="9" fill={INK} /><circle cx={c} cy="-8" r="3.6" fill={PALE} /></g>)}
  </g>
);
const Ground = () => <rect y="138" width="240" height="42" fill={ROAD} />;
const Big = ({ x, y, ok = false }: { x: number; y: number; ok?: boolean }) => <g transform={`translate(${x} ${y}) scale(1.9)`}><Badge x={0} y={0} ok={ok} /></g>;

function Speeds() {
  const { c } = useTokens();
  const tile = (x: number, n: string, art: ReactNode) => (
    <g key={n} transform={`translate(${x} 0)`}><rect width="68" height="140" y="20" rx="10" fill="#fff" stroke={INK} strokeWidth="1.6" /><g>{art}</g><text x="34" y="146" textAnchor="middle" fontSize="27" fontWeight="700" fill={INK}>{n}</text></g>
  );
  const road = (marks: ReactNode) => <g><path d="M22 34H46L62 112H6Z" fill={c("asphalt")} />{marks}</g>;
  return (<g>
    {tile(8, "70", <><path d="M8 112V66H22V52H38V112ZM42 112V60H60V112Z" fill={PALE} stroke={INK} strokeWidth="1.6" /><path d="M13 74H17M13 84H17M13 94H17M27 62H33M27 72H33M27 82H33M27 92H33M48 70H54M48 80H54M48 90H54" stroke={INK} strokeWidth="3" /><path d="M4 114H64" stroke={c("asphalt")} strokeWidth="7" /></>)}
    {tile(86, "100", road(<><path d="M33 34H35L38 112H30Z" fill={c("verge")} /><path d="M28 40 18 108M40 40 50 108" stroke={c("markWhite")} strokeWidth="1.8" strokeDasharray="8 7" /></>))}
    {tile(164, "120", road(<><path d="M22 34 6 112M46 34 62 112" stroke={INK} strokeWidth="3.4" /><path d="M33 34H35L37 112H31Z" fill={c("verge")} /><path d="M29.4 40 23 108M26 40 15 108M38.6 40 45 108M42 40 53 108" stroke={c("markWhite")} strokeWidth="1.5" strokeDasharray="8 7" /></>))}
  </g>);
}

function StoppedOnCrossing() {
  const { c } = useTokens();
  return (<g>
    <rect width="240" height="180" fill={c("footpath")} /><rect x="50" width="140" height="180" fill={c("asphalt")} /><path d="M50 0V180M190 0V180" stroke={c("kerb")} strokeWidth="5" />
    <path d="M120 0V52M120 128V180" stroke={c("markWhite")} strokeWidth="3" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x={56 + i * 16.6} y="70" width="8.3" height="40" fill={c("markWhite")} />)}
    <Vehicle kind="car" x={85} y={90} focus k={1.35} /><Vehicle kind="pedestrian" x={212} y={90} rotate={90} k={1.4} /><Big x={140} y={90} />
  </g>);
}

/** Pictures for the safe-driving cards. Colour is never the only signal: each has a cross, a number or a shape. */
export function DrivingGear({ kind }: { kind: Kind }): ReactNode {
  switch (kind) {
    case "speeds": return <Speeds />;
    case "no_stopping_place": return <StoppedOnCrossing />;
    case "police":
      return (<g>
        <path d="M72 180V128C72 110 86 103 106 103S140 110 140 128V180Z" fill={FOCUS_BODY} stroke={INK} strokeWidth="2" /><path d="M106 106V180M84 126H98" stroke="#fff" strokeWidth="2.6" />
        <path d="M134 122 164 98V62" fill="none" stroke={INK} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" /><path d="M134 122 164 98V62" fill="none" stroke={FOCUS_BODY} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M150 54V24M158 50V14M167 50V13M176 52V20M152 60 142 46" stroke={SKIN} strokeWidth="8" strokeLinecap="round" /><rect x="146" y="40" width="34" height="28" rx="9" fill={SKIN} />
        <circle cx="106" cy="76" r="24" fill={SKIN} /><path d="M78 66C76 44 90 36 106 36S136 44 134 66Z" fill={INK} /><path d="M76 67H136" stroke={OVERLAY} strokeWidth="6" strokeLinecap="round" /><path d="M106 43 109 49 115.500 50 111 54.500 112 61 106 58 100 61 101 54.500 96.500 50 103 49Z" fill={OVERLAY} />
      </g>);
    case "breakdown":
      return (<g>
        <Ground /><Side x={172} y={150} focus />
        {line("M120 118 112 112M118 127H108M224 118 230 112M224 127H234", 3)}
        <path d="M44 104 66 142H22Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" /><path d="M44 112 59 138H29Z" fill="none" stroke="#c8102e" strokeWidth="6" strokeLinejoin="round" />
        {line("M48 74H124M56 66 48 74 56 82M116 66 124 74 116 82", 3.4)}<text x="86" y="60" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>50 m</text>
      </g>);
    case "first_aid":
      return (<g>
        <path d="M58 70V56C58 50 62 46 68 46H100C106 46 110 50 110 56V70" fill="none" stroke={INK} strokeWidth="7" /><rect x="28" y="68" width="112" height="76" rx="10" fill="#fff" stroke={INK} strokeWidth="3" />
        <path d="M76 84H92V98H106V114H92V128H76V114H62V98H76Z" fill={FOCUS_BODY} />
        <rect x="166" y="54" width="46" height="90" rx="8" fill={INK} /><rect x="171" y="63" width="36" height="66" rx="2" fill={OVERLAY} /><circle cx="189" cy="136.500" r="3.400" fill="#fff" />
        <path d="M180 84C179 96 188 106 200 107L202 100 195 96 192 99C188 97 186 94 185 91L188 88 185 81Z" fill={INK} />{line("M176 44C184 36 194 36 202 44M168 35C180 23 198 23 210 35", 3.4)}
      </g>);
    case "gap":
      return (<g>
        <Ground /><Side x={50} y={150} focus /><Side x={190} y={150} />
        {line("M99 74V96M141 74V96M104 85H136M111 78 104 85 111 92M129 78 136 85 129 92", 3.6)}<Badge x={120} y={58} ok />
      </g>);
    case "phone":
      return (<g>
        <path d="M150 180V140C168 130 170 108 164 92L142 84 98 96C86 100 84 112 92 120V180Z" fill={SKIN} stroke={INK} strokeWidth="2" />
        <rect x="92" y="26" width="58" height="110" rx="10" fill={INK} /><rect x="98" y="37" width="46" height="82" rx="3" fill={OVERLAY} /><path d="M106 50H130M106 60H136M112 78H138M118 88H138" stroke={FOCUS_BODY} strokeWidth="5" strokeLinecap="round" />
        <path d="M148 62H166M148 80H168M148 98H164" stroke={INK} strokeWidth="15" strokeLinecap="round" /><path d="M148 62H166M148 80H168M148 98H164" stroke={SKIN} strokeWidth="11.500" strokeLinecap="round" /><Big x={62} y={56} />
      </g>);
    case "drink":
      return (<g>
        <path d="M52 28H68V58C68 66 80 70 80 84V152H40V84C40 70 52 66 52 58Z" fill={PALE} stroke={INK} strokeWidth="2.400" /><path d="M40 94H80V130H40Z" fill={FOCUS_BODY} /><path d="M50 20H70V32H50Z" fill={INK} />
        <path d="M98 88H138L132 152H104Z" fill="#fff" stroke={INK} strokeWidth="2.400" /><path d="M101 110H135L131.600 149.500H104.400Z" fill={OVERLAY} />
        <circle cx="186" cy="112" r="21" fill="none" stroke={INK} strokeWidth="9" /><path d="M186 133V164M186 148H198M186 160H200" stroke={INK} strokeWidth="8" strokeLinecap="round" /><Big x={186} y={52} />
      </g>);
    case "licence":
      return (<g>
        <rect x="30" y="38" width="180" height="108" rx="12" fill="#fff" stroke={INK} strokeWidth="3" /><path d="M30 60V50C30 43 35 38 42 38H198C205 38 210 43 210 50V60Z" fill={FOCUS_BODY} />
        <rect x="44" y="72" width="54" height="60" rx="4" fill={OVERLAY} /><circle cx="71" cy="92" r="12" fill={INK} /><path d="M50 132C50 114 58 108 71 108S92 114 92 132Z" fill={INK} />
        <text x="154" y="112" textAnchor="middle" fontSize="38" fontWeight="700" fill={INK}>18+</text>{line("M116 126H192", 5, PALE)}
      </g>);
    case "three_up": {
      const man = (x: number, body: string) => <g key={x}><path d={`M${x - 15} 124V84C${x - 15} 70 ${x + 17} 70 ${x + 17} 84V124Z`} fill={body} stroke={INK} strokeWidth="2" /><path d={`M${x - 17} 58A18 18 0 0 1 ${x + 19} 58V66H${x - 17}Z`} fill={INK} /><path d={`M${x - 17} 66H${x + 2}V73H${x - 13}Z`} fill={SKIN} /></g>;
      return (<g>
        {man(94, FOCUS_BODY)}{man(136, PALE)}<g strokeDasharray="5 5"><path d="M165 124V84C165 70 197 70 197 84V124ZM163 66A18 18 0 0 1 199 66Z" fill="#fff" stroke={INK} strokeWidth="2.400" /></g><Big x={182} y={92} />
        <path d="M58 128H196" stroke={INK} strokeWidth="13" strokeLinecap="round" /><path d="M66 126 54 88 42 84M80 92 58 92" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        {[62, 188].map((x) => <circle key={x} cx={x} cy="146" r="20" fill="#f1f3f4" stroke={INK} strokeWidth="8" />)}
      </g>);
    }
    case "lights":
      return (<g>
        <rect width="240" height="180" fill="#2b2d33" /><path d="M192 24A17 17 0 1 0 210 46 14 14 0 0 1 192 24Z" fill="#fff" /><path d="M40 34V40M37 37H43M110 24V30M107 27H113M150 58V64M147 61H153" stroke="#fff" strokeWidth="1.600" />
        <rect y="146" width="240" height="34" fill="#6b6e74" /><path d="M118 126 224 146V158H128Z" fill="#fff4c2" /><Side x={72} y={156} focus /><circle cx="116" cy="130" r="5" fill="#fff" stroke={INK} strokeWidth="1.600" />
      </g>);
    case "tunnel":
      return (<g>
        <path d="M0 180V70C30 30 80 14 120 14S210 30 240 70V180Z" fill={PALE} /><path d="M44 180V104C44 58 78 34 120 34S196 58 196 104V180Z" fill="#8d8f95" stroke={INK} strokeWidth="2" /><path d="M56 180V106C56 68 84 48 120 48S184 68 184 106V180Z" fill="#2b2d33" />
        <path d="M100 180 114 84H126L140 180Z" fill={ROAD} /><g transform="translate(120 128)"><path d="M-30 8C-30 -4 -26 -8 -20 -10L-13 -26H13L20 -10C26 -8 30 -4 30 8V22H-30Z" fill={FOCUS_BODY} stroke="#fff" strokeWidth="1.600" /><path d="M-14 -10-9 -22H9L14 -10Z" fill="#dadce0" /><path d="M-25 22V30H-14V22ZM14 22V30H25V22Z" fill={INK} stroke="#fff" />
          {[-20, 20].map((x) => <circle key={x} cx={x} cy="4" r="6" fill="#fff4c2" stroke="#fff" />)}<path d="M-28 12-44 20M-30 4H-48M28 12 44 20M30 4H48" stroke="#fff4c2" strokeWidth="3" strokeLinecap="round" /></g>
      </g>);
    default: return null;
  }
}
