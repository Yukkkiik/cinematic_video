# Reference Analysis

**Status: DONE (analysed 2026-12-01).**

Source: `references/references.mp4`. Note: the file is named `references.mp4` (plural), not
`reference.mp4` as the `reference-analysis` skill and agent prompt expect. It was not renamed or moved.

Conventions in this doc:
- **Obs.** = directly seen in a frame I opened. Each one cites a timestamp and/or frame file.
- **Interp.** = a design reading of the observation. It is not a fact.
- **(est.)** = an estimate from pixel measurements on frames. It is not exact.
- Frame numbers use the reference rate of 120 fps: frame = round(t × 120).

---

## 1. File metadata

From `npx remotion ffprobe`:

| Field | Value |
|---|---|
| Container duration | 57.000 s |
| Video codec | H.264, yuv420p, BT.709 |
| Resolution | 1080 × 1920 (9:16 portrait) |
| Frame rate | 120/1 fps (r_frame_rate = avg_frame_rate) |
| Frame count | 6840 (= 57 s × 120) |
| Bit rate | ~11.18 Mb/s |
| Audio | Present: AAC stream, 2673 packets. Not analysed (visual brief only). |

## 2. Method and limitations

- **No system ffmpeg.** I used the Remotion-bundled ffmpeg (n7.1) from `node_modules/@remotion/compositor-darwin-arm64`. It has only basic filters (`scale`, `crop`, ...). It has no `select`/`fps`/`tile`/`scdet`/`hstack`/`lavfi`. As a result:
  - There is no automatic scene detection and no contact sheet.
  - Instead, I decoded the whole video to a 36×64 grayscale AVI (rawvideo) and computed per-frame mean absolute difference with a small stdlib Python script. Peaks became candidate cut points. I then confirmed every candidate by eye with frame-accurate seeks (single frames at 1/120 s).
  - I sampled colours by cropping regions of full-res frames into rawvideo AVI. I took the median of the brightest 5 % of pixels as the glyph "core" colour. The results are real pixel values, but they include defocus, bloom and LCD-grid darkening, so all HEX values are **(est.)**.
- **Frame location.** All frames are in `out/frames/` (git-ignored). `references/` is read-only by a deny rule, so frames never go there.
  File names used as citations below:
  - `p1_SS.ss.png`: pass 1, every 0.5 s, 360 px wide.
  - `fNNNN.png`: pass 2, exact frame NNNN, 360 px wide.
  - `s_T.png`: extra transition samples.
  - `full_T.png`: full resolution.
  - `crop_T.png`: full-res crops.
- **Coverage.** I opened about 85 of the 115 pass-1 frames, plus 27 pass-2/transition frames and 4 full-res frames/crops. Frames I did not open are not described.

## 3. Shot structure (key finding)

**Obs.** The frame-difference curve has **no hard cuts**. The 17 diff peaks (largest 7.5/255 at f2355) all line up with "Enter" key events. At those events the cursor jumps to the next line, leaving a ghost trail, and the camera swoops with heavy defocus. Examples: f0226, f2355, f4035, f6716. Content before and after every peak is the same continuous document.

**Interp.** The piece is **one continuous virtual camera move** over one editor document. It is split into **18 beats**, one per typed line (plus the outro). The "cuts" are motivated camera swoops, not edits. Below, "shot" means beat.

Enter events (diff peaks, frame-accurate): f226 (1.883 s), f896 (7.467), f1424 (11.867), f1908 (15.900), f2355 (19.625), f2936 (24.467), f3339 (27.825), f3536 (29.467), f3783 (31.525), f4035 (33.625), f4517 (37.642), f4798 (39.983), f5124 (42.700), f5645 (47.042), f6164 (51.367), f6440 (53.667), f6716 (55.967).

## 4. Shot list

