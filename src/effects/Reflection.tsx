import React from "react";
import { LINE_PITCH, lineCenterY } from "../styles/tokens";

const AXIS_BELOW_CENTER = 90; // mirror axis, doc px below the line centre (tuned on full_1.0)
const FADE = 120; // linear fade to 0 over 120 px (GL §7.4)

// Mirrored copy of the active line under its band: 55 % at top, 3 px blur, brightness 0.8 (QA round 1).
// Children are drawn in line-local coords (origin = line centre).
export const Reflection: React.FC<{
  lineIdx: number;
  opacity: number;
  children: React.ReactNode;
}> = ({ lineIdx, opacity, children }) => {
  if (opacity <= 0) return null;
  const cy = lineCenterY(lineIdx);
  const top = cy + LINE_PITCH / 2; // starts at the band's bottom edge
  return (
    <div
      style={{
        position: "absolute",
        left: -1000,
        top,
        width: 7000,
        height: FADE,
        overflow: "hidden",
        opacity: 0.55 * opacity,
        maskImage: `linear-gradient(to bottom, black 0px, transparent ${FADE}px)`,
        filter: "blur(3px) brightness(0.8)",
      }}
    >
      {/* line centre mirrored about axis a: cy -> 2a - cy, flipped */}
      <div
        style={{
          position: "absolute",
          left: 1000,
          top: 2 * (cy + AXIS_BELOW_CENTER) - cy - top,
          transform: "scaleY(-1)",
        }}
      >
        {children}
      </div>
    </div>
  );
};
