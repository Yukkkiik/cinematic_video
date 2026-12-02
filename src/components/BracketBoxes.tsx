import React from "react";
import { interpolate } from "remotion";
import { keystrokeFrames } from "../animations/typing";
import type { Script } from "../scenes/script";
import { useScript } from "../scenes/script";
import { ADVANCE, colX, COLOR } from "../styles/tokens";

const BOX_H = 200;

// Bracket-match boxes (GL §4, crop_4.5): on from the closer's step-over until the next Enter,
// fading out over the first 12 f of the swoop.
export const bracketBoxOpacity = (
  s: Script,
  lineIdx: number,
  frame: number,
) => {
  const line = s.lines[lineIdx];
  const pair = line.typed?.bracketPair;
  if (!pair) return 0;
  const on = keystrokeFrames(s, line)[pair[1]];
  const enter = s.beats.find((b) => b.line === lineIdx)?.enter;
  // last beat (hook): the box stays until the outro
  if (enter == null) return frame >= on ? 1 : 0;
  return Math.min(
    frame >= on ? 1 : 0,
    interpolate(frame, [enter, enter + 12], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
};

export const BracketBoxes: React.FC<{ lineIdx: number; frame: number }> = ({
  lineIdx,
  frame,
}) => {
  const s = useScript();
  const line = s.lines[lineIdx];
  const pair = line.typed?.bracketPair;
  const opacity = bracketBoxOpacity(s, lineIdx, frame);
  if (!pair || opacity <= 0) return null;
  return (
    <>
      {pair.map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: colX(line.indent + i) + 2,
            top: -BOX_H / 2 + 6,
            width: ADVANCE - 4,
            height: BOX_H,
            border: `2px solid ${COLOR.bracketBox}`,
            borderRadius: 12,
            boxSizing: "border-box",
            opacity,
          }}
        />
      ))}
    </>
  );
};
