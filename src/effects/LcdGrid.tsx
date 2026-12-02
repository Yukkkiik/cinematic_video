import React from "react";
import { useScript } from "../scenes/script";
import { LAYOUT } from "../styles/tokens";

const PITCH = 5; // doc px = 5 screen px at ECU (GL §7.5)
const GAP = 1.2;
const DARK = "rgba(0,0,0,0.25)"; // gaps darkened 25 %, black stays black

// Pixel grid attached to the editor plane, so it scales and rotates with the camera.
export const LcdGrid: React.FC<{ opacity: number }> = ({ opacity }) => {
  const { planeWidth = LAYOUT.planeWidth } = useScript();
  if (opacity <= 0) return null;
  const lines = (deg: number) =>
    `repeating-linear-gradient(${deg}deg, ${DARK} 0px, ${DARK} ${GAP}px, transparent ${GAP}px, transparent ${PITCH}px)`;
  return (
    <div
      style={{
        position: "absolute",
        left: LAYOUT.planeLeft,
        top: 0,
        width: planeWidth,
        height: LAYOUT.planeHeight,
        backgroundImage: `${lines(0)}, ${lines(90)}`,
        opacity,
      }}
    />
  );
};
