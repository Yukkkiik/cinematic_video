# Prototype Plan: `CinematicCodePrototype`

**Status: v1 (2026-12-01). Owner: motion-design-director. Implement exactly as written.**

Sources: `docs/MOTION_DESIGN_GUIDELINE.md` (= **GL §x**), `docs/REFERENCE_ANALYSIS.md` (= **REF §x**). Reference frames are in `out/frames/`.
- **(est.)** = estimate. Tune it only if the acceptance stills (section 7) disagree with the reference frame.
- **DD** = design decision, with the reason given.
- All frame numbers are at **60 fps**. The prototype mirrors reference beats 1, 2 and 18 (opening ECU typing, Enter swoops, outro pull-out and fade).

## 0. Composition

| Item | Value |
|---|---|
| id | `CinematicCodePrototype` |
| Size | 1080 × 1920 |
| fps | 60 |
| durationInFrames | 600 (f0–f599) |
| Audio | none |
| Font | Fira Mono 500 for code. Fira Mono 400 for chrome. Ligatures off |
| Cursor | solid bar. **No blink**, ever (REF §5.3) |

## 1. Script

Theme: imagination, compiled into light. The code reads as a tiny poem, in the same way the reference uses lyric lines as method calls (REF §7.9). All lines are original.

### 1.1 Full editor text (document space)

```
TAB ROW      [ create.ts ● ]  [ TS imagine.ts ]        <- chrome, always defocused
BREADCRUMB   src › create.ts › fn create               <- chrome, always defocused

01  export function create() {        <- pre-existing, NOT typed
02    let idea = dream();             <- TYPED  (beat 1)   + warn badge "warn: unbounded"
03    idea.paint("neon");             <- TYPED  (beat 2)
04    return light(idea);             <- TYPED  (beat 3)
05  }                                 <- TYPED  (beat 4, outro)

TERMINAL PANEL (6 line pitches below line 05; seen only in the closing wide shot)
  PROBLEMS   OUTPUT   TERMINAL   DEBUG CONSOLE
  ~/studio (main*) $ npx tsx create.ts
  warn  dream() is unbounded
  info  idea painted "neon"
  info  light(idea) returned
```

- Line numbers start at **01**. They are zero-padded to 2 digits (REF §4 chrome).
- Lines 02–04 are indented 2 spaces. The indent is inserted by Enter (auto-indent). It is never typed.
- Line 05 `}` sits at column 0. The swoop into line 05 lands the cursor at column 0 directly. DD: no visible outdent jump, which keeps the outro short.
- Before a line is created by Enter, it does not exist: no number and no band. Line 02 exists at f0, with the cursor at column 2.
- Typed characters per line: L02 = 19, L03 = 19, L04 = 19, L05 = 1.

### 1.2 IDE events (each cites the reference)

| Event | Where | Frames | Reference |
|---|---|---|---|
| Auto-close `)` | L02 `dream(`, L03 `paint(`, L04 `light(` | the closer appears on the same frame as the opener, right of the cursor | REF §5.3, `p1_04.00` |
| Auto-close `"` | L03 `"neon"` | the closing quote appears with the opening quote | REF §5.3 |
| Step-over | typing `)` or the closing `"` when it already exists | the cursor advances, no new glyph, ghost trail as normal | REF §5.3 |
| Bracket-match box | the `(`/`)` pair on L02, L03 and L04 | appears on the step-over frame of `)` and stays until the next Enter. Fades out over the first 12 f of the swoop | GL §4, `crop_4.5` |
| Warn badge | right of L02, 1 char after `;` | fades in f126–f133 and stays to the end. Partly off-frame in ECU, which is fine: reference badges are also cut off (`p1_05.00`) | REF §4 beats 6 and 9, GL §9 |
| Gutter change bar | lines 02–05 | each bar appears on the frame of that line's first typed char, with a 4 f fade | REF §4 chrome (green gutter bar, `p1_12.50`) |
| Unsaved dot | active tab | visible from f0 | `full_1.0` |

No autocomplete, squiggle or selection box. DD: they do not fit in 10 s, and one event per beat is the cap (GL §9).

## 2. Token colours

Text is rendered at these base colours. Bloom and DOF then shift the final pixels (GL §2).

