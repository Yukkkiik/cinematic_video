import React from "react";
import { interpolate } from "remotion";
import { glyphAppearFrame, lineColors, lineText } from "../animations/typing";
import { useScript } from "../scenes/script";
import {
  ADVANCE,
  FONT_FAMILY,
  FONT_SIZE,
  LAYOUT,
  LINE_PITCH,
} from "../styles/tokens";

// One code line's glyphs, top-left at (codeX, -pitch/2) relative to the line centre.
// New glyphs fade in over 4 f with a trailing smear (GL §4).
export const CodeText: React.FC<{ lineIdx: number; frame: number }> = ({
  lineIdx,
  frame,
}) => {
  const s = useScript();
  const line = s.lines[lineIdx];
  const text = lineText(line);
  const colors = lineColors(line);
  return (
    <div
      style={{
        position: "absolute",
        left: LAYOUT.codeX,
        top: -LINE_PITCH / 2,
        height: LINE_PITCH,
        lineHeight: `${LINE_PITCH}px`,
        fontFamily: FONT_FAMILY,
        fontWeight: 500,
        fontSize: FONT_SIZE,
        fontVariantLigatures: "none",
        whiteSpace: "pre",
      }}
    >
      {Array.from(text, (ch, col) => {
        const t0 = glyphAppearFrame(s, line, col);
        if (frame < t0) {
          return <span key={col}> </span>;
        }
        const p =
          t0 === -Infinity
            ? 1
            : interpolate(frame, [t0, t0 + s.timing.glyphFade], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
        return (
          <span
            key={col}
            style={{ position: "relative", color: colors[col], opacity: p }}
          >
            {ch}
            {p < 1 ? (
              // trailing smear: two fading copies on the side the cursor came from
              <>
                <span
                  style={{
                    position: "absolute",
                    left: -0.2 * ADVANCE,
                    opacity: 0.4 * (1 - p),
                  }}
                >
                  {ch}
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: -0.4 * ADVANCE,
                    opacity: 0.2 * (1 - p),
                  }}
                >
                  {ch}
                </span>
              </>
            ) : null}
          </span>
        );
      })}
    </div>
  );
};
