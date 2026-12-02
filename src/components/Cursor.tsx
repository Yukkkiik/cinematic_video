import React from "react";
import { LAYOUT } from "../styles/tokens";

// Solid bar cursor, never blinks (REF §5.3). Positioned by its centre in document px.
// Glow (QA round 1): halo 16 px at 60 % of the core hue plus a wider halo in the beat's glow colour (GL §5).
export const Cursor: React.FC<{
  x: number;
  y: number;
  core: string;
  glow: string;
  opacity?: number;
}> = ({ x, y, core, glow, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x - LAYOUT.cursorW / 2,
      top: y - LAYOUT.cursorH / 2 + LAYOUT.glyphCenterOffset,
      width: LAYOUT.cursorW,
      height: LAYOUT.cursorH,
      background: core,
      opacity,
      boxShadow: `0 0 16px 4px ${core}99, 0 0 44px 12px ${glow}`,
    }}
  />
);