| Text | Class | HEX | Source |
|---|---|---|---|
| `export`, `function`, `let`, `return` | keyword | `#B06CEC` | GL §2.2 |
| `create` (L01) | function | `#05A6EB` | GL §2.2 |
| `dream` (L02) | function | `#05A6EB` | GL §2.2 |
| `light` (L04) | function | `#05A6EB` | GL §2.2 |
| `idea` (L02, L03 receiver) | object | `#02B482` | GL §2.2 |
| `idea` (L04, argument) | argument | `#F07E09` | GL §2.2 (ref `oneTicket`) |
| `paint` | method | `#B771F2` | GL §2.2 |
| `.` | punctuation dot | `#656CDF` | GL §2.2 |
| `"neon"` (quotes included) | string | `#E42D29` | GL §2.2 |
| `(` `)` `{` `}` | brackets | `#F7B44A` | GL §2.2 |
| `=` `;` | operator / terminator | `#656CDF` | DD: not sampled. Uses the punctuation family so it stays quiet |
| line numbers, inactive | chrome | `#3A4650` (est.) | DD: dim grey (GL §2.2 gives no HEX) |
| line number, active line | chrome | `#8FA3AD` (est.) | DD |
| gutter change bar | gutter | `#02B482` | GL §2.2 |
| Tab text, breadcrumb `src`, `create.ts`, `›` | chrome | `#9AA0A6` | GL §2.1 |
| Breadcrumb `fn` | chrome accent | `#E42D29` | REF §4 chrome |
| Breadcrumb `create` | chrome accent | `#F7B44A` | REF §4 chrome |
| Active tab top accent (4 px) | chrome | `#E42D29` | `full_1.0` |
| Unsaved dot (Ø 28 px) | chrome | `#F7B44A` | `full_1.0` |
| `TS` icon on 2nd tab | chrome | bg `#1F9D3A`, text `#E6F5EA` (est.) | `full_1.0` |
| Warn badge | IDE | bg `#0F0800`, border 2 px `#745A00`, text `#C99A00` (est., brighter than the dim sample) | GL §2.3 |
| Bracket-match box | IDE | 2 px outline `#F7B44A` at 40 % alpha, radius 12 px | GL §2.3, `crop_4.5` |
| Terminal tab labels | chrome | `#9AA0A6`. `TERMINAL` underlined 3 px `#E42D29` | `full_43.0` |
| Terminal prompt line | chrome | `#C8CDD2` | `full_43.0` |
| Terminal `warn` label / `info` label | chrome | `#E8B000` / `#02B482`. Rest of line `#9AA0A6` | `full_43.0` (coloured log lines) |
| Active-line band | surface | `#070F17`, edges 2 px `#0E1A24` (**QA round 1 correction**: was `#0B1B1C`/`#14262A`, rendered 2× too bright and teal; target rendered ~(5,11,18) from `full_1.0`) | GL §2.1 |
| Background | surface | `#000000` (editor plane `#03070A`) | GL §2.1 |

### Cursor colour per beat (GL §5: one per beat, never the same twice in a row, changes only during the swoop)

| Beat | Line | Core | Glow | Ref |
|---|---|---|---|---|
| 1 | L02 | `#86F6DB` mint | `#31645D` | `full_1.0` |
| 2 | L03 | `#05A6EB` cyan | `#0A4A66` (est.) | REF §5.3, 8–12 s |
| 3 | L04 | `#F7B44A` yellow | `#6A4A14` (est.) | REF §5.3, 12.5–16 s |
| 4 | L05 | `#F2F5F7` white | `#5E6670` (est.) | REF §5.3, 32–33.5 s |

The colour switches at the swoop midpoint (Enter + 12 f), with a 6 f crossfade centred there.

## 3. Beat timeline (frames)

**Typing rule.** Char `i` (0-based) of a line appears on frame `S + 6·i + J[i mod 6]`, with `J = [0, +1, −1, +1, 0, −1]`. Base rate is 10 c/s (GL §4). The jitter is deterministic and sums to 0, so line end frames are exact. Each new glyph fades from 0 to 100 % over 4 f, with a trailing horizontal smear (GL §4).

