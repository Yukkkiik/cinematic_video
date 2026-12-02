# Motion Design Guideline

**Status: CONCRETE v1 (2026-12-01).** Derived from `docs/REFERENCE_ANALYSIS.md` (status DONE).
The reference wins on conflict. If a value here disagrees with the reference, fix this file and give the reason.

Citation keys:
- **REF §x** = section of `docs/REFERENCE_ANALYSIS.md`. Frame names (e.g. `full_1.0`) are the frames cited there.
- **DD: reason** = design decision, not observed. Change it freely if the reason no longer holds.
- **(est.)** = estimated from pixels. Not exact.

Every table separates **Observed** (what the reference shows) from **Rule** (what we build). Px values are at 1080 px frame width, in the ECU framing (line pitch 240 px), unless stated otherwise.

---

## 0. Identity in one sentence

One continuous macro-lens camera rides a typing cursor across one dark code document. Every Enter is a swoop. The code is the only subject. (REF §3, §7)

## 1. Canvas and timing base

| Item | Observed | Rule | Source |
|---|---|---|---|
| Resolution | 1080 × 1920, 9:16 | 1080 × 1920 | REF §1 |
| Frame rate | 120 fps | **60 fps (recommended, needs user decision)** | REF §1, §9; DD: see below |
| Duration | 57.0 s, 18 beats | Set by our script. Keep beats 1.0–5.6 s, typical 2–4.5 s | REF §6 rhythm |
| Structure | One continuous camera, no hard cuts | One continuous camera. No cuts | REF §3 |
| Colour | BT.709, yuv420p | BT.709 | REF §1 |

**FPS decision (user must choose).**
- 120 fps matches the reference. Render cost is ~2× of 60 fps and ~4× of 30 fps (REF §9).
- 60 fps (recommended). Reels/Shorts/TikTok play back at ≤ 60 fps on most phones, so 120 fps is mostly lost on delivery (DD). Cursor smear and swoops still read smooth at 60.
- 30 fps: not recommended. The fast follow-pan (~85 % frame width/s, REF §6) will judder at 30.
- All frame counts below are given at **60 fps**, with the 120 fps value in brackets. Time in seconds is the source of truth; frames = round(t × fps).

## 2. Palette

All HEX are (est.) from REF §5.1. They include bloom, defocus and grid darkening. Use them as the rendered target, then tune the base token colour until the final frame matches.

### 2.1 Surfaces

| Token | HEX | Rule | Source |
|---|---|---|---|
| `bg` | `#000000` – `#05090C` | Editor background. Empty space below the active line is pure `#000000` | REF §5.1, §5.4 |
| `activeLine.band` | `#070F17` (rendered ~(5,11,18)) | Full-width band behind active line. **QA round 1 correction**: `#0B1B1C` rendered 2× too bright and teal vs `full_1.0` | REF §5.1, `full_1.0` |
| `activeLine.edge` | `#0E1A24` ({Q}, was `#14262A`) | 1–2 px lighter line at top and bottom of the band | REF §5.1 "thin lighter edges"; DD: value picked to be just visible |
| `chrome.text` | ~`#9AA0A6` (est., visual) | Tabs, breadcrumb, terminal text. Always defocused | `full_1.0`; DD: not sampled |
| Vignette | none confirmed | **Subtle screen-space multiply only: 0 % inside 55 % of half-diagonal, −20 % at corners.** Must never be visible on black (multiply keeps black black). Most darkness still comes from black empty space and DOF | REF §5.4; DD (2026-12-01): user brief asks for a dark vignette, and corner falloff in `full_43.0` is consistent with it. Set to 0 if a ring or halo shows on black |

### 2.2 Syntax tokens