| # | Time (s) | Frames | Line typed (as seen) | Framing | Camera notes | Key frames |
|---|---|---|---|---|---|---|
| 1 | 0.000–1.883 | 0–225 | `merry.christmas(` (line 02, under existing `01 export function merryChristmas(`) | ECU, ~3 lines visible | Fade in from black (0–0.5 s). Tracks cursor rightwards. Roll ≈ +6° (est.) | p1_00.50, p1_01.00, full_1.0 |
| 2 | 1.883–7.467 | 226–895 | `please.dont("call"));` + red inline badge "call declined" | ECU, then pull-out to MS | Swoop + defocus at 1.88–~2.15. Tracking 2.2–5.0. Idle with cursor at 5.0–6.5. Pull-out 5.5–7.5 reveals tabs/breadcrumb | p1_03.50, p1_04.50, p1_05.00, p1_07.00 |
| 3 | 7.467–11.867 | 896–1423 | (blank line) `just(oneTicket).outOf(yourHeavyGaze);` | MS, then push-in to ECU | Push back in 7.5–8.5 while typing | p1_08.00, p1_09.00, p1_10.00, p1_11.00 |
| 4 | 11.867–15.900 | 1424–1907 | `i.want(oneTicket).offOf(yourCarousel);` | ECU | Strong roll ≈ −17° right after swoop (p1_12.50), levelling out | p1_12.50, p1_13.50, p1_15.50 |
| 5 | 15.900–19.625 | 1908–2354 | `i.want(oneTicket).outOf(yourHeavyGaze);` | ECU | Tracking | p1_17.00, p1_18.00, p1_19.50 |
| 6 | 19.625–24.467 | 2355–2935 | `i.want(oneTicket).offOf(yourCarousel);` + yellow `warn:` badge | ECU → MCU | Roll ≈ −12.5° (p1_20.00, p1_24.00). Slight pull-out at 23.5–24.4 | p1_20.50, p1_22.50, p1_23.50, p1_24.00 |
| 7 | 24.467–27.825 | 2936–3338 | (blank) `only: you.shouldKnow(that` | MS → ECU | Opens wide-ish (p1_25.50, line pitch ≈ 7.3 % H) and pushes in | p1_25.50, p1_26.50, p1_27.50 |
| 8 | 27.825–29.467 | 3339–3535 | `i.diedSlow());` with red squiggle underline | ECU | Short beat | p1_29.00, p1_29.50 |
| 9 | 29.467–31.525 | 3536–3782 | `running.through(theHalls)` + `warn: slow leak in …` badge | ECU | Tracking | p1_30.50, p1_31.50 |
| 10 | 31.525–33.625 | 3783–4034 | `.of(yourHauntedHome);` | ECU | Roll ≈ −10° at 32.0 | p1_32.00, p1_33.00, f4033 |
| 11 | 33.625–37.642 | 4035–4516 | (blank) `and.toughestPart.is(that => weBoth.kn…` | ECU | Tracking. Very tight at 37.0 (only active line readable) | p1_34.00, p1_36.00, p1_37.00 |
| 12 | 37.642–39.983 | 4517–4797 | `whatHappened(to(you))` | ECU | Swoop at start (p1_38.00 blurred) | p1_39.00 |
| 13 | 39.983–42.700 | 4798–5123 | `?.whyYoureOut(onYourOwn);` | ECU | Tracking | p1_41.00, p1_42.00 |
| 14 | 42.700–47.042 | 5124–5641 | (blank) `merry.christmas(please.dont("call"));` | Pull-out to WS (terminal visible), then ECU | Fast pull-out 42.0–43.0 to wide (line pitch ≈ 5.5 % H), push-in 43.0–43.5 | p1_43.00, full_43.0, p1_43.50, p1_45.50 |
| 15 | 47.042–51.367 | 5642–6163 | `merry.christmas(iAm.not(yours.atAll));` | ECU → MS | Pull-out around 50.8–51.4 (p1_51.00 wide, blue selection box on `call`) | p1_48.00, p1_49.50, p1_51.00 |
| 16 | 51.367–53.667 | 6164–6439 | `return merry.christmas(` | ECU | Swoop (p1_51.50 blurred) | p1_52.50, p1_53.50 |
| 17 | 53.667–55.967 | 6440–6715 | `please.dont("call", me));` + autocomplete popup + red `Incoming…` badge | ECU | Autocomplete list visible at 55.0. Roll ≈ −10° | p1_54.00, p1_55.00, p1_55.50, f6714 |
| 18 | 55.967–57.000 | 6716–6839 | closing `}` (line number 23) | Pull-out to WS, fade to black | Wide shows editor + terminal panel. Fade 56.23–56.92 s; frames ≥ ~6828 black | f6720, f6790, p1_56.50 |