| Frames | Beat | Event |
|---|---|---|
| 0–29 | open | Fade-in from black (30 f), opacity 0 → 1 with `Easing.out(Easing.cubic)` (GL §8). The camera is already following |
| 6 | 1 | L02 typing starts (`l`) |
| 102 | 1 | `(` with auto `)` |
| 107 | 1 | `)` step-over. Bracket box on `dream()` |
| 114 | 1 | last char `;` |
| 126–133 | 1 | Warn badge fades in |
| 114–137 | 1 | Pause, 24 f (0.4 s) |
| **138–161** | swoop 1 | Enter L02 → L03 (24 f) |
| 162 | 2 | L03 typing starts (`i`) |
| 222 / 227 | 2 | `(` with auto `)` / `"` with auto `"` |
| 258 / 263 | 2 | `"` step-over / `)` step-over. Bracket box on `(…)` |
| 270 | 2 | last char `;` |
| 270–283 | 2 | Pause, 14 f |
| **284–307** | swoop 2 | Enter L03 → L04 |
| 308 | 3 | L04 typing starts (`r`) |
| 380 | 3 | `(` with auto `)` |
| 409 | 3 | `)` step-over. Bracket box |
| 416 | 3 | last char `;` |
| 416–431 | 3 | Pause, 16 f |
| **432–455** | swoop 3 | Enter L04 → L05 (cursor lands at column 0) |
| 456–461 | 4 | Settle |
| 462 | 4 | `}` typed |
| 462–473 | 4 | Hold, 12 f |
| **466–569** | outro | Closing pull-back (104 f). **QA round 1 correction**: was 474; starts 4 f after `}` so the camera never stops |
| **552–593** | outro | Fade-out to black, 42 f, linear (GL §8) |
| 594–599 | end | Pure black, 6 f |

Check: lines run at 19 chars / 108 f = 10.6 c/s, inside the reference 9–12 c/s (REF §5.3). Pauses are 14–24 f, inside GL §4 (12–150 f).

## 4. Camera

### 4.1 Model

- One world container holds the editor plane. All moves are CSS 3D on that wrapper (CLAUDE.md).
- **Zoom** is given as on-screen line pitch in % of frame height, measured at the active line. ECU = 12.5 % H = 240 px (GL §3).
- **Vertical:** the active line's centre sits at **54 % H** in ECU (GL §6.1).
- **Horizontal follow (beats 1–4).**
  - After each swoop the cursor lands at **45 % W** (REF: 38 % at `p1_08.00`).
  - The camera holds until the cursor reaches **65 % W**. From then on, the target keeps the cursor at 65 % W.
  - Follow is a critically damped lag with time constant **τ ≈ 5 f**. It settles to 95 % in about 18 f. No overshoot (GL §6.1).
  - Expected: while typing, the cursor runs about 0.8 char ahead of target, around **70–73 % W**. It returns to 65 % during pauses. This matches the reference 58–75 % band.
- **Typing creep:** +1 % zoom per second while typing (GL §6.1). The swoop resets it to the beat's base zoom.
- **Swoops replace the follow.** For the 24 f of the swoop, every channel (x, y, zoom, roll) is interpolated directly from its value at Enter to the next beat's landing value. Easing: `Easing.bezier(0.65, 0, 0.35, 1)` (GL §6.3).

### 4.2 Keyframes

Yaw: right side nearer the camera. Pitch: top nearer the camera (GL §6.2).

| Frame | Phase | Cursor screen x | Active line y | Zoom (line pitch % H) | Roll | Yaw | Pitch | Easing into this key |
|---|---|---|---|---|---|---|---|---|
| 0 | open | 45 % (col 2, L02) | 54 % | 12.5 | +6° | 20° | 10° | — |
| 6–137 | beat 1 | follow, 65 % target | 54 % | 12.5 → 12.79 (creep) | +6° → +5° (linear drift) | 20° | 10° | linear |
| 161 | swoop 1 end | 45 % (L03 col 2) | 54 % | 12.5 | −8° | 20° | 10° | `Easing.bezier(0.65, 0, 0.35, 1)` |
| 162–283 | beat 2 | follow | 54 % | 12.5 → 12.75 | −8° → −6° | 20° | 10° | linear |
| 307 | swoop 2 end | 45 % (L04 col 2) | 54 % | 12.5 | −14° | 20° | 10° | `Easing.bezier(0.65, 0, 0.35, 1)` |
| 308–431 | beat 3 | follow | 54 % | 12.5 → 12.76 | −14° → −11° | 20° | 10° | linear |
| 455 | swoop 3 end | 45 % (L05 col 0) | 54 % | 12.5 | −6° | 20° | 10° | `Easing.bezier(0.65, 0, 0.35, 1)` |
| 456–473 | beat 4 | hold (no follow needed) | 54 % | 12.5 → 12.53 | −6° | 20° | 10° | linear |
| 569 | pull-back end | line-number column left edge at **12 % W** (**QA round 1 correction**: 6 % clipped 01/02) | L05 at **40 % H** | **5.5** | −3° | 24° (est.) | 14° (est.) | `Easing.bezier(0.45, 0, 0.55, 1)` |
| 570–599 | hold | static | static | 5.5 | −3° | 24° | 14° | — |