| Token class | Example in ref | HEX (est.) | Source |
|---|---|---|---|
| Keyword / label | `export function`, `only:`, `just` | `#B06CEC` | REF §5.1 |
| Method / property | `.dont`, `.not`, `.through` | `#B771F2` | REF §5.1 |
| Function / identifier | `please`, `outOf`, `merryChristmas` | `#05A6EB` | REF §5.1 |
| Identifier, pale | `yourHeavyGaze`, `yourHauntedHome` | `#91DEE4` | REF §5.1 |
| Object / receiver | `merry`, `you`, `weBoth` | `#02B482` | REF §5.1 |
| String / accent member | `"call"`, `christmas`, `diedSlow` | `#E42D29` (range `#D82926`–`#E42D29`) | REF §5.1 |
| Brackets / parens | `( ) { }` | `#F7B44A` | REF §5.1 |
| Argument identifier | `oneTicket`, `theHalls`, `i` | `#F07E09` | REF §5.1 |
| Argument, amber | `yourCarousel` | `#E8B000` (visual only, low confidence) | REF §5.1, §10 |
| Punctuation dot | `.` | `#656CDF` | REF §5.1 |
| Line numbers | `01`, `02`, `23` | dim grey, zero-padded 2 digits (HEX not sampled) | REF §4 chrome |
| Gutter marker | | green bar (HEX not sampled; use `#02B482` family, DD: same green family as palette) | REF §4 chrome |

### 2.3 IDE state colours

| Element | HEX (est.) | Source |
|---|---|---|
| Error badge bg / text | `#2E0C13` / `#E8BAC3` | REF §5.1 |
| Warn badge bg / text+border | `#0F0800` / `#745A00` (dim sample; rendered brighter in focus) | REF §5.1 |
| Error squiggle | string red family `#E42D29` | REF §4 beat 8; DD: reuse red |
| Selection / autocomplete selected row | blue (HEX not sampled; use `#05A6EB` at low alpha) | REF §4 chrome; DD: reuse palette blue |
| Bracket-match box | 1–2 px outline, bracket colour at ~40 % alpha (est.) | `crop_4.5` |
| Active tab accent | red top line, string red | `full_1.0` |
| Breadcrumb `fn` / name | red-magenta / yellow | REF §4 chrome |

**Rule.** Inactive lines keep their token colours. They only get darker and softer through DOF. Never grey out or recolour inactive code (REF §5.1 Interp.).

## 3. Typography

| Item | Observed | Rule | Source |
|---|---|---|---|
| Family | Monospace, slab `r`/`i`, single-storey `a`. Fira-like guess | **Fira Mono**. Fallback: Fira Code with ligatures off, then any open monospace with slab `i`/`r` | REF §5.2 (low confidence) |
| Ligatures | `=>` looks unligated | Off | REF §5.2 |
| Weight | Regular–medium | 500 for code. Same family for tabs, breadcrumb, terminal | REF §5.2 |
| Char advance (ECU) | ≈ 92 px = 8.5 % W | 92 px | REF §5.2, `full_1.0` |
| Font size (ECU) | derived | **≈ 153 px = 14.2 % W = 8.0 % H** (Fira advance ≈ 0.6 em) | DD: computed from 92 px advance |
| x-height (ECU) | 75–85 px | ≈ 80 px (follows from font size) | REF §5.2 |
| Line pitch (ECU) | ≈ 240 px = 12.5 % H | 240 px | REF §5.2 |
| Line-height | 1.5–1.6 × size | **1.57** (240 / 153) | REF §5.2 |
| Letter-spacing | default monospace | 0 | DD: no tracking seen |
| Chars visible across frame (ECU) | ~11–12 | 11–12 chars wide, ~3 lines tall readable | `full_1.0`, REF §4 beat 1 |

Font size is defined once in document space. On-screen size changes only through camera zoom (§6), never by changing font size.

## 4. Typing

