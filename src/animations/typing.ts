// Deterministic typing timeline: keystroke frames, glyph appear frames, cursor position.
import { interpolate } from "remotion";
import type { LineSpec, Script } from "../scenes/script";

export const lineText = (line: LineSpec) =>
  line.segments.map(([t]) => t).join("");

export const lineColors = (line: LineSpec) =>
  line.segments.flatMap(([t, c]) => Array.from(t, () => c));

// Frame of keystroke i: S + round(step*i) + J[i mod 6] (plan §3).
export const keystrokeFrames = (s: Script, line: LineSpec): number[] => {
  if (!line.typed) return [];
  const n = lineText(line).length - line.indent;
  const { start, step = 6 } = line.typed;
  const { jitter } = s.timing;
  return Array.from(
    { length: n },
    (_, i) => start + Math.round(step * i) + jitter[i % jitter.length],
  );
};

// Frame on which the glyph at column `col` appears (-Infinity = always there).
export const glyphAppearFrame = (
  s: Script,
  line: LineSpec,
  col: number,
): number => {
  if (!line.typed || col < line.indent) return -Infinity;
  const i = col - line.indent;
  const src = line.typed.autoClose[i] ?? i;
  return keystrokeFrames(s, line)[src];
};

// Frame the line is created (Enter of the previous beat). Pre-existing lines: -Infinity.
// A typed line without a beat (the closing brace) is created at its first keystroke.
export const lineCreatedFrame = (s: Script, lineIdx: number): number => {
  const b = s.beats.findIndex((x) => x.line === lineIdx);
  if (b < 0) return s.lines[lineIdx].typed?.start ?? -Infinity;
  if (b === 0) return -Infinity;
  return s.beats[b - 1].enter as number;
};

export const beatIndexAt = (s: Script, frame: number): number => {
  let b = 0;
  for (let i = 1; i < s.beats.length; i++) {
    if (frame >= (s.beats[i - 1].enter as number)) b = i;
  }
  return b;
};

// Number of keystrokes done on the line at `frame`.
export const keystrokesDone = (s: Script, line: LineSpec, frame: number) =>
  keystrokeFrames(s, line).filter((t) => t <= frame).length;

export const cursorCol = (s: Script, lineIdx: number, frame: number) => {
  const line = s.lines[lineIdx];
  return line.indent + keystrokesDone(s, line, frame);
};

// Continuous cursor column (linear between keystrokes), used as the camera follow target.
export const cursorColSmooth = (s: Script, lineIdx: number, frame: number) => {
  const line = s.lines[lineIdx];
  const ks = keystrokeFrames(s, line);
  if (ks.length === 0 || frame < ks[0]) return line.indent;
  if (ks.length === 1) return line.indent + 1;
  return interpolate(
    frame,
    ks,
    ks.map((_, i) => line.indent + i + 1),
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
};

// Most recent keystroke (typed or step-over) on the line at or before `frame`.
export const lastKeystroke = (s: Script, lineIdx: number, frame: number) => {
  const ks = keystrokeFrames(s, s.lines[lineIdx]);
  let k = -1;
  ks.forEach((t, i) => {
    if (t <= frame) k = i;
  });
  return k < 0 ? null : { index: k, frame: ks[k] };
};
