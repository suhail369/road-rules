import type { ReactNode } from "react";
import type { MarkingSpec } from "../content/schema";
import { DeflectionArrow, LaneArrow } from "./LaneArrow";
import { CentreLine, INK, useTokens } from "./shared";
import { Motorbike, WheelchairArt } from "./pictograms";
import { Vehicle } from "./Vehicle";

export const BikeSymbol = ({ x, y, k = 1, stroke }: { x: number; y: number; k?: number; stroke: string }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="-17" cy="8" r="11" /><circle cx="17" cy="8" r="11" />
    <path d="M-17 8-9 -9H10L17 8M-9 -9 0 8H-17M0 8 10 -9M-12 -14h7M-9 -9-9 -14M10 -9 8 -16h7" />
  </g>
);

/** Painted side view of an auto-rickshaw, for bays that carry the symbol. */
const AutoSymbol = ({ x, y, paint, surface }: { x: number; y: number; paint: string; surface: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-34 14V-8C-34 -22 -28 -26 -18 -26H10C20 -26 24 -22 27 -12L31 0C36 2 38 7 38 14Z" fill={paint} />
    <path d="M-26 -5V-13C-26 -17 -23 -19 -19 -19H-8V-5ZM-3 -19H9C15 -19 18 -16 20 -10L22 -3H12V9H-3Z" fill={surface} />
    {[-20, 28].map((cx) => <g key={cx}><circle cx={cx} cy="16" r="9.5" fill={paint} stroke={surface} strokeWidth="2.6" /><circle cx={cx} cy="16" r="3" fill={surface} /></g>)}
  </g>
);

export function Marking({ spec }: { spec: MarkingSpec }) {
  const { t, c, mx, right } = useTokens();
  const white = c("markWhite"), yellow = c("markYellow"), black = c("signBlack");
  const road = (inner: ReactNode, sides = true) => (
    <g>
      <rect x={sides ? 22 : 0} width={sides ? 196 : 240} height="180" fill={c("asphalt")} />
      {sides && <><rect width="22" height="180" fill={c("verge")} /><rect x="218" width="22" height="180" fill={c("verge")} /></>}
      {inner}
    </g>
  );
  const words = (lines: string[], lang: string, size: number, y: number, stretch = 1.7, fill = white) => (
    <g transform={`translate(120 ${y}) scale(1 ${stretch})`}>
      <text lang={lang} textAnchor="middle" fontFamily={t.fonts.road} fontWeight="700" fontSize={size} fill={fill}>
        {lines.map((l, i) => <tspan key={i} x="0" y={(i - (lines.length - 1) / 2) * size * 0.98 + size * 0.33}>{l}</tspan>)}
      </text>
    </g>
  );
  const give = t.dashes.giveWay!;
  const kx = 0.0229;

  switch (spec.type) {
    case "arrows": {
      const n = spec.lanes.length;
      const w = 196 / n;
      return road(<>
        {spec.lanes.slice(1).map((_, i) => <path key={i} d={`M${22 + w * (i + 1)} 0V180`} stroke={white} strokeWidth="3.4" strokeDasharray="22 11" />)}
        {spec.lanes.map((d, i) => <LaneArrow key={i} dirs={d} x={22 + w * (i + 0.5)} y={90} fill={white} />)}
      </>);
    }
    case "lane_reduction":
      return road(<>
        <path d="M120 0V180" stroke={white} strokeWidth="3" strokeDasharray="6 18" />
        {[138, 56].map((y) => <path key={y} fill={white} transform={`translate(172 ${y})`} d="M18 34 9 -4 16 -7 -14 -40 -16 6 -8 2 6 36Z" />)}
        <Vehicle kind="car" x={71} y={112} k={1.25} />
      </>);
    case "two_way_left":
      return road(<>
        <path d="M82 0V180M158 0V180" stroke={yellow} strokeWidth="3" /><path d="M89 0V180M151 0V180" stroke={yellow} strokeWidth="3" strokeDasharray="22 14" />
        <g transform="rotate(180 120 32)"><LaneArrow dirs={["left"]} x={120} y={32} k={24} fill={white} /></g><LaneArrow dirs={["left"]} x={120} y={148} k={24} fill={white} />
        <Vehicle kind="car" x={52} y={60} rotate={180} k={1.05} /><Vehicle kind="car" x={188} y={120} k={1.05} />
        <Vehicle kind="car" x={120} y={90} rotate={-14} k={0.95} focus />
      </>);
    case "crosswalks":
      return road(<>
        <path d="M22 26H218M22 60H218" stroke={white} strokeWidth="6" />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={27 + i * 22} y="112" width="11" height="48" fill={white} />)}
        <CentreLine d="M120 0V12M120 74V98M120 174V180" w={3} />
        <Vehicle kind="pedestrian" x={84} y={43} rotate={90} focus k={1.3} /><Vehicle kind="pedestrian" x={150} y={136} rotate={-90} focus k={1.3} />
      </>);
    case "yield_triangles":
      return road(<>
        <CentreLine d="M120 60V180" w={3} />
        {[126, 144, 162, 180, 198].map((x) => <path key={x} d={`M${x} 56h14l-7 21Z`} fill={white} />)}
        <Vehicle kind="car" x={170} y={126} k={1.35} focus /><path d="M22 0H218V30H22Z" fill="#000" fillOpacity=".08" />
      </>);
    case "hov_lane":
      return road(<>
        <path d="M28 0V180" stroke={yellow} strokeWidth="3.6" /><path d="M104 0V180M110 0V180" stroke={white} strokeWidth="3" /><path d="M164 0V180" stroke={white} strokeWidth="3" strokeDasharray="22 14" /><path d="M212 0V180" stroke={white} strokeWidth="3" />
        <path d="M66 13 82 49 66 85 50 49Z" fill="none" stroke={white} strokeWidth="6" />
        <Vehicle kind="car" x={66} y={128} k={1.3} focus /><Vehicle kind="car" x={137} y={70} k={1.2} /><Vehicle kind="car" x={188} y={130} k={1.2} />
      </>);
    case "shared_lane":
      return road(<>
        <CentreLine d="M120 0V180" w={3} />
        <path d="M150 34 170 16 190 34M150 52 170 34 190 52" fill="none" stroke={white} strokeWidth="6.4" strokeLinejoin="miter" /><BikeSymbol x={170} y={76} k={0.95} stroke={white} />
        <Vehicle kind="car" x={170} y={142} k={1.25} focus /><Vehicle kind="car" x={70} y={60} rotate={180} k={1.2} />
      </>);
    case "curb_colours": {
      const h = 180 / spec.colours.length;
      return (
        <g>
          <rect width="240" height="180" fill={c("asphalt")} /><rect x="150" width="90" height="180" fill={c("footpath")} />
          {spec.colours.map((k, i) => (
            <g key={i}><rect x="138" y={i * h} width="22" height={h} fill={c(k)} /><path d={`M138 ${i * h}h22`} stroke={INK} strokeOpacity=".5" strokeWidth="1.4" />
              <circle cx="196" cy={(i + 0.5) * h} r="11" fill="#ffffff" stroke={INK} strokeWidth="2" /><text x="196" y={(i + 0.5) * h + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={INK}>{i + 1}</text></g>
          ))}
          <path d="M138 0V180M160 0V180" stroke={INK} strokeOpacity=".4" strokeWidth="1.2" /><path d="M20 0V180" stroke={yellow} strokeWidth="3.4" strokeDasharray="22 14" />
          <Vehicle kind="car" x={92} y={96} k={1.35} focus />
        </g>
      );
    }
    case "gore":
      return (
        <g>
          <rect width="240" height="180" fill={c("verge")} /><path d="M24 0H234L182 156V180H24Z" fill={c("asphalt")} />
          <clipPath id="in-gore"><path d="M120 156V56H153.3Z" /></clipPath>
          <g clipPath="url(#in-gore)" fill="none" stroke={white} strokeWidth="6">{[66, 84, 102, 120, 138].map((y) => { const x = 120 + (156 - y) * 0.167; return <path key={y} d={`M${x - 24} ${y - 20}L${x} ${y}L${x + 24} ${y - 20}`} />; })}</g>
          <path d="M124 0H167L149.4 53H124Z" fill={c("verge")} /><path d="M120 0V156L172 0" fill="none" stroke={white} strokeWidth="4" strokeLinejoin="bevel" /><path d="M120 158V180" stroke={white} strokeWidth="3" strokeDasharray="5 8" />
          <path d="M72 0V180" stroke={white} strokeWidth="3" strokeDasharray="22 14" />
          <Vehicle kind="car" x={96} y={126} focus /><Vehicle kind="car" x={181} y={70} rotate={18} />
        </g>
      );
    case "rail_x":
      return road(<>
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={24 + i * 14} y="4" width="6" height="20" fill="#8a7d70" />)}<path d="M22 8H218M22 20H218" stroke="#2f2f33" strokeWidth="3.4" />
        <CentreLine d="M120 32V180" w={3} />
        <path d="M126 36H216M126 60H216M126 172H216" stroke={white} strokeWidth="7" />
        <path d="M148 72 194 160M194 72 148 160" stroke={white} strokeWidth="8" />
        {[142, 200].map((x) => <g key={x} transform={`translate(${x} 128) scale(1 1.7)`}><text textAnchor="middle" fontFamily={t.fonts.road} fontWeight="700" fontSize="20" fill={white}>{spec.letter}</text></g>)}
        <Vehicle kind="car" x={70} y={110} rotate={180} k={1.2} />
      </>);
    case "deflection":
      return road(<>
        <path d="M120 0V20M120 160V180" stroke={white} strokeWidth="3.4" /><DeflectionArrow s={spec.towards === "left" ? -1 : 1} x={120} y={90} length={122} fill={white} />
        <Vehicle kind="car" x={mx(62)} y={122} k={1.25} focus /><Vehicle kind="car" x={mx(178)} y={50} rotate={180} k={1.25} />
      </>);
    case "words": {
      // Words too long for the lane at the usual size are made narrower and taller, as painted words are.
      const long = spec.lines.length === 1 && spec.lines[0]!.length > 5 ? spec.lines[0]!.length : 0;
      return road(<>
        {spec.surface && <rect x="22" y="14" width="196" height="152" fill={c(spec.surface)} />}
        {spec.ruled && <path d="M40 26H200M40 154H200" stroke={white} strokeWidth="4" />}
        {spec.stopLines && <path d="M22 22H218M22 39H218" stroke={white} strokeWidth="6.6" />}
        {spec.arrow ? <>{words(spec.lines, spec.lang, 44, 50, 1.6, white)}<LaneArrow dirs={[spec.arrow]} x={120} y={134} k={36} fill={white} /></> : words(spec.lines, spec.lang, long ? 230 / long : spec.lines.length > 1 ? 36 : 54, spec.stopLines ? 108 : 90, long ? 2.6 : spec.lines.length > 1 ? 1.45 : 1.8, c(spec.colour ?? "markWhite"))}
      </>);
    }
    case "zebra":
      if (spec.zigzag) return road(<>
        <rect y="8" width="22" height="58" fill={c("footpath")} /><rect x="218" y="8" width="22" height="58" fill={c("footpath")} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={27 + i * 22} y="8" width="11" height="58" fill={white} />)}
        <path d="M28 76H114" stroke={white} strokeWidth="4.6" />
        {[29, 120, 211].map((x) => <path key={x} d={Array.from({ length: 5 }, (_, i) => `M${x + (i % 2 ? 3 : -3)} ${86 + i * 19}L${x + (i % 2 ? -3 : 3)} ${101 + i * 19}`).join("")} stroke={white} strokeWidth="3.4" />)}
        <Vehicle kind="car" x={74} y={128} k={1.2} focus /><Vehicle kind="pedestrian" x={150} y={36} rotate={-90} k={1.4} />
      </>);
      return road(<>
        <rect y="52" width="22" height="76" fill={c("footpath")} /><rect x="218" y="52" width="22" height="76" fill={c("footpath")} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={27 + i * 22} y="52" width="11" height="76" fill={c(spec.stripe ?? "markWhite")} />)}
        {spec.stopLines && <path d={`M${mx(26, 90)} 138h90M${mx(124, 90)} 42h90`} stroke={white} strokeWidth="5" />}
        {spec.noStopLine && <path d={`M${mx(32)} 134V180M${mx(208)} 0V46`} stroke={yellow} strokeWidth="4" />}
        <Vehicle kind="pedestrian" x={62} y={90} rotate={90} focus k={1.5} />
        {spec.beacons && [[11, 40], [229, 140]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill={yellow} stroke={INK} strokeWidth="1.2" />)}
      </>);
    case "box":
      return road(<>
        <rect width="240" height="180" fill={c("asphalt")} />
        {[[0, 0], [190, 0], [0, 140], [190, 140]].map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="50" height="40" fill={c("footpath")} stroke={c("kerb")} strokeWidth="5" />)}
        <clipPath id="in-box"><rect x="54" y="44" width="132" height="92" /></clipPath>
        {spec.fill === "cross" ? <path d="M54 44 186 136M186 44 54 136" stroke={c(spec.colour ?? "markYellow")} strokeWidth="5" /> : <g clipPath="url(#in-box)" stroke={c(spec.colour ?? "markYellow")} strokeWidth="3.2">
          {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-60 + i * 33} 136l92 -92M${-60 + i * 33} 44l92 92`} />)}
        </g>}
        <rect x="54" y="44" width="132" height="92" fill="none" stroke={c(spec.colour ?? "markYellow")} strokeWidth="4.6" />
      </>, false);
    case "hump":
      if (spec.style === "chevrons") return road(<>
        <rect x="22" y="50" width="196" height="68" fill="#3e4144" /><path d="M22 50H218M22 118H218" stroke="#000" strokeOpacity=".35" /><CentreLine d="M120 0V46M120 122V180" w={3} />
        {[0, 180].map((r) => <path key={r} transform={`rotate(${r} 120 84)`} d="M145.5 118 170 84 194.5 118H184.5L170 97.6 155.5 118ZM162.5 118 170 107.4 177.5 118Z" fill={white} />)}
        <Vehicle kind="car" x={170} y={150} focus k={1.1} />
      </>);
      if (spec.style === "yellow_black") return road(<>
        <clipPath id="in-hump"><rect x="22" y="60" width="196" height="56" /></clipPath>
        <rect x="22" y="60" width="196" height="56" fill={yellow} />
        <g clipPath="url(#in-hump)" stroke={black} strokeWidth="10">{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-24 + i * 22} 122l44 -68`} />)}</g>
        <Vehicle kind="car" x={70} y={150} focus k={1.1} />
      </>);
      // IRC:35-2015 Figure 11.1: each driver meets two triangles, then a block of 500 mm checks. The far lane is the same, turned round.
      return road(<>
        <rect x="22" y="24" width="196" height="132" fill="#2f3235" /><path d="M22 24H218M22 156H218" stroke="#000" strokeOpacity=".35" />
        {[0, 180].map((r) => (
          <g key={r} transform={`rotate(${r} 120 90)`} fill={white}>
            <path d="M36 156H57L46.5 108ZM85 156H106L95.5 108Z" />
            <path d="M36 74V60.4H36V46.8H36V33.2H50V46.8H64V33.2H78V46.8H92V33.2H106V46.8H106V60.4H106V74H92V60.4H78V74H64V60.4H50V74Z" />
          </g>
        ))}
        <path d="M26 0V180M120 24V156M214 0V180" stroke={white} strokeWidth="3" /><path d="M120 0V14M120 166V180" stroke={white} strokeWidth="3" />
      </>);
    case "bus_box":
      return (
        <g>
          <rect width="240" height="180" fill={c("verge")} /><path d="M74 0H226V180H74V172L40 150V70L74 44Z" fill={c("asphalt")} />
          <path d="M154 0V180" stroke={white} strokeWidth="3" strokeDasharray="16 12" /><path d="M75 60V172" stroke={white} strokeWidth="2.4" strokeDasharray="8 6" />
          <rect x="77" y="6" width="74" height="50" fill={yellow} /><path d="M80 52C98 50 112 42 113 28" fill="none" stroke={c("asphalt")} strokeWidth="9" /><path d="M99 30 113 11 127 30Z" fill={c("asphalt")} />
          <path d="M77 66H151M77 74H151" stroke={white} strokeWidth="3.6" strokeDasharray="8 5" />
          <text lang={spec.lang} x="114" y="146" textAnchor="middle" fontFamily={t.fonts.road} fontWeight="700" fontSize="19" fill={white}>{spec.word}</text>
          <path d="M104 153H124L114 173Z" fill="none" stroke={white} strokeWidth="2.6" />
          <Vehicle kind="bus" x={57} y={110} /><Vehicle kind="car" x={114} y={103} focus />
        </g>
      );
    case "bus_lane_lines":
      return road(<>
        {spec.lines.map((l, i) => <rect key={i} x={106 + i * 6} width="5" height="180" fill={c(l)} />)}
        <path d="M46 24H88M46 152H88" stroke={c(spec.ticks)} strokeWidth="6" />
        <Vehicle kind="bus" x={67} y={88} k={1.25} /><Vehicle kind="car" x={168} y={104} k={1.3} focus />
      </>);
    case "red_surface":
      return road(<>
        {[8, 122].map((y) => <g key={y}><rect x="22" y={y} width="96" height="50" fill={c("markRed")} /><path d={[10, 20, 30, 40].map((d) => `M22 ${y + d}H118`).join("")} stroke="#000" strokeOpacity=".22" /></g>)}
        <path d="M120 0V180" stroke={white} strokeWidth="3.4" /><Vehicle kind="car" x={70} y={90} focus k={1.2} /><Vehicle kind="car" x={170} y={60} rotate={180} k={1.2} />
      </>);
    case "side_triangles":
      return road(<>
        <path d="M120 0V180" stroke={white} strokeWidth="3.4" strokeDasharray="22 14" />
        {[14, 34, 74, 94, 134, 154].map((y) => <path key={y} d={`M26 ${y}v14l22 -7zM214 ${y}v14l-22 -7z`} fill={white} />)}
        <Vehicle kind="car" x={82} y={112} focus k={1.2} />
      </>);
    case "merge_pair": {
      const arrow = (x: number, y: number, s: 1 | -1) => (
        <g key={`${x}-${y}`}><path d={`M${x} ${y}C${x - s * 9} ${y - 14} ${x - s * 6} ${y - 28} ${x + s * 6} ${y - 34}`} fill="none" stroke={white} strokeWidth="5.4" /><path d={`M${x - s * 1} ${y - 42}L${x + s * 18} ${y - 41}L${x + s * 8} ${y - 25}Z`} fill={white} /></g>
      );
      return (
        <g>
          <rect width="240" height="180" fill={c("verge")} /><path d="M20 180 72 0H218V180Z" fill={c("asphalt")} />
          <path d="M168 0V180" stroke={white} strokeWidth="3.4" strokeDasharray="22 14" /><path d="M94 180 112 60" stroke={white} strokeWidth="3" strokeDasharray="16 16" />
          {arrow(62, 118, 1)}{arrow(136, 142, -1)}{arrow(84, 58, 1)}{arrow(146, 76, -1)}
          <Vehicle kind="car" x={58} y={152} rotate={12} focus k={0.95} />
        </g>
      );
    }
    case "bars":
      if (spec.lane) return road(<>
        <CentreLine d="M120 0V180" w={3} />{Array.from({ length: 6 }, (_, i) => <rect key={i} x={mx(26, 88)} y={10 + i * 20} width="88" height="4.6" fill={yellow} />)}
        <Vehicle kind="car" x={mx(70)} y={148} k={1.15} focus /><Vehicle kind="car" x={mx(170)} y={64} rotate={180} k={1.15} />
      </>);
      return road(<>{Array.from({ length: 6 }, (_, i) => <rect key={i} x="26" y={22 + i * 25} width="188" height="8.5" fill={yellow} />)}</>);
    case "hatch":
      return road(<>
        <clipPath id="in-hatch"><path d={spec.fill === "diagonal" ? "M84 -2H156L120 146Z" : "M89 -2H151L120 126Z"} /></clipPath>
        <path d="M82 -4 120 148 158 -4M120 146V180" fill="none" stroke={white} strokeWidth="4" strokeLinejoin="round" />
        <g clipPath="url(#in-hatch)" stroke={white} strokeWidth={spec.fill === "diagonal" ? 4.4 : 8} fill="none">
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={spec.fill === "diagonal" ? `M${mx(76)} ${-44 + i * 23}L${mx(164)} ${20 + i * 23}` : `M76 ${-46 + i * 24}L120 ${-2 + i * 24}L164 ${-46 + i * 24}`} />)}
        </g>
        <Vehicle kind="car" x={mx(56)} y={104} focus k={1.2} /><Vehicle kind="car" x={mx(184)} y={62} rotate={spec.fill === "diagonal" ? 180 : 0} k={1.2} />
      </>);
    case "ladder":
      return road(<>
        <g stroke={white} strokeWidth="7">{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${mx(104)} ${-4 + i * 26}L${mx(136)} ${20 + i * 26}`} />)}</g>
        <path d={spec.double ? "M103 0V180M96 0V180M137 0V180M144 0V180" : "M103 0V180M137 0V180"} stroke={white} strokeWidth={spec.double ? 3 : 4} />
        <Vehicle kind="car" x={mx(62)} y={124} focus k={1.2} /><Vehicle kind="car" x={mx(178)} y={62} rotate={180} k={1.2} />
      </>);
    case "stop_line":
      return road(<>
        <CentreLine d="M120 78V180" w={3.6} /><rect x={mx(26, 92)} y="70" width="92" height="8" fill={white} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={27 + i * 22} y="14" width="11" height="34" fill={white} />)}
        <Vehicle kind="car" x={mx(72)} y={110} k={1.35} focus />
      </>);
    case "give_way_line":
      return road(<>
        <path d="M120 60V180" stroke={white} strokeWidth="3.6" />
        {spec.continuity && <path d={`M${mx(123.5, 90.5)} 49h90.5`} stroke={white} strokeWidth="2.6" strokeDasharray={`${give.mark * kx} ${give.gap * kx}`} />}
        <path d={(spec.rows === 1 ? [48] : [42, 56]).map((y) => `M${mx(26, 90.5)} ${y}h90.5`).join("")} stroke={white} strokeWidth="5" strokeDasharray={`${give.mark * kx} ${give.gap * kx}`} />
        {spec.triangle !== false && !spec.solidTop && <path d={`M${mx(58, 28)} 86h28l-14 80Z`} fill="none" stroke={white} strokeWidth="5" strokeLinejoin="miter" />}
        {spec.solidTop && <path d={`M${mx(54, 36)} 82h36l-18 86ZM${mx(64.6, 14.8)} 98l7.4 38 7.4 -38Z`} fillRule="evenodd" fill={white} />}
        <path d="M22 0H218V30H22Z" fill="#000" fillOpacity=".08" />
      </>);
    case "bicycle_lane":
      return road(<>
        <rect x={mx(22, 72)} width="72" height="180" fill={c(spec.surface ?? "markGreen")} /><path d={`M${mx(94)} 0V180`} stroke={c(spec.line ?? "markWhite")} strokeWidth={spec.line ? 6 : 4} />
        <BikeSymbol x={mx(57)} y={spec.word ? 62 : right && spec.arrow !== false ? 118 : 90} k={1.05} stroke={white} />{right && spec.arrow !== false && <path d="M178 76V44H170L183 18 196 44H188V76Z" fill={white} />}{spec.word && <g transform="translate(57 128) scale(1 1.7)"><text lang="en" textAnchor="middle" fontFamily={t.fonts.road} fontWeight="700" fontSize="24" textLength="58" lengthAdjust="spacingAndGlyphs" fill={white}>{spec.word}</text></g>}<Vehicle kind="car" x={mx(158)} y={96} k={1.35} />
      </>);
    case "bus_lane":
      return road(<>
        {spec.surface && <rect x={mx(22, 90)} width="90" height="180" fill={c(spec.surface)} />}
        <path d={`M${mx(112)} 0V180`} stroke={c(spec.colour ?? "markWhite")} strokeWidth="4.4" />
        <g transform={`translate(${mx(67)} 118) scale(1 1.4)`}><text lang={spec.lang} textAnchor="middle" fontFamily={t.fonts.road} fontWeight="700" fontSize={Math.min(28, 88 / Math.max(...spec.word.map((w) => w.length * (spec.lang === "ms" ? 0.76 : 0.66))))} fill={c(spec.colour ?? "markWhite")}>{spec.word.map((l, i) => <tspan key={i} x="0" y={i * 27}>{l}</tspan>)}</text></g>
        <Vehicle kind={spec.vehicle ?? "bus"} x={mx(67)} y={44} k={spec.vehicle === "motorcycle" ? 1.7 : 1.25} focus /><Vehicle kind="car" x={mx(166)} y={104} k={1.3} />
      </>);
    case "roundel":
      return road(<><ellipse cx="120" cy="90" rx="46" ry="66" fill="none" stroke={c(spec.ring ?? "markWhite")} strokeWidth="9" />{words([spec.value], "en", 50, 90, 1.7)}</>);
    case "parking_bay":
      return road(<>
        <rect x="22" width="196" height="26" fill={c("footpath")} /><rect x="22" y="24" width="196" height="5" fill={c("kerb")} />
        <rect x="52" y="30" width="136" height="104" fill={c(spec.surface)} />
        <path d="M52 30V134H188V30" fill="none" stroke={white} strokeWidth="4" />
        {spec.symbol === "auto" && <AutoSymbol x={120} y={68} paint={white} surface={c(spec.surface)} />}
        {words([spec.word], spec.lang, 24, spec.symbol ? 114 : 84, spec.symbol ? 1.15 : 1.5)}
      </>);
    case "motorcycle_box":
      return road(<>
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={27 + i * 22} y="6" width="11" height="22" fill={yellow} />)}
        <path d="M120 38V180" stroke={white} strokeWidth="3.6" />
        <rect x="24" y="38" width="94" height="58" fill={c("markRed")} /><path d="M24 38H118M24 96H118" stroke={white} strokeWidth="6" />
        <g transform="translate(71 67) scale(.82) translate(-30 -28)"><Motorbike colour={yellow} /></g>
        <Vehicle kind="car" x={71} y={134} k={1.35} focus />
      </>);
    case "zigzag_approach":
      return road(<>
        <rect y="12" width="22" height="44" fill={c("footpath")} /><rect x="218" y="12" width="22" height="44" fill={c("footpath")} />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={27 + i * 22} y="12" width="11" height="44" fill={white} />)}
        <path d="M120 68V180" stroke={white} strokeWidth="3.6" />
        <path d={"M71 178" + Array.from({ length: 8 }, (_, i) => `L${i % 2 ? 64 : 78} ${170 - i * 8}`).join("")} fill="none" stroke={white} strokeWidth="3.8" />
        <Vehicle kind="car" x={71} y={84} k={1.15} focus /><Vehicle kind="pedestrian" x={150} y={34} rotate={-90} k={1.4} />
      </>);
    case "flag_crossing":
      return road(<>
        <rect y="24" width="22" height="62" fill={c("footpath")} /><rect x="218" y="24" width="22" height="62" fill={c("footpath")} />
        <path d="M22 30H218M22 80H218" stroke={white} strokeWidth="4" /><path d="M26 98H118" stroke={white} strokeWidth="8" /><path d="M122 12H214" stroke={white} strokeWidth="8" /><path d="M120 98V180" stroke={white} strokeWidth="3.6" />
        <Vehicle kind="pedestrian" x={96} y={55} rotate={90} k={1.4} /><Vehicle kind="pedestrian" x={124} y={55} rotate={90} k={1.2} /><Vehicle kind="car" x={71} y={140} k={1.2} focus />
        <path d="M156 84V150" stroke={INK} strokeWidth="3.4" /><path d="M158 86H212V126H158Z" fill={c(spec.flag)} stroke={INK} strokeWidth="1" />
        {spec.words.map((w, i) => <text key={w} lang={spec.lang} x="185" y={103 + i * 16} textAnchor="middle" fontFamily={t.fonts.sign} fontWeight="700" fontSize="12.5" textLength="46" lengthAdjust="spacingAndGlyphs" fill={black}>{w}</text>)}
      </>);
    case "dragons_teeth":
      return road(<>
        <path d="M120 0V180" stroke={white} strokeWidth="3.4" strokeDasharray="22 14" />
        {[4, 22, 50, 68, 142, 160].map((y) => <path key={y} d={`M24 ${y + 16}H41L24 ${y}ZM116 ${y + 16}H99L116 ${y}Z`} fill={white} />)}
        <rect x="25" y="92" width="91" height="42" fill={yellow} /><g transform="translate(70.5 127) scale(1.5 1.55)"><text textAnchor="middle" fontFamily={t.fonts.road} fontWeight="700" fontSize="27" textLength="34" lengthAdjust="spacingAndGlyphs" fill={black}>{spec.value}</text></g>
        <Vehicle kind="car" x={70} y={52} k={1.1} focus /><Vehicle kind="car" x={170} y={110} rotate={180} k={1.1} />
      </>);
    case "bicycle_box":
      return road(<>
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={27 + i * 22} y="6" width="11" height="22" fill={white} />)}
        <CentreLine d="M120 38V180" w={3.6} /><path d={`M${mx(48)} 96V180`} stroke={white} strokeWidth="3.6" />
        <rect x={mx(24, 94)} y="38" width="94" height="56" fill={c(spec.surface)} /><path d={`M${mx(24, 94)} 38h94M${mx(24, 94)} 96h94`} stroke={white} strokeWidth="6" />
        <BikeSymbol x={mx(71)} y={67} k={1} stroke={white} /><Vehicle kind="car" x={mx(85)} y={136} k={1.25} focus />
      </>);
    case "accessible_bay":
      return road(<>
        <rect x="22" width="196" height="26" fill={c("footpath")} /><rect x="22" y="24" width="196" height="5" fill={c("kerb")} />
        <path d="M48 31V150M106 31V150M134 31V150M192 31V150M46 150H194" stroke={white} strokeWidth="4" />
        <clipPath id="in-aisle"><rect x="108" y="31" width="24" height="117" /></clipPath><g clipPath="url(#in-aisle)" stroke={white} strokeWidth="4.4">{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M104 ${56 + i * 20}L136 ${28 + i * 20}`} />)}</g>
        {[77, 163].map((x) => <g key={x} transform={`translate(${x - 21} 70) scale(.7)`}><WheelchairArt colour={white} /></g>)}
      </>);
    case "bays":
      return road(<>
        <rect x={mx(22, 26)} width="26" height="180" fill={c("footpath")} /><rect x={mx(46, 5)} width="5" height="180" fill={c("kerb")} />
        <path d={[4, 90, 176].map((y) => `M${mx(51, 52)} ${y}h52`).join("") + `M${mx(103)} 2V178`} stroke={c(spec.colour)} strokeWidth="4.4" />
        {spec.wheelchair ? <g transform={`translate(${mx(77) - 19} 28) scale(.64)`}><WheelchairArt colour={c(spec.colour)} /></g> : <Vehicle kind="car" x={mx(77)} y={47} k={1.35} />}
        {spec.wheelchair && <g transform={`translate(${mx(77) - 19} 114) scale(.64)`}><WheelchairArt colour={c(spec.colour)} /></g>}
        <Vehicle kind="car" x={mx(150)} y={118} k={1.35} focus />
      </>);
    case "cycle_crossing":
      return road(<>
        {[58, 112].map((y) => Array.from({ length: 10 }, (_, i) => <rect key={`${y}-${i}`} x={26 + i * 19.6} y={y} width="10" height="10" fill={white} />))}
        <CentreLine d="M120 0V48M120 132V180" w={3} />
        <Vehicle kind="bicycle" x={92} y={90} rotate={90} focus k={1.7} /><Vehicle kind="car" x={mx(72)} y={154} k={1.2} />
      </>);
    case "rail_approach":
      return road(<>
        {Array.from({ length: 14 }, (_, i) => <rect key={i} x={24 + i * 14} y="4" width="6" height="22" fill="#8a7d70" />)}<path d="M22 9H218M22 21H218" stroke="#2f2f33" strokeWidth="3.4" />
        <rect x="24" y="36" width="92" height="7" fill={white} /><path d="M117.4 36V180M123.4 36V180" stroke={white} strokeWidth="2.8" />
        <path d="M50 54 90 116M90 54 50 116" stroke={white} strokeWidth="6.4" />
        <g transform="translate(70 158) scale(1 2.1)"><text lang={spec.lang} textAnchor="middle" fontFamily={t.fonts.road} fontWeight="700" fontSize="15.5" fill={white}>{spec.word}</text></g>
      </>);
    case "object_stripes":
      return (
        <g>
          <rect width="240" height="180" fill={c("verge")} /><path d="M0 180 70 118H170L240 180Z" fill={c("asphalt")} />
          <path d="M20 18H220V44H20Z" fill={c("kerb")} stroke={INK} strokeOpacity=".3" /><rect x="36" y="21" width="58" height="20" fill={yellow} /><path d={Array.from({ length: 5 }, (_, i) => `M${44.7 + i * 11.6} 21V41`).join("")} stroke={black} strokeWidth="5.8" />
          <clipPath id="in-pier"><rect x="94" y="44" width="52" height="96" /></clipPath>
          <rect x="94" y="44" width="52" height="96" fill={yellow} />
          <g clipPath="url(#in-pier)" stroke={black} strokeWidth="11">{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M80 ${20 + i * 31}l80 -80`} />)}</g>
          <rect x="94" y="44" width="52" height="96" fill="none" stroke={INK} strokeWidth="1.5" />
        </g>
      );
  }
}