**Reconstructed document (Obs., stitched from frames above):**
```ts
01 export function merryChristmas() {
02   merry.christmas(
03     please.dont("call"));           // badge: "call declined"
     
     just(oneTicket).outOf(yourHeavyGaze);
     i.want(oneTicket).offOf(yourCarousel);
     i.want(oneTicket).outOf(yourHeavyGaze);
     i.want(oneTicket).offOf(yourCarousel);   // badge: "warn: …"
     
     only: you.shouldKnow(that
       i.diedSlow());                 // red squiggle; badge "warn: slow leak in …"
     running.through(theHalls)
       .of(yourHauntedHome);
     
     and.toughestPart.is(that => weBoth.kn…   // end of line not seen
       whatHappened(to(you))
       ?.whyYoureOut(onYourOwn);
     
     merry.christmas(please.dont("call"));
     merry.christmas(iAm.not(yours.atAll));
     return merry.christmas(
       please.dont("call", me));      // badge: "Incoming…"
23 }
```
Exact indentation and blank-line placement are (est.). Line numbers were only legible for 01, 02 (p1_00.50) and 23 (f6790).

**Editor chrome seen (Obs.):**
- Tab bar: `riandotnet.ts` (active, red top accent line) and `please_dont_call.ts` with a green "TS" icon (full_1.0). A yellow dot appears on a tab (unsaved marker, full_1.0).
- Breadcrumb: `src › riandotnet.ts › fn merryChristmas` (p1_01.50; `fn` in red, name in yellow).
- Line numbers are zero-padded (`01`, `02`, p1_00.50). A green gutter bar is visible (p1_12.50, p1_20.50).
- Bracket-match outline boxes (p1_04.50, crop_4.5).
- A blue selection/highlight box on `call` (p1_51.00, f6714).
- Autocomplete popup with blue selected row (p1_55.00).
- Bottom panel with tabs `PROBLEMS OUTPUT TERMINAL DEBUG CONSOLE`. It shows prompt `~/riandotnet (main*) $ npx tsx riandotnet.ts` and coloured log lines such as "incoming call declined", "… is an infinite loop", "… never resolves", "… 404 nobody home" (full_43.0, f6790).

## 5. Visual language

### 5.1 Palette (sampled, all est.)

| Role | HEX (est.) | Source |
|---|---|---|
| Background (editor / empty area) | `#000000` – `#05090C` | bottom and top regions, t=1.0 and 5.0 |
| Active-line band | `#0A141A` – `#0B1B1C` (thin lighter edges top and bottom) | t=1.0, band right of cursor |
| Keyword / label (`export function`, `only:`, `just`) | `#B06CEC` on active line. Dims to ~`#5B3789` when defocused off-line | t=25.5; t=1.0 |
| Method / property names (`.dont`, `.not`, `.through`) | `#B771F2` | t=3.5 |
| Function-name / identifiers (`please`, `outOf`, `merryChristmas`) | `#05A6EB` | t=2.5 |
| Pale teal identifiers (`yourHeavyGaze`, `yourHauntedHome`) | `#91DEE4` | t=11.0 |
| Object `merry` / `you` / `weBoth` | `#02B482` | t=1.0 |
| `christmas`, strings `"call"`, `diedSlow` | `#D82926` – `#E42D29` | t=1.0, 4.5 |
| Brackets / parens | `#F7B44A` | t=4.5 |
| Argument identifiers (`oneTicket`, `theHalls`, `i`) | `#F07E09` | t=9.0 |
| Arguments `yourCarousel`, `you` | yellow-amber, about `#E8B000` (est., visual only, not sampled) | p1_15.50 |
| Punctuation dot `.` | `#656CDF` (blue-violet) | t=1.0 |
| Cursor (example, line 02) | `#86F6DB` core, glow `#31645D` | t=1.0 |
| Error badge | pill bg dark red ~`#2E0C13`, text/icon pinkish `#E8BAC3` | t=5.0 |
| Warn badge | dark olive bg ~`#0F0800`, amber text/border ~`#745A00` (dim) | t=31.5 |
| Breadcrumb `fn` | red-magenta (dim sample `#61001F`) | t=1.0 |

