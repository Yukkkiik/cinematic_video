import React from "react";
import { AbsoluteFill } from "remotion";

// Screen-space multiply: 0 % inside 55 % of the half-diagonal, -20 % at the corners,
// smoothstep falloff (plan §5 DD). Black overlay at alpha a == multiply by (1 - a).
const stops = [0, 0.25, 0.5, 0.75, 1].map((t) => {
  const a = 0.2 * t * t * (3 - 2 * t);
  return `rgba(0,0,0,${a.toFixed(3)}) ${(55 + 45 * t).toFixed(1)}%`;
});

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle farthest-corner at 50% 50%, transparent 0%, ${stops.join(", ")})`,
    }}
  />
);
