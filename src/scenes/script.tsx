// Shared data model for every code-editor composition (prototype, song, ...).
// A Script holds the text, timeline, camera keys and IDE extras; all components read it via context.
import React, { createContext, useContext } from "react";

export type Segment = [text: string, color: string];

export type TypedSpec = {
  start: number; // frame of the first typed char
  step?: number; // frames per char (default 6 = 10 c/s); may be fractional
  // typed-char index of an auto-inserted closer -> typed-char index of its opener
  autoClose: Record<number, number>;
  // typed-char indices of the bracket pair that gets the match box (from the closer's keystroke)
  bracketPair: [number, number] | null;
};

export type LineSpec = {
  segments: Segment[];
  indent: number;
  typed: TypedSpec | null; // null = pre-existing line
};

export type Beat = {
  line: number; // index into lines
  enter: number | null; // Enter keystroke frame (starts the swoop), null = last beat
  cursor: { core: string; glow: string };
  roll: [start: number, end: number]; // deg, linear drift across the beat
  swoop?: number; // multiplier on the swoop blur + darkening that ENDS on this beat (default 1)
  bloom?: number; // multiplier on bloom alpha while this beat's line is in focus (default 1)
};

// Wide framing (camera "end" pose or a mid-video breath).
export type WidePose = {
  pitchPct: number; // line pitch % H at the pivot
  roll: number;
  yaw: number;
  pitch: number;
  numColX: number; // line-number column left edge, fraction of W
  lineY: number; // fraction of H for the pivot line
};

// Breath: pull-out from the current beat to a wide pose, hold, push back in (GL §6.3).
export type Breath = {
  from: number; // pull-out starts
  wide: number; // wide pose reached
  holdUntil: number; // push-in starts
  back: number; // close-up regained (= Enter of the beat, so the swoop follows seamlessly)
  centerLine: number; // pivot line of the wide pose
  pose: WidePose;
};

export type Script = {
  planeWidth?: number; // editor plane width in doc px (default LAYOUT.planeWidth); widen for long lines
  lines: LineSpec[];
  beats: Beat[];
  timing: {
    jitter: number[]; // per-keystroke frame offsets, cycled
    glyphFade: number;
    swoop: number;
    swoopBlurPeak: number;
    swoopBlurMax: number;
    swoopDarken: number;
    colorCrossfade: number;
    gutterFade: number;
    keystrokeGhostLife: number;
    enterStreakLife: number;
    fadeIn: number;
    outroStart: number;
    outroEnd: number;
    fadeOut: [number, number];
  };
  camera: {
    perspective: number;
    anchorX: number;
    anchorY: number;
    landX: number;
    ecuPitchPct: number;
    creepPerSecond: number;
    followTau: number;
    yaw: number;
    pitch: number;
    end: WidePose;
  };
  breaths: Breath[];
  warnBadge: { line: number; text: string; fadeIn: [number, number] } | null;
  terminal: {
    offsetFromLastLine: number;
    tabs: string[];
    activeTab: number;
    prompt: string;
    logs: { label: string; color: string; text: string }[];
  };
  chrome: {
    activeTab: string;
    otherTab: string;
    breadcrumb: string[];
    fnName: string;
  };
};

const ScriptContext = createContext<Script | null>(null);

export const ScriptProvider: React.FC<{
  script: Script;
  children: React.ReactNode;
}> = ({ script, children }) => (
  <ScriptContext.Provider value={script}>{children}</ScriptContext.Provider>
);

export const useScript = (): Script => {
  const s = useContext(ScriptContext);
  if (!s) throw new Error("useScript() outside <ScriptProvider>");
  return s;
};