**Interp.** The palette is a saturated neon-on-black scheme with high chroma per token class. It is close to popular dark themes, but red is used for `christmas`/strings, which is unusual. Inactive lines are not re-coloured. They only get darker through defocus.

### 5.2 Typography (Obs. + est.)
- **Font.** Monospace. Slab-serifed `r` and `i`, single-storey `a`, straight-tail `y`, slashed-style `f`/`t` (full_1.0, crop_1.5). **Guess:** Fira Mono / Fira Code family, or similar (low confidence).
- **Ligatures.** `=>` at p1_37.00 looks like two separate glyphs, so no ligature is visible (uncertain at that blur level).
- **Weight.** Regular to medium. Breadcrumb/tab text uses the same monospace (full_1.0).
- **Size (close-up, full_1.0).** Character advance ≈ 92 px (≈ 8.5 % of frame width). x-height ≈ 75–85 px (≈ 4–4.5 % H). Line pitch ≈ 240 px (≈ 12.5 % H).
- **Line-height.** About 1.5–1.6 × font-size (est.). In the wide shots, line pitch shrinks to ≈ 5.5 % H (p1_43.00, p1_51.00).
- **Language.** TypeScript (`.ts` file, `npx tsx`), written as a pun/poem ("Last Christmas"-style lyric as method calls).

### 5.3 Typing and cursor
- **Typing speed.** About 9–12 chars/s.
  - 0.5 → 1.5 s: `merr` → `merry.christma` = +10 chars in 1.0 s.
  - 8.0 → 9.0 s: `jus` → `just(oneTicket` = +11 chars.
  - Line `running.through(theHalls)`: 25 chars in 2.06 s ≈ 12 c/s.
  - Slower line: `please.dont("call"));` ≈ 6–8 c/s (2.5–5.0 s).
- **Cursor.** Thin vertical bar, ≈ 0.75 line-height tall, ≈ 30–36 px wide incl. glow at full res (crop_1.5). Strong glow halo.
  - Colour changes per line: mint (line 02, p1_01.00), red-pink (2.2–7.4 s), cyan (8.0–11.9 s), yellow (12.5–15.9 s; 20.5–23.5 s), white (32.0–33.5 s, 41–42 s), mint-green (34–37 s), pink (43.5–47 s).
  - The cursor colour does not follow the token colour being typed (e.g. mint cursor typing red `chr`, p1_01.00).
- **Cursor smear.** Fading ghost copies of the cursor trail behind it on each keystroke (crop_1.5). On Enter, a chain of 3–4 ghost cursors streaks down-left to the new line start (f0226, f2355, f4035, p1_07.50, p1_29.50).
- **Character appear.** The newest character is drawn semi-transparent with a soft horizontal streak (crop_1.5 `a`; crop_4.5 pink streak right of cursor). Interp.: a fast fade-in per character, about 1–3 frames at 30 fps equivalent (est.).
- **Blink.** Not observed. The cursor was solid in every sample, including the idle period 5.0–6.5 s sampled every 0.125 s (5.0–5.875) and every 0.5 s. A blink with a period longer than ~1.75 s cannot be ruled out.
- **Auto-closing.** Closing `)` / `"` appear ahead of the cursor (p1_04.00 `"cal|"`). Bracket-match boxes light up when a pair completes (p1_04.50, p1_18.00, f4035).