| Item | Observed | Rule | Source |
|---|---|---|---|
| Rate, normal line | 9–12 chars/s | **10 chars/s** = 6 f per char (12 f @120) | REF §5.3 |
| Rate, slow line | 6–8 chars/s | 7 chars/s = ~9 f per char (17 f @120), for emphasis lines only | REF §5.3 `please.dont("call"));` |
| Rhythm jitter | not measured | ± 1–2 f per char, deterministic per char (seeded, not random per render) | DD: perfectly even typing looks robotic |
| New char appear | semi-transparent + soft horizontal streak | Fade 0 → 100 % over **4 f** (8 f @120), with a horizontal smear 0.3–0.5 char wide on the trailing side that fades in the same time | REF §5.3, `crop_1.5`, `crop_4.5` |
| Auto-close | `)` and `"` appear ahead of cursor | Typing an opener inserts the closer to the right of the cursor at once | REF §5.3 `p1_04.00` |
| Bracket-match | box lights when pair completes | Outline box on both brackets, on for the rest of the beat | REF §5.3 `crop_4.5` |
| Pause after line end | 0 s (beat 9) to ~2.4 s (beat 2) | **0.2–2.5 s** idle before Enter. Default 0.5 s = 30 f (60 f @120). Long idles go with an IDE event (badge) or a pull-out | REF §4 beats 2, 9 |
| Pause before first char of a line | swoop must settle first | Typing starts when the swoop ends (§6.3), not before | REF §6 Enter swoop |

## 5. Cursor

| Item | Observed | Rule | Source |
|---|---|---|---|
| Shape | Thin vertical bar | Bar | REF §5.3 |
| Size (ECU) | ≈ 0.75 line-height tall; 30–36 px wide incl. glow | **Core 22 px wide × 150 px tall** (0.62 line pitch, ≈ 1.0 em). Glow adds ~6–7 px each side | REF §5.3, `full_1.0`, `crop_1.5`; core width (est.) |
| Colour | Mint `#86F6DB` core, glow `#31645D` (line 02). Changes per line. Not tied to token being typed | **One colour per beat**, picked from the syntax palette (mint `#86F6DB`, red-pink, cyan `#05A6EB`, yellow `#F7B44A`, white, pink). Change only during the Enter swoop. Do not repeat the same colour on consecutive beats | REF §5.3 |
| Glow | strong halo | Halo 16 px (spread 4 px) at ~60 % of the core hue, plus a 44 px halo in the beat glow colour. **QA round 1 correction**: 0.6 × core / 40 % was ~15–20 % dimmer than `full_1.0` | REF §5.3; DD: radius value (est.) |
| Blink | none seen, incl. 5.0–6.5 s idle | **No blink.** Solid always | REF §5.3 (overrides the old "blinking cursor" principle; reason: reference) |
| Keystroke smear | fading ghost copies behind cursor | On each char: 2–3 ghosts at the previous positions, alpha 0.5 → 0.25 → 0.1, each lives **6 f** (12 f @120) | REF §5.3, `crop_1.5`; DD: counts/alphas (est.) |
| Enter streak | 3–4 ghosts streak down-left to new line start | **4 ghosts** spaced along the path from old cursor to new line start, alpha 0.6 / 0.4 / 0.25 / 0.1, gone by the swoop midpoint | REF §5.3, `f0226`, `f2355` |

## 6. Camera

The camera is a 3D view onto one flat editor plane. It moves continuously for the whole video.

### 6.1 Follow

| Item | Observed | Rule | Source |
|---|---|---|---|
| Horizontal target | Cursor at 38–85 % W, typically 58–75 % | Target cursor at **65 % W**. Allowed drift 40–80 % W | REF §6 |
| Vertical target | Active line just above frame centre (ECU) | Active line at **50–58 % H** | `full_1.0`; DD: midpoint of observed |
| Lag | lags then catches up; no overshoot seen | Critically damped follow, no overshoot. Settles to target in **~0.3 s = 18 f** (36 f @120) | REF §6; DD: settle time (est.) |
| Pan speed | ~85 % W/s at 10 c/s | Emerges from follow at 10 c/s. Do not cap it | REF §6 |
| Typing creep | ~2 % zoom per 0.2 s | Slow constant push-in **~1 %/s** while typing, reset by the next swoop | REF §6 small push-in; DD: halved because 2 %/0.2 s was a short sample |