Notes:
- Roll changes per swoop are 13°, 8° and 5°, all ≤ 23° (GL §6.2). The sign pattern goes positive, then negative (REF §6).
- At the end of the pull-back, the terminal top sits at about 73 % H and the code block fills the upper half. This matches the `full_43.0` composition. The right ends of the long lines may be cut by the frame edge, as in the reference.
- There is no zoom-in after the pull-back. The fade covers it (REF beat 18).

## 5. Optics

| Effect | Value | Timing | Source |
|---|---|---|---|
| DOF, active line | 0 px | always, except swoop global blur | GL §7.1 |
| DOF, below the active line | ±1 line: 4 px · ±2: 8 px · ±3+: 12 px | per frame, by line distance | GL §7.1 |
| DOF, above the active line | ×1.3: 5.2 / 10.4 / 15 px (cap) | | GL §7.1 tilted plane |
| DOF, chrome (tabs, breadcrumb) | 5 px, soft but legible (**QA round 1 correction**: was 14 px, unreadable vs `full_1.0`) | constant in ECU | GL §7.1 |
| DOF, terminal | 12 px in ECU (off-frame anyway); 6 px at pull-back end | | GL §7.1 |
| DOF during pull-back | all radii × (1 → 0.6). Active line max 2 px | f466–569, same easing as the camera | GL §7.1 wide |
| DOF on swoop | the blur "active line" index switches at the swoop midpoint (Enter + 12) | | DD: the new line resolves as the camera arrives |
| Swoop global blur | 0 → **12 px** → 0. Peak at Enter + 10 (40 % of 24 f) | each swoop | GL §7.2, `f0240` |
| Swoop darkening | brightness × (1 → **0.65** → 1), same curve as the blur | each swoop | GL §7.2, REF §5.4 |
| Swoop blur curve | rise f+0→f+10 `Easing.in(Easing.quad)`. Fall f+10→f+24 `Easing.out(Easing.cubic)` | | DD: early peak (GL §7.2) |
| Bloom | active-line glyphs and cursor only. Halo radius **12 px**, **30 %** alpha, own hue, plus a wide halo **28 px** at **35 %** (**QA round 1 correction**: single halo gave no measurable spill) | always | GL §7.3, `full_1.0` |
| Cursor glow | 16 px halo, spread 4 px, **60 %** core hue + 44 px / 12 px halo in the beat glow colour (**QA round 1 correction**: was 13 px / 40 %, ~15–20 % dimmer than `full_1.0`) | always | GL §5 |
| Reflection | active line only (glyphs + cursor + bracket box), flipped under the band. **55 %** opacity at top, linear fade to 0 over **120 px**, **3 px** blur, brightness × 0.8 (**QA round 1 correction**: was 40 % / 4 px; ratio 0.22 vs ref 0.32) | always. On Enter, the old one fades out over f+0–12 and the new one fades in over f+12–24 | GL §7.4, `full_1.0` |
| LCD grid | on the editor plane. Pitch **5 px** on screen at ECU (scales with the camera). Gaps darkened **25 %**. Multiplies lit pixels only, never visible on black | always. Fades out linearly while line pitch goes from 8 % to 6.5 % H during the pull-back | GL §7.5, `crop_4.5`, `crop_1.5` |
| Keystroke ghosts | 3 ghosts at the previous cursor positions, alpha 0.5 / 0.25 / 0.1, each lives **6 f** | on each typed or stepped-over char | GL §5, `crop_1.5` |
| Enter streak | **4 ghosts** evenly spaced on the straight path from the old cursor to the new line start, alpha 0.6 / 0.4 / 0.25 / 0.1. Each fades to 0 by Enter + 12 | each Enter | GL §5, `f0226` |
| Vignette | screen-space radial multiply. 0 % darkening inside 55 % of the half-diagonal, rising to **−20 %** at the corners. Smoothstep falloff. Static | f0–599 | **DD, see below** |
| Grain, chromatic aberration, flares, particles | **none** | | GL §7.6, §12 |

**Vignette decision (DD).**
- The user brief asks for a dark vignette. The reference shows none that can be confirmed (REF §5.4).
- Corner darkness in the reference (`full_1.0` bottom, `full_43.0` corners) comes from black empty space and DOF.
- Chosen: a −20 % multiply. A multiply on black stays black, so it adds no visible shape or gradient on the background. It only dims defocused corner code (tabs, far lines), which matches the falloff in `full_43.0`.
- Rejection test: if the vignette shows as a visible ring or grey halo on black at any acceptance still, set it to 0.
- GL §2.1 and §7.6 are updated to match.