### 5.4 Lighting, depth, texture
- **Background.** Pure black lower half (`#000000`), because empty editor space lies below the active line. There is no separate vignette that I could confirm.
- **Bloom/glow.** Active-line glyphs and the cursor carry a soft bloom (full_1.0, crop_4.5). A coloured haze sometimes floats above the active line, e.g. an orange haze at p1_08.50 and a cyan haze at p1_27.50. Interp.: this is the glow of nearby glyphs spilling.
- **Reflection.** A vertically mirrored copy of the active line sits directly under it. The copy is about 30–50 % opacity, darker and blurred, and fades downward over ≈ 0.5 line-height (est.). Only the active line is mirrored (full_1.0, p1_08.00, p1_33.50).
  Interp.: a glossy floor-like reflection. It is not physically plausible for a real monitor, so the footage is likely CG/composited.
- **Depth of field.** Very shallow, with the focal plane on the cursor/active line.
  - One line above is slightly soft. Three or more lines away are clearly blurred: ≈ 3–6 px radius at one line, ≈ 10–15 px at 3+ lines (est., full-res, full_43.0).
  - Tab bar and terminal are heavily blurred in wide shots (full_43.0, p1_07.00).
  - In full_43.0 the upper lines are larger and blurrier than the terminal panel at the bottom. Interp.: the editor plane is tilted with its top nearer the camera.
- **LCD pixel grid.** A fine dot-matrix/subpixel grid is visible inside glyphs and boxes at full res (crop_4.5, crop_1.5). Interp.: a "macro shot of a real screen" texture.
- **Grain / chromatic aberration.** Not clearly visible at the resolutions examined. Not claimed.
- **Global exposure.** Mean luma is low throughout (≈ 7–16 / 255 on the 36×64 proxy). It dips ~30–50 % during each Enter swoop (e.g. 1.5 s: 9.1 → 2.0 s: 6.7; 19.5 s: 16.1 → 20.0 s: 7.8).

## 6. Motion language

| Element | Observation | Speed / easing (est.) |
|---|---|---|
| Cursor follow (horizontal pan) | Text scrolls left as typing advances. The cursor sits at 38–85 % of frame width, typically 58–75 % (p1_00.50: 58 %, p1_01.00: 70 %, p1_08.00: 38 %, p1_10.00: 85 %) | ≈ 10 c/s × 8.5 % W/char ≈ **~85 % frame width/s** in close-ups. Lags, then catches up. Interp.: damped/spring follow, not locked |
| Enter swoop | Cursor ghost-streaks down-left. Camera pans left to the line start and down one line. The whole frame defocuses (f0232, f0240, f1444, s_12.25) and often re-rolls | Blur from Enter frame to sharp again ≈ 0.3 s (1.88 → 2.20 s, s_2.20 sharp) to ≈ 0.5 s (11.87 → 12.4 s). Interp.: ease-in-out with a defocus peak in the middle |
| Pull-out / push-in "breaths" | Line pitch (zoom proxy): 5.5 s 14.8 % H → 6.0 11.7 → 6.5 8.1 → 7.0 6.4 → 7.5 5.8 → 8.0 10.0 → 8.5 11.7. 42.0: 14.4 → 42.5: 7.8 → 43.0: 5.5 → 43.5: 11.0 | Zoom range ≈ 2.5× (est.). Steps -3.1, -3.6, -1.7, -0.6 → **ease-in-out** settling into the wide, then a faster return. No overshoot seen at 0.5 s sampling |
| Small push-in while typing | Line pitch 85 → 88 px (360 scale) between s_2.20 and s_2.40 | ~2 %/0.2 s (est.), subtle constant creep |
| Roll (Z rotation) | +6° (full_1.0), +3° (p1_03.00), +4° (p1_07.00), −17° (p1_12.50), −12.5° (p1_20.00, p1_24.00), −10° (p1_32.00) | Changes mostly during swoops. Interp.: each line gets a new "camera angle" |
| Perspective (Y/X rotation) | Text gets larger toward the right in wide shots (p1_07.00, p1_51.00). Top of the plane is nearer in full_43.0 | ≈ 15–30° yaw (est., low confidence) |
| Fade in / out | Mean luma 0 → 7.5 over frames 0–60. Fade out frames ~6748–6830 (56.2–56.9 s) to black | In: ease-out shape (fast rise f8–f32, slowing after). Out: roughly linear over ~0.7 s |

