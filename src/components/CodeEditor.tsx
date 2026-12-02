import React from "react";
import { Easing, interpolate, interpolateColors } from "remotion";
import { beatIndexAt, cursorCol, lineCreatedFrame } from "../animations/typing";
import {
  Cam,
  breathProgress,
  outroProgress,
  wideProgress,
} from "../camera/camera-rig";
import { CursorGhosts } from "../effects/CursorGhosts";
import { LcdGrid } from "../effects/LcdGrid";
import { dofRadius, focusLineAt, swoopAt } from "../effects/optics";
import { Reflection } from "../effects/Reflection";
import { useScript } from "../scenes/script";
import { colX, COLOR, LAYOUT, LINE_PITCH, lineCenterY } from "../styles/tokens";
import { BracketBoxes } from "./BracketBoxes";
import { CodeLine } from "./CodeLine";
import { CodeText } from "./CodeText";
import { Cursor } from "./Cursor";
import { EditorChrome } from "./EditorChrome";
import { Terminal } from "./Terminal";

const SWOOP_EASE = Easing.bezier(0.65, 0, 0.35, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// The editor plane in document px. Everything here is flat; the camera rig moves the plane.
export const CodeEditor: React.FC<{ frame: number; cam: Cam }> = ({
  frame,
  cam,
}) => {
  const s = useScript();
  const { beats: BEATS, lines: LINES, timing: TIMING, camera: CAMERA } = s;
  const planeWidth = s.planeWidth ?? LAYOUT.planeWidth;
  const beat = beatIndexAt(s, frame);
  const { line: cursorLine } = BEATS[beat];
  const prev = BEATS[beat - 1];
  const enter = prev?.enter ?? -Infinity;
  const swoop = swoopAt(s, frame);
  const focus = focusLineAt(s, frame);

  // Blur radii are screen px; plane-space blur gets scaled by the camera, so divide by s.
  const outro = wideProgress(s, frame);
  // breath: nearly flat focus so every line stays readable in the wide shot
  const dofMul =
    1 - 0.4 * outroProgress(s, frame) - 0.85 * breathProgress(s, frame);
  const toDoc = (screenPx: number) => screenPx / cam.s;

  const bandY = swoop
    ? interpolate(
        SWOOP_EASE(swoop.t / TIMING.swoop),
        [0, 1],
        [
          lineCenterY(BEATS[swoop.beat].line),
          lineCenterY(BEATS[swoop.beat + 1].line),
        ],
      )
    : lineCenterY(cursorLine);

  const mid = enter + TIMING.swoop / 2;
  const half = TIMING.colorCrossfade / 2;
  const core = prev
    ? interpolateColors(
        frame,
        [mid - half, mid + half],
        [prev.cursor.core, BEATS[beat].cursor.core],
      )
    : BEATS[beat].cursor.core;
  const glow = prev
    ? interpolateColors(
        frame,
        [mid - half, mid + half],
        [prev.cursor.glow, BEATS[beat].cursor.glow],
      )
    : BEATS[beat].cursor.glow;
  // During a swoop the live cursor rides the band's eased path from the old line end to the
  // new line start, so it stays in frame with the camera (QA M3).
  const swoopT = swoop ? SWOOP_EASE(swoop.t / TIMING.swoop) : 1;
  const cursorX = interpolate(
    swoopT,
    [0, 1],
    [
      prev && swoop ? colX(cursorCol(s, prev.line, enter)) : 0,
      colX(cursorCol(s, cursorLine, frame)),
    ],
  );
  const cursorY = interpolate(
    swoopT,
    [0, 1],
    [prev && swoop ? lineCenterY(prev.line) : 0, lineCenterY(cursorLine)],
  );
  const cursorEl = (y: number) => (
    <Cursor x={cursorX} y={y} core={core} glow={glow} />
  );

  // One reflection at a time: old fades over Enter+0..12, new fades in over Enter+12..24.
  const reflections = [
    {
      line: cursorLine,
      opacity: prev
        ? interpolate(frame, [mid, enter + TIMING.swoop], [0, 1], clamp)
        : 1,
    },
    ...(prev
      ? [
          {
            line: prev.line,
            opacity: interpolate(frame, [enter, mid], [1, 0], clamp),
          },
        ]
      : []),
  ];

  const gridOpacity = interpolate(
    cam.s * CAMERA.ecuPitchPct,
    [6.5, 8],
    [0, 1],
    clamp,
  );
  const terminalBlur = interpolate(outro, [0, 1], [12, 6]);

  return (
    <div style={{ position: "absolute", left: 0, top: 0 }}>
      <EditorChrome blurPx={toDoc(5 * dofMul)} />
      {/* active-line band */}
      <div
        style={{
          position: "absolute",
          left: LAYOUT.planeLeft,
          top: bandY - LINE_PITCH / 2,
          width: planeWidth,
          height: LINE_PITCH,
          background: COLOR.band,
          borderTop: `2px solid ${COLOR.bandEdge}`,
          borderBottom: `2px solid ${COLOR.bandEdge}`,
          boxSizing: "border-box",
        }}
      />
      {LINES.map((_, i) =>
        frame >= lineCreatedFrame(s, i) ? (
          <CodeLine
            key={i}
            lineIdx={i}
            frame={frame}
            active={i === focus}
            blurPx={toDoc(dofRadius(i - focus) * dofMul)}
          />
        ) : null,
      )}
      {reflections.map((r) => (
        <Reflection key={r.line} lineIdx={r.line} opacity={r.opacity}>
          <CodeText lineIdx={r.line} frame={frame} />
          <BracketBoxes lineIdx={r.line} frame={frame} />
          {r.line === cursorLine ? cursorEl(0) : null}
        </Reflection>
      ))}
      {/* bloom: blurred additive copies of the in-focus line, 12 px @ 30 % + 28 px @ 35 % (GL §7.3, QA m1) */}
      {[
        { r: 12, a: 0.3 },
        { r: 28, a: 0.35 },
      ].map(({ r, a: a0 }) => {
        const a = a0 * (BEATS[beat].bloom ?? 1);
        return (
          <div
            key={r}
            style={{
              position: "absolute",
              left: 0,
              top: lineCenterY(focus),
              filter: `blur(${toDoc(r)}px)`,
              opacity: a,
              mixBlendMode: "plus-lighter",
            }}
          >
            <CodeText lineIdx={focus} frame={frame} />
          </div>
        );
      })}
      <CursorGhosts frame={frame} beat={beat} />
      {cursorEl(cursorY)}
      <Terminal blurPx={toDoc(terminalBlur)} />
      <LcdGrid opacity={gridOpacity} />
    </div>
  );
};
