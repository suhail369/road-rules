import { useId } from "react";
import type { VisualSpec } from "../content/schema";
import { Marking } from "./Marking";
import { PendingIllustration } from "./PendingIllustration";
import { RoadSegment } from "./RoadSegment";
import { Scene } from "./Scene";
import { Sign, signViewBox } from "./Sign";

/** Draws any visual spec as one labelled SVG. */
export function Visual({ visual, alt }: { visual: VisualSpec; alt: string }) {
  const id = useId();
  const box = visual.kind === "sign" ? signViewBox(visual.spec) : "0 0 240 180";
  return (
    <svg className={`visual visual-${visual.kind}`} viewBox={box} role="img" aria-labelledby={id} preserveAspectRatio={visual.kind === "sign" ? "xMidYMid meet" : "xMidYMid slice"}>
      <title id={id}>{alt}</title>
      {visual.kind === "sign" && <Sign spec={visual.spec} />}
      {visual.kind === "road" && <RoadSegment spec={visual.spec} />}
      {visual.kind === "marking" && <Marking spec={visual.spec} />}
      {visual.kind === "scene" && <Scene spec={visual.spec} />}
      {visual.kind === "pending" && <PendingIllustration />}
    </svg>
  );
}
