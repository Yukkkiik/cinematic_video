import React from "react";
import { interpolate } from "remotion";
import { lineText } from "../animations/typing";
import { useScript } from "../scenes/script";
import {
  BADGE_FONT_SIZE,
  colX,
  COLOR,
  FONT_FAMILY,
  LAYOUT,
} from "../styles/tokens";

const H = 130;

// Inline warn pill, left edge one advance right of the line's last char (plan §6).
export const WarnBadge: React.FC<{ frame: number }> = ({ frame }) => {
  const { lines, warnBadge } = useScript();
  if (!warnBadge) return null;
  const opacity = interpolate(frame, warnBadge.fadeIn, [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (opacity <= 0) return null;
  const endCol = lineText(lines[warnBadge.line]).length;
  return (
    <div
      style={{
        position: "absolute",
        left: colX(endCol + 1),
        top: -H / 2 + LAYOUT.glyphCenterOffset,
        height: H,
        padding: "0 32px",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        background: COLOR.warnBg,
        border: `2px solid ${COLOR.warnBorder}`,
        borderRadius: 24,
        color: COLOR.warnText,
        fontFamily: FONT_FAMILY,
        fontWeight: 500,
        fontSize: BADGE_FONT_SIZE,
        whiteSpace: "pre",
        opacity,
      }}
    >
      {warnBadge.text}
    </div>
  );
};