### 6.2 Angles

| Item | Observed | Rule | Source |
|---|---|---|---|
| Roll (Z) | +6, +3, +4, −17, −12.5, −10° | Range **−17° … +7°**. Each beat gets its own roll. Change it only during the swoop. Within a beat drift ≤ 3° toward level | REF §6, §7.1; beat 4 levelling |
| Roll sign pattern | first beats positive, later mostly negative | Start positive (+3 … +6°), move to negative after the first third | REF §6 |
| Yaw (Y) | right side of text nearer camera; 15–30° (low confidence) | **20°**, right side nearer | REF §6 |
| Pitch (X) | top of plane nearer camera (`full_43.0`) | **10°**, top nearer | REF §5.4; DD: value (est.) |
| Max |roll| change per swoop | up to ~23° (+6 → −17) | ≤ 23° | REF §6 |

### 6.3 Zoom and transitions

Zoom is expressed as on-screen line pitch (% of frame height). ECU = 12.5 % H.

| Move | Observed | Rule (60 fps [120]) | Easing | Source |
|---|---|---|---|---|
| ECU range | 11–14.8 % H | 11–15 % H | | REF §6 |
| Wide (MS/WS) | 5.5–8 % H | 5.5 % H min (terminal visible) | | REF §6, `full_43.0` |
| Zoom range | ≈ 2.5× | ≤ 2.7× (5.5 → 15 % H) | | REF §6 |
| Enter swoop | blur-to-sharp 0.3–0.5 s | **24 f [48]** default (0.4 s); 18–30 f [36–60] allowed. Pan left to line start + down one line + new roll, all in one move | ease-in-out, `cubic-bezier(0.65, 0, 0.35, 1)` (DD) | REF §6, `f0226` → `s_2.20` |
| Pull-out ("breath") | 5.5 → 7.5 s (2.0 s), 42.0 → 43.0 s (1.0 s) | **60–120 f [120–240]** | ease-in-out, `cubic-bezier(0.45, 0, 0.55, 1)` (DD) | REF §6 |
| Push-in after pull-out | 7.5 → 8.5 s (1.0 s), 43.0 → 43.5 s (0.5 s) | **30–60 f [60–120]**. Faster than the pull-out | ease-out, `cubic-bezier(0.22, 1, 0.36, 1)` (DD) | REF §6 |
| Breath count | 4 in 57 s (≈ 7, 43, 51, 56 s) | 1 breath per ~12–15 s, plus the outro. Put them on idle pauses or IDE events | REF §7.8 |
| Hard cut | none | Never | REF §3 |

## 7. Optics

### 7.1 Depth of field

Blur radius by line distance from the active line, at ECU.

| Distance | Observed | Rule | Source |
|---|---|---|---|
| Active line | sharp | **0 px. Never blurred**, except during the swoop | REF §5.4 |
| ±1 line | slightly soft; 3–6 px | **4 px** | REF §5.4 (est.) |
| ±2 lines | between | **8 px** | DD: interpolate |
| ±3+ lines | 10–15 px | **12 px**, cap 15 px | REF §5.4 (est.) |
| Chrome (tabs, breadcrumb, terminal) | heavily blurred | Tabs/breadcrumb **5 px**: soft but legible (**QA round 1 correction**: ≥ 12 px was unreadable vs `full_1.0`, `f0226`). Terminal 12 px in ECU, ~6 px in wide shots | REF §5.4, `full_43.0`, `p1_07.00` |
| Tilted plane | top lines larger and blurrier than bottom terminal | Blur grows faster above the active line than below it: above ×1.3 | REF §5.4; DD: factor (est.) |
| Wide shots | everything a bit soft | Keep active line ≤ 2 px; others per table × 0.6 | `full_43.0`; DD |

### 7.2 Swoop defocus and exposure

