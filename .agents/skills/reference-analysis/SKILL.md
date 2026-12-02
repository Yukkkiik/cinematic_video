---
name: reference-analysis
description: Procedure for analyzing references/references.mp4 - metadata, frame extraction, camera-motion and timing breakdown, storyboard - into docs/REFERENCE_ANALYSIS.md. Use when analyzing or re-analyzing the reference video.
---

# Reference analysis

Source of truth: `references/references.mp4`. Output: `docs/REFERENCE_ANALYSIS.md`. Frames: `out/frames/` (git-ignored; `references/` is read-only).

## 0. Precondition
`ls -la references/references.mp4`. Missing or unreadable: write "BLOCKED: reference not available" in the doc and stop.

## 1. Metadata
```bash
npx remotion ffprobe -v error -show_entries format=duration,bit_rate:stream=codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,nb_frames,pix_fmt,color_space -of default=nw=1 references/references.mp4
```
Record: duration, fps, resolution, aspect ratio, codec, pixel format, frame count, audio present.

## 2. Frames
Remotion's bundled ffmpeg has no `select`/`fps`/`tile` filters; seek per frame instead:
```bash
mkdir -p out/frames
D=$(npx remotion ffprobe -v error -show_entries format=duration -of csv=p=0 references/references.mp4)
for t in $(seq 0 0.5 "$D"); do npx remotion ffmpeg -v error -ss "$t" -i references/references.mp4 -frames:v 1 -y "out/frames/t_${t}.png"; done
```
Use 0.5 s steps first, then 1/fps steps around cuts and fast moves.
If a system `ffmpeg` exists (`command -v ffmpeg`), also build a contact sheet and cut list:
```bash
ffmpeg -v error -i references/references.mp4 -vf "fps=2,scale=320:-1,tile=6x6" -frames:v 1 -y out/frames/contact.png
ffmpeg -i references/references.mp4 -vf "select='gt(scene,0.3)',showinfo" -f null - 2>&1 | grep -o 'pts_time:[0-9.]*'
```

## 3. Look at frames
Open frames with the Read tool. Never describe a frame you did not open.

## 4. Breakdown (per shot)
For each shot record: start-end time (s and frames), framing (wide / close-up / extreme close-up), camera move (push-in, pull-out, pan L/R/U/D, rotate, rack focus) with approximate speed and easing (linear, ease-in-out, overshoot), perspective tilt angle, depth-of-field (what is sharp, blur strength), typing speed (chars/s, estimated from two frames), cursor blink period, colors (sample hex from frames), font family guess (monospace? ligatures?), font size relative to frame height, glow/bloom/reflection presence, transition type into next shot.

## 5. Doc format
1. Status + file metadata table
2. Shot list table (shot, time, framing, camera, notes)
3. Visual language: palette, typography, lighting, depth, texture
4. Motion language: easing, speeds, rhythm, transitions
5. Technical storyboard (one row per shot, frame ranges at the reference fps)
6. Open questions / uncertain observations (marked as estimates)
