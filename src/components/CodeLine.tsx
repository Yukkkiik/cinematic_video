import React from "react";
import { interpolate } from "remotion";
import { keystrokeFrames } from "../animations/typing";
import { useScript } from "../scenes/script";
import {
  COLOR,
  FONT_FAMILY,
  FONT_SIZE,
  LAYOUT,
  LINE_PITCH,
  lineCenterY,
} from "../styles/tokens";
import { BracketBoxes } from "./BracketBoxes";
import { CodeText } from "./CodeText";
import { WarnBadge } from "./WarnBadge";

// Zero-padded line number, right-aligned in x 0-184 (REF §4 chrome).
const LineNumber: React.FC<{ n: number; active: boolean }> = ({
  n,
  active,
}) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      top: -LINE_PITCH / 2,
      width: LAYOUT.numWidth,
      textAlign: "right",
      lineHeight: `${LINE_PITCH}px`,
      fontFamily: FONT_FAMILY,
      fontWeight: 400,
      fontSize: FONT_SIZE,
      color: active ? COLOR.lineNumActive : COLOR.lineNum,
    }}
  >
    {String(n).padStart(2, "0")}
  </div>
);

// Green change bar, appears with the line's first typed char (4 f fade).
const GutterBar: React.FC<{ lineIdx: number; frame: number }> = ({
  lineIdx,
  frame,
}) => {
  const s = useScript();
  const ks = keystrokeFrames(s, s.lines[lineIdx]);
  if (ks.length === 0) return null;
  const opacity = interpolate(
    frame,
    [ks[0], ks[0] + s.timing.gutterFade],
    [0, 0.8],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  return (
    <div
      style={{
        position: "absolute",
        left: LAYOUT.gutterX,
        top: -LAYOUT.gutterH / 2,
        width: LAYOUT.gutterW,
        height: LAYOUT.gutterH,
        background: COLOR.gutterBar,
        opacity,
      }}
    />
  );
};

// A full editor line in document space, origin at the line centre. DOF blur on the whole line.
export const CodeLine: React.FC<{
  lineIdx: number;
  frame: number;
  active: boolean;
  blurPx: number; // document px
}> = ({ lineIdx, frame, active, blurPx }) => {
  const { warnBadge } = useScript();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: lineCenterY(lineIdx),
        filter: blurPx > 0.05 ? `blur(${blurPx}px)` : undefined,
      }}
    >
      <LineNumber n={lineIdx + 1} active={active} />
      <GutterBar lineIdx={lineIdx} frame={frame} />
      <CodeText lineIdx={lineIdx} frame={frame} />
      <BracketBoxes lineIdx={lineIdx} frame={frame} />
      {warnBadge && lineIdx === warnBadge.line ? (
        <WarnBadge frame={frame} />
      ) : null}
    </div>
  );
};
