// Script, timeline and camera keys for CinematicCodePrototype (docs/PROTOTYPE_PLAN.md).
// All frames at 60 fps.
import { COLOR } from "../styles/tokens";
import type { Beat, LineSpec, Script } from "./script";

const C = COLOR;

export const LINES: LineSpec[] = [
  {
    // 01 pre-existing
    segments: [
      ["export", C.keyword],
      [" ", C.op],
      ["function", C.keyword],
      [" ", C.op],
      ["create", C.fn],
      ["()", C.bracket],
      [" ", C.op],
      ["{", C.bracket],
    ],
    indent: 0,
    typed: null,
  },
  {
    // 02 "let idea = dream();"
    segments: [
      ["  ", C.op],
      ["let", C.keyword],
      [" ", C.op],
      ["idea", C.object],
      [" ", C.op],
      ["=", C.op],
      [" ", C.op],
      ["dream", C.fn],
      ["()", C.bracket],
      [";", C.op],
    ],
    indent: 2,
    typed: { start: 6, autoClose: { 17: 16 }, bracketPair: [16, 17] },
  },
  {
    // 03 'idea.paint("neon");'
    segments: [
      ["  ", C.op],
      ["idea", C.object],
      [".", C.dot],
      ["paint", C.method],
      ["(", C.bracket],
      ['"neon"', C.string],
      [")", C.bracket],
      [";", C.op],
    ],
    indent: 2,
    typed: {
      start: 162,
      autoClose: { 17: 10, 16: 11 },
      bracketPair: [10, 17],
    },
  },
  {
    // 04 "return light(idea);"
    segments: [
      ["  ", C.op],
      ["return", C.keyword],
      [" ", C.op],
      ["light", C.fn],
      ["(", C.bracket],
      ["idea", C.arg],
      [")", C.bracket],
      [";", C.op],
    ],
    indent: 2,
    typed: { start: 308, autoClose: { 17: 12 }, bracketPair: [12, 17] },
  },
  {
    // 05 "}"
    segments: [["}", C.bracket]],
    indent: 0,
    typed: { start: 462, autoClose: {}, bracketPair: null },
  },
];

export const BEATS: Beat[] = [
  {
    line: 1,
    enter: 138,
    cursor: { core: "#86F6DB", glow: "#31645D" },
    roll: [6, 5],
  },
  {
    line: 2,
    enter: 284,
    cursor: { core: "#05A6EB", glow: "#0A4A66" },
    roll: [-8, -6],
  },
  {
    line: 3,
    enter: 432,
    cursor: { core: "#F7B44A", glow: "#6A4A14" },
    roll: [-14, -11],
  },
  {
    line: 4,
    enter: null,
    cursor: { core: "#F2F5F7", glow: "#5E6670" },
    roll: [-6, -6],
  },
];

export const TIMING = {
  typingStep: 6, // 10 c/s
  jitter: [0, 1, -1, 1, 0, -1],
  glyphFade: 4,
  swoop: 24,
  swoopBlurPeak: 10, // Enter + 10
  swoopBlurMax: 12, // screen px
  swoopDarken: 0.65,
  colorCrossfade: 6, // centred on Enter + 12
  badgeIn: [126, 133] as [number, number],
  gutterFade: 4,
  keystrokeGhostLife: 6,
  enterStreakLife: 12,
  fadeIn: 30,
  outroStart: 466, // QA m7: was 474; pull-back starts 4 f after `}` so the camera never stops
  outroEnd: 569,
  fadeOut: [552, 593] as [number, number],
};

export const CAMERA = {
  perspective: 2400, // px, DD: tuned on acceptance stills
  anchorX: 0.65, // follow target, fraction of W
  anchorY: 0.54,
  landX: 0.45, // cursor x after each swoop
  ecuPitchPct: 12.5,
  creepPerSecond: 0.01,
  followTau: 5, // frames, first-order lag
  yaw: 20,
  pitch: 10,
  end: {
    pitchPct: 5.5,
    roll: -3,
    yaw: 24,
    pitch: 14,
    numColX: 0.12, // QA m5: 0.06 clipped 01/02 at the left edge // line-number column left edge, fraction of W
    l05Y: 0.4,
  },
};

export const WARN_BADGE = { line: 1, text: "warn: unbounded" };

export const TERMINAL = {
  offsetFromLastLine: 1440,
  tabs: ["PROBLEMS", "OUTPUT", "TERMINAL", "DEBUG CONSOLE"],
  activeTab: 2,
  prompt: "~/studio (main*) $ npx tsx create.ts",
  logs: [
    { label: "warn", color: COLOR.termWarn, text: " dream() is unbounded" },
    { label: "info", color: COLOR.termInfo, text: ' idea painted "neon"' },
    { label: "info", color: COLOR.termInfo, text: " light(idea) returned" },
  ],
};

export const CHROME = {
  activeTab: "create.ts",
  otherTab: "imagine.ts",
  breadcrumb: ["src", "create.ts"],
  fnName: "create",
};

// Adapter: the prototype as a generic Script (breaths none; end.l05Y -> WidePose.lineY).
export const PROTOTYPE_SCRIPT: Script = {
  lines: LINES,
  beats: BEATS,
  timing: {
    jitter: TIMING.jitter,
    glyphFade: TIMING.glyphFade,
    swoop: TIMING.swoop,
    swoopBlurPeak: TIMING.swoopBlurPeak,
    swoopBlurMax: TIMING.swoopBlurMax,
    swoopDarken: TIMING.swoopDarken,
    colorCrossfade: TIMING.colorCrossfade,
    gutterFade: TIMING.gutterFade,
    keystrokeGhostLife: TIMING.keystrokeGhostLife,
    enterStreakLife: TIMING.enterStreakLife,
    fadeIn: TIMING.fadeIn,
    outroStart: TIMING.outroStart,
    outroEnd: TIMING.outroEnd,
    fadeOut: TIMING.fadeOut,
  },
  camera: {
    perspective: CAMERA.perspective,
    anchorX: CAMERA.anchorX,
    anchorY: CAMERA.anchorY,
    landX: CAMERA.landX,
    ecuPitchPct: CAMERA.ecuPitchPct,
    creepPerSecond: CAMERA.creepPerSecond,
    followTau: CAMERA.followTau,
    yaw: CAMERA.yaw,
    pitch: CAMERA.pitch,
    end: {
      pitchPct: CAMERA.end.pitchPct,
      roll: CAMERA.end.roll,
      yaw: CAMERA.end.yaw,
      pitch: CAMERA.end.pitch,
      numColX: CAMERA.end.numColX,
      lineY: CAMERA.end.l05Y,
    },
  },
  breaths: [],
  warnBadge: { ...WARN_BADGE, fadeIn: TIMING.badgeIn },
  terminal: TERMINAL,
  chrome: CHROME,
};