**Rhythm (Obs.).** Beat lengths: 1.9, 5.6, 4.4, 4.0, 3.7, 4.8, 3.4, 1.6, 2.1, 2.1, 4.0, 2.3, 2.7, 4.3, 4.3, 2.3, 2.3, 1.0 s. Interp.: the lines track the lyric phrasing of the soundtrack. Audio was not analysed, so this is unverified.

## 7. What distinguishes it from a generic code-editor animation

1. **Macro "lens" camera.** Extreme close-up with roughly 3 lines visible, a 9:16 vertical frame, shallow DOF with a tilted focal plane, and constant roll (−17° to +7°). Frames: full_1.0, p1_12.50, full_43.0.
2. **The camera rides the cursor.** It is a continuous follow with lag, not a static editor window with text appearing (p1_00.50 → p1_10.00).
3. **Enter = cinematic transition.** Ghost-cursor streak, defocus swoop, and a re-angle on every newline (f0226, f0240, f2355, f4035).
4. **Glossy reflection of the active line** (full_1.0).
5. **LCD pixel-grid texture and bloom.** The screen reads as physical, not flat vector (crop_4.5).
6. **Cursor smear and per-character fade/streak** (crop_1.5).
7. **Rich IDE "life".** Inline error/warn badges, squiggles, bracket-match boxes, autocomplete, and a terminal whose output comments on the code (p1_05.00, p1_29.00, p1_55.00, full_43.0).
8. **Breathing zoom.** Periodic pull-outs to wide reveals, then fast push-ins (5.5–8.5 s, 42.0–43.5 s, ~51 s, 56 s).
9. **Narrative code.** The code is a lyric/poem, not real logic (section 4).

## 8. Technical storyboard

| Shot | Time range (s) | Frame range | Framing | Camera move | Content | Transition out |
|---|---|---|---|---|---|---|
| 1 | 0.000–1.883 | 0–225 | ECU | Fade in. Follow-pan right. Roll +6° | type `merry.christmas(` | Enter swoop (ghost cursor + defocus ~0.3 s) |
| 2 | 1.883–7.467 | 226–895 | ECU → MS | Follow-pan. Idle. Ease-in-out pull-out 5.5–7.5 | `please.dont("call"));` + error badge | Enter swoop |
| 3 | 7.467–11.867 | 896–1423 | MS → ECU | Push-in 7.5–8.5. Follow-pan | `just(oneTicket).outOf(yourHeavyGaze);` | Enter swoop (~0.5 s blur) |
| 4 | 11.867–15.900 | 1424–1907 | ECU | Roll −17° → shallower. Follow-pan | `i.want(oneTicket).offOf(yourCarousel);` | Enter swoop |
| 5 | 15.900–19.625 | 1908–2354 | ECU | Follow-pan | `i.want(oneTicket).outOf(yourHeavyGaze);` | Enter swoop |
| 6 | 19.625–24.467 | 2355–2935 | ECU → MCU | Roll −12.5°. Slight pull-out at end | `i.want(oneTicket).offOf(yourCarousel);` + warn badge | Enter swoop |
| 7 | 24.467–27.825 | 2936–3338 | MS → ECU | Push-in. Follow-pan | `only: you.shouldKnow(that` | Enter swoop |
| 8 | 27.825–29.467 | 3339–3535 | ECU | Follow-pan | `i.diedSlow());` + squiggle | Enter swoop |
| 9 | 29.467–31.525 | 3536–3782 | ECU | Follow-pan | `running.through(theHalls)` + warn badge | Enter swoop |
| 10 | 31.525–33.625 | 3783–4034 | ECU | Roll −10°. Follow-pan | `.of(yourHauntedHome);` | Enter swoop |
| 11 | 33.625–37.642 | 4035–4516 | ECU | Follow-pan, very tight | `and.toughestPart.is(that => weBoth.kn…` | Enter swoop |
| 12 | 37.642–39.983 | 4517–4797 | ECU | Follow-pan | `whatHappened(to(you))` | Enter swoop |
| 13 | 39.983–42.700 | 4798–5123 | ECU | Follow-pan, then pull-out starts ~42.0 | `?.whyYoureOut(onYourOwn);` | Pull-out to wide + Enter |
| 14 | 42.700–47.042 | 5124–5641 | WS → ECU | Wide reveal of terminal at 43.0, push-in by 43.5 | `merry.christmas(please.dont("call"));` | Enter swoop |
| 15 | 47.042–51.367 | 5642–6163 | ECU → MS | Follow-pan, pull-out ~51.0 | `merry.christmas(iAm.not(yours.atAll));` | Enter swoop |
| 16 | 51.367–53.667 | 6164–6439 | ECU | Push-in, follow-pan | `return merry.christmas(` | Enter swoop |
| 17 | 53.667–55.967 | 6440–6715 | ECU | Follow-pan. Roll −10° | `please.dont("call", me));` + autocomplete + badge | Enter + pull-out |
| 18 | 55.967–57.000 | 6716–6839 | WS | Pull-out. Fade to black 56.23–56.92 | `}` (line 23) + terminal | End (black) |

