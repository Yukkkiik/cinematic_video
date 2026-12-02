import React from "react";
import { interpolate } from "remotion";
import { cursorCol, lastKeystroke } from "../animations/typing";
import { Cursor } from "../components/Cursor";
import { useScript } from "../scenes/script";
import { ADVANCE, colX, lineCenterY } from "../styles/tokens";

const KEY_ALPHA = [0.5, 0.25, 0.1];
const ENTER_ALPHA = [0.6, 0.4, 0.25, 0.1];
const STREAK_SPACING = 0.22;

// Keystroke smear (3 ghosts behind the cursor, 6 f life) and Enter streak
// (4 ghosts on the path old cursor -> new line start, gone by Enter + 12). GL §5.
export const CursorGhosts: React.FC<{ frame: number; beat: number }> = ({
  frame,
  beat,
}) => {
  const s = useScript();
  const { timing } = s;
  const { line, cursor } = s.beats[beat];
  const ghosts: React.ReactNode[] = [];

  const k = lastKeystroke(s, line, frame);
  if (k && frame - k.frame < timing.keystrokeGhostLife) {
    const life = 1 - (frame - k.frame) / timing.keystrokeGhostLife;
    const x = colX(cursorCol(s, line, frame));
    KEY_ALPHA.forEach((a, j) =>
      ghosts.push(
        <Cursor
          key={`k${j}`}
          x={x - (j + 1) * 0.25 * ADVANCE}
          y={lineCenterY(line)}
          core={cursor.core}
          glow="transparent"
          opacity={a * life}
        />,
      ),
    );
  }

  const prev = s.beats[beat - 1];
  if (prev && prev.enter !== null) {
    const e = prev.enter;
    const life = interpolate(frame, [e, e + timing.enterStreakLife], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    if (life > 0) {
      const from = {
        x: colX(cursorCol(s, prev.line, e)),
        y: lineCenterY(prev.line),
      };
      const to = { x: colX(s.lines[line].indent), y: lineCenterY(line) };
      ENTER_ALPHA.forEach((a, j) => {
        // Evenly spaced from the old cursor toward the new line, brightest first (78/56/34/12 %).
        const t = 1 - (j + 1) * STREAK_SPACING; // 1 = old position
        ghosts.push(
          <Cursor
            key={`e${j}`}
            x={to.x + (from.x - to.x) * t}
            y={to.y + (from.y - to.y) * t}
            core={prev.cursor.core}
            glow={prev.cursor.glow}
            opacity={a * life}
          />,
        );
      });
    }
  }
  return <>{ghosts}</>;
};