| Item | Observed | Rule | Source |
|---|---|---|---|
| Global blur peak | whole frame soft (`f0240`) | **12 px** at swoop midpoint (est. from 360-px frame × 3) | REF §6, `f0240` |
| Blur curve | ease-in-out, peak mid | 0 → 12 → 0 px over the swoop, peak at 40 % of duration | REF §6; DD: early peak so text resolves on arrival |
| Exposure dip | mean luma −30 … −50 % | Darken frame **−35 %** at swoop peak, same curve | REF §5.4 |

### 7.3 Bloom

| Item | Observed | Rule | Source |
|---|---|---|---|
| Who blooms | active-line glyphs, cursor | Active line + cursor only. Inactive lines: none (their DOF blur already softens them) | REF §5.4, `full_1.0` |
| Strength | soft | Halo radius **≈ 12 px**, ~30 % alpha, plus a **28 px** halo at ~35 %, glyph's own hue (**QA round 1 correction**: single halo gave no measurable spill) | DD: matches `full_1.0` softness (est.) |
| Coloured haze | orange/cyan haze above active line at times | Allowed only as spill of a nearby bright token, never as a standalone shape | REF §5.4 |
| Test | | Toggling bloom off must look flatter; doubling it must look cheap | style guide |

### 7.4 Reflection

| Item | Observed | Rule | Source |
|---|---|---|---|
| What | mirrored copy of active line only | Active line only (glyphs + cursor), flipped vertically under the band | REF §5.4, `full_1.0` |
| Opacity | 30–50 % | **55 %** at top (**QA round 1 correction**, was 40 %) | REF §5.4 |
| Falloff | fades over ≈ 0.5 line-height | Linear fade to 0 over **120 px** (0.5 line pitch) | REF §5.4 |
| Blur | darker, blurred | **3 px** blur (**QA round 1 correction**, was 4 px), extra −20 % brightness | REF §5.4; DD: value (est.) |
| On Enter | | Reflection moves to the new active line with the swoop; old one fades in the first 50 % | DD: one reflection at a time |

### 7.5 LCD pixel grid

| Item | Observed | Rule | Source |
|---|---|---|---|
| Visibility | fine dot-matrix inside glyphs and boxes at full res | Visible only on lit pixels (glyphs, badges, cursor). Invisible on black | REF §5.4, `crop_4.5`, `crop_1.5` |
| Pitch | not measured | **≈ 5 px on screen at ECU** (est.), lives on the editor plane so it scales and rotates with the camera | DD: matches `crop_4.5` look; plane-attached so it reads as a real screen |
| Strength | subtle | Darken gaps by **~25 %** | DD (est.) |
| Wide shots | | Grid may fade out below ~8 % H line pitch to avoid moiré | DD |

### 7.6 Not in the reference: do not add

Grain, chromatic aberration, lens flare, any vignette stronger than the §2.1 multiply. None confirmed (REF §5.4). Add only if a new reference frame shows it.

## 8. Fades

| Item | Observed | Rule (60 fps [120]) | Easing | Source |
|---|---|---|---|---|
| Fade in | from black, luma 0 → 7.5 over f0–60 @120 | **0 → 0.5 s = 30 f [60]** | ease-out (fast rise, slow finish) | REF §6 |
| Fade out | 56.23 → 56.92 s, ~0.7 s | **0.7 s = 42 f [84]**, starts after the outro pull-out begins | linear | REF §4 beat 18, §6 |
| Black tail | frames ≥ ~6828 black | Hold black **0.1 s = 6 f [12]** at end | | REF §4 |

## 9. Living IDE

The editor reacts to the code. Each beat may carry at most one event.

