---
name: render-quality-check
description: Visual and technical QA checklist for Remotion stills and rendered videos - frame inspection, clipping, typography, color, timing, metadata and final export validation. Use after changing a scene and before delivering any render.
---

# Render quality check

Full criteria: `docs/VISUAL_QA_GUIDELINE.md`. Output stills/renders to `out/qa/`.

## 1. Static checks
```bash
npx tsc --noEmit && npx eslint src
npx remotion compositions
```

## 2. Key-frame stills
For every scene: first frame, last frame, mid-move frame, and every frame where a camera move or transition starts/ends.
```bash
npx remotion still <CompId> out/qa/<scene>_f<N>.png --frame=<N>
```
Open each still with Read. Check: text clipping at frame edges, unintended overflow, font fallback (wrong glyph shapes), syntax colors match guideline hex, blur/glow not muddying code legibility in the focus plane, no blank/black frames, cursor visible where expected.

## 3. Determinism
Render the same frame twice; files must be byte-identical:
```bash
npx remotion still <CompId> out/qa/a.png --frame=<N> && npx remotion still <CompId> out/qa/b.png --frame=<N> && cmp out/qa/a.png out/qa/b.png
```

## 4. Render + metadata
```bash
npx remotion render <CompId> out/qa/<CompId>.mp4
npx remotion ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,nb_frames,pix_fmt -of default=nw=1 out/qa/<CompId>.mp4
```
Verify: resolution, fps, frame count = durationInFrames, codec h264, pix_fmt yuv420p, duration matches.

## 5. Motion review
Extract frames around every camera move (`npx remotion ffmpeg -ss <t> -i ... -frames:v 1`) at 1-frame steps; check for jumps, stutter, easing discontinuities at Sequence boundaries.

## 6. Report
Per finding: severity (blocker/major/minor), composition, frame, still path, observation, suggested fix. Pass only with evidence for every item.
