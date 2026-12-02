// Script for CinematicCodeSong (docs/SONG_PLAN.md).
// Isi LYRICS di bawah. Tiap kata/frasa lirikmu otomatis jadi nama kode bergaya camelCase
// ("my confession" -> myConfession), disusun jadi kode, lalu diwarnai dan diketik sesuai lagu.
import { colX, COLOR } from "../styles/tokens";
import {
  CLOSING_BRACE_FRAME,
  SONG_BREATH,
  SONG_LINES,
  typingStep,
} from "./song-data";
import type { Beat, LineSpec, Script, Segment } from "./script";

// ===== ISI KATAMU DI SINI =====
// 8 baris, urut sesuai lagu (baris 4 = sebelum jeda, baris 8 = hook).
// Tiap baris = daftar potongan lirik. Jumlah potongan menentukan bentuk kodenya:
//   1 potongan : imHere();
//   2 potongan : const imHere = withMyConfession();
//   3 potongan : gotNothing.toHide(noMore);
//   4 potongan : const iDontKnow = whereTo.start(now);
// Baris 8 (hook) otomatis diawali "return". Hanya huruf dan angka yang dipakai; tanda baca dibuang.
export const LYRICS: string[][] = [
  ["I'm here", "with my confession"],
  ["Got nothing", "to hide", "no more"],
  ["I don't know", "where to start"],
  ["But to show you", "the shape", "of my heart"],
  ["I'm looking back", "on things", "I've done"],
  ["I never wanna play", "the same", "old part"],
  ["I'll keep you", "in the dark"],
  ["Now let me show you", "the shape", "of my heart"],
];

const camel = (phrase: string, i: number): string => {
  const words = phrase
    .replace(/[^A-Za-z0-9\s]/g, "")
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length || /^\d/.test(words[0]))
    throw new Error(
      `LYRICS[${i}]: "${phrase}" tidak bisa jadi nama (kosong atau diawali angka)`,
    );
  return words
    .map((w, k) =>
      k ? w[0].toUpperCase() + w.slice(1) : w[0].toLowerCase() + w.slice(1),
    )
    .join("");
};

const SHAPES: Record<number, (n: string[]) => string> = {
  1: ([a]) => `${a}();`,
  2: ([a, b]) => `const ${a} = ${b}();`,
  3: ([a, b, c]) => `${a}.${b}(${c});`,
  4: ([a, b, c, d]) => `const ${a} = ${b}.${c}(${d});`,
};

const toCode = (chunks: string[], i: number): string => {
  const shape = SHAPES[chunks.length];
  if (!shape)
    throw new Error(`LYRICS[${i}]: ${chunks.length} potongan, harus 1-4`);
  const code = shape(chunks.map((c) => camel(c, i)));
  return i === LYRICS.length - 1 ? `return ${code}` : code;
};

const CODE_LINES = LYRICS.map(toCode);

const C = COLOR;
const MINT = { core: "#86F6DB", glow: "#31645D" };
const BLUE = { core: "#05A6EB", glow: "#0A4A66" };
const AMBER = { core: "#F7B44A", glow: "#6A4A14" };
const WHITE = { core: "#F2F5F7", glow: "#5E6670" };

const seg = (text: string, color: string): Segment => [text, color];
const INDENT = 2;
const IND = seg(" ".repeat(INDENT), C.op);

const KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "await",
  "async",
  "return",
  "if",
  "else",
  "for",
  "of",
  "new",
  "throw",
  "function",
  "true",
  "false",
  "null",
]);
const DECLARE = new Set(["const", "let", "var"]);

// Minimal highlighter: strings, keywords, calls (fn / .method), objects before ".", brackets.
const tokenize = (src: string): Segment[] => {
  const out: Segment[] = [];
  const sig = (from: number, dir: 1 | -1) => {
    for (let k = from; k >= 0 && k < src.length; k += dir)
      if (!/\s/.test(src[k])) return src[k];
    return "";
  };
  let i = 0;
  let lastWord = "";
  while (i < src.length) {
    const ch = src[i];
    let j = i + 1;
    if (ch === '"') {
      while (j < src.length && src[j] !== '"') j += src[j] === "\\" ? 2 : 1;
      j = Math.min(j + 1, src.length);
      out.push(seg(src.slice(i, j), C.string));
    } else if (/\s/.test(ch)) {
      while (j < src.length && /\s/.test(src[j])) j++;
      out.push(seg(src.slice(i, j), C.op));
    } else if (/[A-Za-z_$]/.test(ch)) {
      while (j < src.length && /[\w$]/.test(src[j])) j++;
      const word = src.slice(i, j);
      const prev = sig(i - 1, -1);
      const next = sig(j, 1);
      const color = KEYWORDS.has(word)
        ? C.keyword
        : next === "("
          ? prev === "."
            ? C.method
            : C.fn
          : prev === "."
            ? C.method
            : next === "." || DECLARE.has(lastWord)
              ? C.object
              : C.arg;
      out.push(seg(word, color));
      lastWord = word;
    } else if (/\d/.test(ch)) {
      while (j < src.length && /[\d.]/.test(src[j])) j++;
      out.push(seg(src.slice(i, j), C.arg));
    } else if (src.startsWith("=>", i)) {
      j = i + 2;
      out.push(seg("=>", C.keyword));
    } else {
      out.push(
        seg(ch, ch === "." ? C.dot : "()[]{}".includes(ch) ? C.bracket : C.op),
      );
    }
    i = j;
  }
  return out;
};

