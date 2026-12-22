import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { RegionConfig } from "../content/schema";
import { ui } from "../i18n/ui";
import { RoundaboutBase } from "../render/Scene";
import { INK, OVERLAY } from "../render/shared";
import { Vehicle } from "../render/Vehicle";
import { usePrefs } from "./prefs";

const STEPS = [0.04, 0.17, 0.4, 0.62, 0.78, 0.96];
const LOOP_MS = 7000;

/** Enter, go round, take the third exit. Built from the region's side of the road, not mirrored. */
export function roundaboutPath(keeps: "left" | "right") {
  const s = keeps === "left" ? 1 : -1;
  const x = (n: number) => 120 + s * n;
  const sweep = keeps === "left" ? 1 : 0;
  return `M${x(-13)} 192V152Q${x(-13)} 136 ${x(-26)} 127A45.2 45.2 0 1 ${sweep} ${x(37)} 64Q${x(45)} 77 ${x(60)} 77H${x(134)}`;
}

export function Roundabout({ config, alt }: { config: RegionConfig; alt: string }) {
  const { t } = usePrefs();
  const id = useId();
  const path = useRef<SVGPathElement>(null);
  const [playing, setPlaying] = useState(true);
  const [at, setAt] = useState(STEPS[1]!);
  const [pose, setPose] = useState({ x: 107, y: 150, a: 0 });

  useLayoutEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false); }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = 0, last = performance.now();
    const tick = (now: number) => { const d = now - last; last = now; setAt((v) => (v + d / LOOP_MS) % 1); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  // Before paint, so the car never shows at its starting guess and then jumps.
  useLayoutEffect(() => {
    const p = path.current;
    if (!p) return;
    const len = p.getTotalLength(), l = at * len;
    const a = p.getPointAtLength(Math.max(0, l - 3)), b = p.getPointAtLength(Math.min(len, l + 3)), c = p.getPointAtLength(l);
    setPose({ x: c.x, y: c.y, a: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90 });
  }, [at]);

  const arrows = config.trafficKeeps === "left" ? [[75, 90, 0], [120, 45, 90], [165, 90, 180]] : [[165, 90, 0], [120, 45, -90], [75, 90, 180]];
  return (
    <>
      <div className="pic">
        <svg className="visual" viewBox="0 0 240 180" role="img" aria-labelledby={id} preserveAspectRatio="xMidYMid slice">
          <title id={id}>{alt}</title>
          <RoundaboutBase />
          <path ref={path} d={roundaboutPath(config.trafficKeeps)} fill="none" stroke={OVERLAY} strokeWidth="3" strokeDasharray="3 6" />
          {arrows.map(([x, y, r]) => <path key={r} d="M-6 6 0 -7 6 6 0 2Z" transform={`translate(${x} ${y}) rotate(${r})`} fill={OVERLAY} stroke={INK} strokeWidth="1.4" />)}
          <Vehicle kind="car" x={pose.x} y={pose.y} rotate={pose.a} k={0.62} focus />
        </svg>
      </div>
      <div className="play" style={{ paddingTop: 16 }}>
        <button type="button" className="btn small" onClick={() => setPlaying((v) => !v)}>{t(playing ? ui.pause : ui.play)}</button>
        <button type="button" className="btn small" onClick={() => { setPlaying(false); setAt((v) => STEPS.find((x) => x > v + 0.01) ?? STEPS[0]!); }}>{t(ui.next)}</button>
      </div>
    </>
  );
}