## 9. Replicability in Remotion (core + CSS)

| Effect | Rating | Approach category |
|---|---|---|
| Editor plane, syntax colours, tabs, breadcrumb, gutter, badges, terminal | Easy | Plain DOM/CSS, monospace webfont, token colour map |
| Typing with per-char timing | Easy | `useCurrentFrame` → char count; string slicing |
| Per-char fade/streak on newest glyph | Easy | Opacity/`filter: blur` on last span, interpolated over 2–4 frames |
| Cursor ghost smear / Enter streak | Medium | Several absolutely positioned cursor copies at past positions with decreasing opacity |
| Camera follow, roll, push/pull, yaw | Medium | CSS 3D transform on a world container (`perspective`, `rotateX/Y/Z`, `translate3d`, `scale`), driven by `interpolate`/`spring` keyed to cursor position |
| Enter swoop defocus | Easy–Medium | CSS `filter: blur()` on the world layer, interpolated per swoop |
| Depth-of-field gradient (blur grows with distance from active line) | Medium | Per-line `filter: blur(k·|Δline|)`. Not true per-pixel DOF on a tilted plane, but close enough at these sizes |
| Bloom / glow | Medium | Layered copies (blurred duplicate with `mix-blend-mode: screen`) or `text-shadow`/`drop-shadow` stacks. Watch render cost at 1080×1920 |
| Active-line reflection | Easy–Medium | Mirrored copy (`scaleY(-1)`) with `mask-image` linear-gradient + blur + reduced opacity |
| LCD pixel grid | Medium | Overlay with `repeating-linear-gradient` / tiny repeating pattern, `mix-blend-mode: multiply`, scaled with camera. Exact moiré is not replicable |
| Fades in/out | Easy | Opacity interpolate |
| 120 fps smoothness | Medium | Remotion can render 120 fps, but render time scales ~4× vs 30 fps. Direction decision for the director |
| Physically exact optical DOF with bokeh on a tilted plane | Hard / not realistically replicable with CSS | Approximate with per-line blur. True DOF would need WebGL (e.g. Three.js postprocessing), which is outside Remotion core + CSS |

**Verdict.** Everything visible can be approximated convincingly with Remotion core + CSS 3D transforms and filters. Only exact optical DOF/bokeh and true LCD moiré are not reproducible without WebGL, and approximations are adequate at this scale.

## 10. Open questions / uncertain observations

- Font family is a guess (Fira-like). Ligature use is unconfirmed.
- Yaw/pitch angles of the plane are rough (est. ±10°).
- Cursor blink: none seen. A long-period blink cannot be ruled out.
- The amber `yourCarousel` HEX was estimated visually, not sampled.
- Full text of line `and.toughestPart.is(that => weBoth.kn…` was never fully in frame among the opened samples.
- Audio not analysed. The beat/music sync claim is unverified.
- About 30 pass-1 frames were not opened (mostly mid-beat typing frames). Beat boundaries come from frame-difference peaks verified at f0226, f1424, f2355, f4035, f6716. The other 12 peaks were checked only through neighbouring 0.5 s frames.
- Real footage vs CG: the reflection and smooth cursor trails suggest CG. The pixel grid suggests a screen texture. Not determinable from frames alone.
