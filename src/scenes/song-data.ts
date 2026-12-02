// Timing for CinematicCodeSong (docs/SONG_PLAN.md). All frames at 60 fps, clip frame 0 = song 132.74 s.
// Lyric text lives in song-script.ts (LYRICS); typing speed is derived from its length by typingStep().

export type SongLine = {
  typeStart: number; // first keystroke: vocal start snapped to 1/2 beat
  enter: number | null; // Enter keystroke = next typeStart - swoop (24); null = last line
};

const SWOOP = 24;
const ENTER_MARGIN = 8; // typing must end this many frames before Enter
const SLOW_STEP = 7.5; // 8 c/s, the preferred speed
const FASTEST_STEP = 4; // 15 c/s, the clamp

export const CLOSING_BRACE_FRAME = 2646;

const starts = [19, 319, 544, 844, 1500, 1819, 2138, 2400]; // vocal 2:13.10 ... 2:52.63

export const SONG_LINES: SongLine[] = starts.map((typeStart, i) => ({
  typeStart,
  enter: i < starts.length - 1 ? starts[i + 1] - SWOOP : null,
}));

// Frames per char for line i: 8 c/s, or faster when the text is long, never above 15 c/s.
export const typingStep = (i: number, chars: number): number => {
  const { typeStart, enter } = SONG_LINES[i];
  const window = (enter ?? CLOSING_BRACE_FRAME) - ENTER_MARGIN - typeStart;
  const step = Math.min(SLOW_STEP, window / chars);
  if (step < FASTEST_STEP) {
    const maxChars = Math.floor(window / FASTEST_STEP);
    throw new Error(
      `LYRICS[${i}] has ${chars} chars; at most ${maxChars} fit before the next line (15 c/s max).`,
    );
  }
  return step;
};

// Proposal, tune on stills: silent break = clip 21.96-24.16 s = frames 1318-1450.
export const SONG_BREATH = {
  from: 1140,
  wide: 1230,
  holdUntil: 1380,
  back: 1476,
};