| Event | Observed | Rule | Source |
|---|---|---|---|
| Inline error badge | red pill after line ("call declined", "Incoming…") | Pill right of line end, appears 0.2–0.5 s after the line completes | REF §4 beats 2, 17 |
| Warn badge | `warn: …` amber | Same placement as error | REF §4 beats 6, 9 |
| Squiggle | red under `diedSlow` | Wavy underline under one token | REF §4 beat 8 |
| Autocomplete | popup, blue selected row | Popup under cursor during typing, ≤ 1 s | REF §4 beat 17 |
| Selection box | blue box on `call` | | REF §4 beat 15 |
| Terminal panel | tabs `PROBLEMS OUTPUT TERMINAL DEBUG CONSOLE`, prompt + coloured log lines that comment on the code | Present below the editor; readable only in wide shots | REF §4 chrome, `full_43.0`, `f6790` |
| Tabs / breadcrumb | 2 tabs, unsaved dot, breadcrumb `src › file › fn name` | Present at top; defocused | REF §4 chrome |
| Line numbers | zero-padded | 2-digit, zero-padded | REF §4 |

## 10. Beat template

One beat = one typed line. Order inside a beat:

1. Swoop arrives (§6.3), cursor in new colour, new roll.
2. Typing at §4 rate. Camera follows (§6.1) with slow creep.
3. Optional IDE event (§9).
4. Idle pause (§4). Optional breath pull-out (§6.3).
5. Enter: ghost streak (§5) + swoop to next line.

Outro: closing `}`, pull-out to wide (terminal visible), fade out (§8). (REF §4 beat 18)

## 11. Content

**Observed.** The reference code is a song-lyric gag in TypeScript: lyric phrases written as method calls (`merry.christmas(please.dont("call"));`), with IDE badges and terminal output that joke along (REF §4, §5.2, §7.9).

**Rule.** Our own code content (language, theme, the lines, badges, terminal text) is a **separate decision for the user**. This guideline does not define the script. Whatever the script, keep these properties from the reference:
- One file, read top to bottom, one line per beat.
- Short lines: ≤ ~40 chars, so the follow-pan stays in the 40–80 % W band.
- Real-looking syntax that the token palette (§2.2) can colour.
- IDE events (§9) comment on the content; they are not decoration.

## 12. Do not

Specific to this reference:
- **No static editor window.** The camera always moves with the cursor. A fixed, front-on editor with text appearing is the generic look we are avoiding (REF §7.2).
- **No hard cuts and no slide/wipe/zoom-blur "transitions".** Every line change is the Enter swoop (REF §3).
- **No flat front-on view.** Roll, yaw and pitch are always non-zero in ECU (REF §6).
- **No blinking cursor.** The reference cursor is solid (REF §5.3).
- **No cursor colour tied to the token being typed.** It is per beat (REF §5.3).
- **No blur on the active line** outside the swoop.
- **No greying-out of inactive lines.** Only DOF darkens them.
- **No full window chrome in focus** (title bar, sidebar, file tree, minimap). Chrome is only tabs, breadcrumb, gutter, terminal, and it stays soft (REF §4 chrome).
- **No decorative layer**: particles, floating shapes, gradients, lens flares, glitch, scanlines, grain, rainbow, logos, captions, subtitles, progress bars, UI overlays.
- **No reflection on anything but the active line.**
- **No visible LCD grid on black areas.** It lives on lit pixels only.
- **No overshoot/bounce** on follow, zoom or swoop. None seen (REF §6).
- **No dashboard, landing-page, slideshow, tutorial or promo framing.** No title cards, no "step 1/2/3", no explanatory text.

Effect admission test: which reference frame shows it, and what does the frame lose without it? No answer means it is cut.

## 13. Open items (user decisions)

| # | Decision | Default here |
|---|---|---|
| 1 | Render fps: 120 (ref match, ~2× cost of 60) / 60 / 30 | 60 |
| 2 | Code content / script | not defined (§11) |
| 3 | Font licence check for Fira Mono (OFL) or chosen alternative | Fira Mono |
| 4 | Duration and beat count | follow script; beats 1.0–5.6 s |
| 5 | Audio / music sync | not analysed in ref; beats assumed to follow music (REF §6, unverified) |