// Closers that appear together with their opener, and the bracket pair that gets the match box.
const pairing = (src: string) => {
  const autoClose: Record<number, number> = {};
  const stack: number[] = [];
  let quote = -1;
  let last: [number, number] | null = null;
  for (let k = 0; k < src.length; k++) {
    const c = src[k];
    if (quote >= 0) {
      if (c === "\\") k++;
      else if (c === '"') {
        autoClose[k] = quote;
        quote = -1;
      }
    } else if (c === '"') quote = k;
    else if ("([{".includes(c)) stack.push(k);
    else if (")]}".includes(c) && stack.length) {
      const open = stack.pop() as number;
      autoClose[k] = open;
      last = [open, k];
    }
  }
  return { autoClose, bracketPair: last };
};

const typed = (i: number, src: string): LineSpec => {
  return {
    segments: [IND, ...tokenize(src)],
    indent: INDENT,
    typed: {
      start: SONG_LINES[i].typeStart,
      step: typingStep(i, src.length),
      ...pairing(src),
    },
  };
};

if (CODE_LINES.length !== SONG_LINES.length)
  throw new Error(
    `CODE_LINES has ${CODE_LINES.length} lines, the song timeline has ${SONG_LINES.length}`,
  );

const lines: LineSpec[] = [
  {
    // export function confess() {
    segments: [
      seg("export", C.keyword),
      seg(" ", C.op),
      seg("function", C.keyword),
      seg(" ", C.op),
      seg("confess", C.fn),
      seg("()", C.bracket),
      seg(" ", C.op),
      seg("{", C.bracket),
    ],
    indent: 0,
    typed: null,
  },
  ...CODE_LINES.map((src, i) => typed(i, src)),
  // closing brace, typed just before the outro
  {
    segments: [seg("}", C.bracket)],
    indent: 0,
    typed: {
      start: CLOSING_BRACE_FRAME,
      step: 6,
      autoClose: {},
      bracketPair: null,
    },
  },
];

// Roll alternates per beat within -17..+7 deg; cursor colours from the prototype palette.
const BEAT_STYLE: Pick<Beat, "cursor" | "roll" | "swoop" | "bloom">[] = [
  { cursor: MINT, roll: [6, 5] },
  { cursor: BLUE, roll: [-8, -6] },
  { cursor: AMBER, roll: [-14, -11] },
  { cursor: MINT, roll: [4, 3] },
  { cursor: BLUE, roll: [-12, -9], swoop: 1.2, bloom: 1.15 },
  { cursor: AMBER, roll: [7, 5], swoop: 1.2, bloom: 1.15 },
  { cursor: MINT, roll: [-17, -13], swoop: 1.2, bloom: 1.15 },
  { cursor: WHITE, roll: [-12, -6], swoop: 1.2, bloom: 1.35 }, // hook
];
const beats: Beat[] = BEAT_STYLE.map((b, i) => ({
  ...b,
  line: i + 1,
  enter: SONG_LINES[i].enter,
}));

// Wide shots: 3.1 % line pitch fits a 38-col line, with margin in 1080 px; longer lines zoom out to still fit.
const FIT_COLS = 38;
const widePitch = (cols: number) =>
  Math.min(3.1, (3.1 * colX(FIT_COLS)) / colX(cols));
const cols = (srcs: string[]) =>
  Math.max(...srcs.map((s) => s.length)) + INDENT;
const WIDE = {
  roll: -3,
  yaw: 4,
  pitch: 12,
  numColX: 0.04,
  lineY: 0.5,
};
// Breath happens while lines 1-5 exist; the outro end pose shows every line.
const breathPose = {
  ...WIDE,
  pitchPct: widePitch(cols(CODE_LINES.slice(0, 4))),
};
const endPose = {
  ...WIDE,
  pitchPct: widePitch(cols(CODE_LINES)),
  lineY: 0.55,
};

export const SONG_SCRIPT: Script = {
  planeWidth: Math.max(4400, colX(cols(CODE_LINES)) + 600),
  lines,
  beats,
  timing: {
    jitter: [0, 1, -1, 1, 0, -1],
    glyphFade: 4,
    swoop: 24,
    swoopBlurPeak: 10,
    swoopBlurMax: 12,
    swoopDarken: 0.65,
    colorCrossfade: 6,
    gutterFade: 4,
    keystrokeGhostLife: 6,
    enterStreakLife: 12,
    fadeIn: 20,
    outroStart: 2650, // 4 f after the closing brace, like the prototype
    outroEnd: 2699,
    fadeOut: [2668, 2693], // black from 2693 (7 frames)
  },
  camera: {
    perspective: 2400,
    anchorX: 0.65,
    anchorY: 0.54,
    landX: 0.45,
    ecuPitchPct: 12.5,
    creepPerSecond: 0.01,
    followTau: 5,
    yaw: 20,
    pitch: 10,
    end: endPose,
  },
  breaths: [{ ...SONG_BREATH, centerLine: 2, pose: breathPose }],
  warnBadge: null,
  terminal: {
    offsetFromLastLine: 1440,
    tabs: ["PROBLEMS", "OUTPUT", "TERMINAL", "DEBUG CONSOLE"],
    activeTab: 2,
    prompt: "~/studio (main*) $ npx tsx confess.ts",
    logs: [
      { label: "info", color: C.termInfo, text: " truth unlocked" },
      { label: "warn", color: C.termWarn, text: " fear held back" },
      { label: "info", color: C.termInfo, text: " heart revealed" },
    ],
  },
  chrome: {
    activeTab: "confess.ts",
    otherTab: "heart.ts",
    breadcrumb: ["src", "confess.ts"],
    fnName: "confess",
  },
};
