// Design tokens from docs/MOTION_DESIGN_GUIDELINE.md (GL) and docs/PROTOTYPE_PLAN.md (plan).
// Reusable by the 57 s production.
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fira Mono 400 (chrome) + 500 (code), local OFL files (public/fonts, mozilla/Fira 3.135).
// loadFont holds the render (delayRender) until each face is loaded. Works offline.
export const FONT_FAMILY = "Fira Mono";
loadFont({
  family: FONT_FAMILY,
  url: staticFile("fonts/FiraMono-Regular.woff2"),
  weight: "400",
});
loadFont({
  family: FONT_FAMILY,
  url: staticFile("fonts/FiraMono-Medium.woff2"),
  weight: "500",
});

export const COLOR = {
  bg: "#000000",
  plane: "#03070A",
  keyword: "#B06CEC",
  fn: "#05A6EB",
  object: "#02B482",
  arg: "#F07E09",
  method: "#B771F2",
  dot: "#656CDF",
  string: "#E42D29",
  bracket: "#F7B44A",
  op: "#656CDF",
  lineNum: "#3A4650",
  lineNumActive: "#8FA3AD",
  gutterBar: "#02B482",
  chromeText: "#9AA0A6",
  chromeAccentRed: "#E42D29",
  chromeAccentYellow: "#F7B44A",
  tsChipBg: "#1F9D3A",
  tsChipText: "#E6F5EA",
  warnBg: "#0F0800",
  warnBorder: "#745A00",
  warnText: "#C99A00",
  bracketBox: "rgba(247, 180, 74, 0.4)",
  termPrompt: "#C8CDD2",
  termWarn: "#E8B000",
  termInfo: "#02B482",
  band: "#070F17", // QA round 1: rendered target ~(5,11,18) from full_1.0
  bandEdge: "#0E1A24",
} as const;

// Typography in document space (ECU scale = 1). Fira Mono advance is 600/1000 em,
// so cursor x is col * ADVANCE without DOM measurement.
export const ADVANCE = 92;
export const FONT_SIZE = ADVANCE / 0.6; // 153.33 px
export const LINE_PITCH = 240;
export const CHROME_FONT_SIZE = 70;
export const BADGE_FONT_SIZE = 84;

// Editor layout, document px (GL §3, plan §6).
export const LAYOUT = {
  numWidth: 184,
  gutterX: 230,
  gutterW: 8,
  gutterH: 216,
  codeX: 276,
  line0Y: 1000, // centre of line 01
  cursorW: 22,
  cursorH: 150,
  glyphCenterOffset: 8, // visual centre of glyphs below line-box centre (est.)
  planeLeft: -900,
  planeWidth: 4400,
  planeHeight: 4600,
} as const;

export const lineCenterY = (lineIdx: number) =>
  LAYOUT.line0Y + lineIdx * LINE_PITCH;
export const colX = (col: number) => LAYOUT.codeX + col * ADVANCE;