## 6. Editor details

Document space, ECU scale. Advance 92 px, font 153 px, line pitch 240 px (GL §3).

| Element | Spec | Source |
|---|---|---|
| Line numbers | x 0–184 px (2 chars, right-aligned), Fira Mono 400, 153 px. Inactive `#3A4650`, active `#8FA3AD` | REF §4 chrome. DD colours |
| Gutter change bar | x 230 px, 8 px wide, height 216 px centred on the line, `#02B482`, 80 % alpha | REF §4 chrome |
| Code origin | x **276 px** (3 advances). Indent 2 → typed text on L02–04 starts at x 460 | DD |
| Active-line band | full plane width, height 240 px, `#070F17`, 2 px `#0E1A24` edges top and bottom (QA round 1 correction). Moves with the active line using the swoop easing | GL §2.1, `full_1.0` |
| Breadcrumb row | baseline 408 px above line 01 centre. Fira Mono 400, **70 px** | `full_1.0` (est. 0.46 × code size) |
| Tab row | centre 672 px above line 01. 70 px text. Active tab `create.ts` + unsaved dot. 2nd tab `TS imagine.ts` (TS chip 64 × 52 px) | `full_1.0` |
| Warn badge | pill, height 130 px, radius 24 px, padding 0 32 px. Text `warn: unbounded`, Fira Mono 500 84 px. Left edge 1 advance right of L02 `;` | GL §9, §2.3 |
| Terminal panel | top 6 line pitches (1440 px) below line 05 centre. Tab row 70 px, then 4 lines at 70 px, line height 105 px. Left aligned with line numbers. Top border 2 px `#14262A` | `full_43.0`, `f6790` |
| Editor plane | `#03070A`, about 4000 × 4600 px document space. No window frame, title bar, sidebar or minimap | GL §12 |

## 7. Acceptance stills

Render each with `npx remotion still CinematicCodePrototype out/proto_fNNN.png --frame=NNN`. Compare each still side by side with the listed reference frame.

| Frame | Must show | Compare with |
|---|---|---|
| **15** | Fade-in at about 88 %. `le` typed with mint cursor. L01 `export function` soft above. Tabs and breadcrumb very soft at top. Roll +6°. Lower half black | `p1_00.50`, `full_1.0` |
| **72** | `let idea = d` with the newest `d` (appeared f71) still fading in and smeared. Mint cursor at ~70–73 % W with 2–3 ghosts. Reflection under the active line. L01 blurred ~5 px. Lower 40 % pure black | `full_1.0`, `crop_1.5` |
| **140** | Enter + 2. Four ghost cursors streak down-left from after `;`. Badge `warn:` pill visible at right edge. Global blur barely started (< 1 px), text still readable | `f0226` |
| **148** | Swoop peak. Whole frame blurred ~12 px and ~35 % darker. Nothing readable. Roll mid-change (about 0°, between +5° and −8°) | `f0240` |
| **265** | L03 `idea.paint("neon")` with cyan cursor just after `)`. Bracket box on `(` and `)`, LCD grid visible inside the glyphs at 100 % zoom. Roll about −6.3° | `crop_4.5`, `p1_09.00` |
| **420** | L04 `return light(idea);` complete. Yellow cursor near 65–70 % W. Box on `( )`. L03 above at ~5 px blur, L02 at ~10 px. Roll about −11° | `p1_12.50`, `f4033` |
| **466** | L05 `}` with white cursor. Line number `05` lit. L04 above soft. Roll −6° | `f6720` |
| **540** | Mid pull-back (line pitch about 7 %). All 5 lines visible in perspective. Terminal entering at the bottom, still soft. LCD grid nearly gone. Not yet fading | `full_43.0`, `p1_07.00` |
| **585** | Wide, line pitch 5.5 %. About 20 % brightness left. Terminal lines just legible as shapes. Line 05 band visible | `f6790` |
| **599** | Pure `#000000` | REF §4 beat 18 |

**Fail if:**
- any still shows a blink-off cursor;
- the active line is blurred outside a swoop;
- anything is visible on black (vignette ring, grid, haze shapes);
- there is a hard cut;
- the view is front-on with zero roll in ECU;
- any decorative layer appears.

## 8. Out of scope for the prototype

Autocomplete, squiggle, selection box, breath pull-outs mid-video, music sync, 120 fps. These are deferred, not rejected. See GL §9, §6.3 and §13.
