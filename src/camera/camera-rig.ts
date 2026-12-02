// Camera rig: frame -> camera state (plan §4). Pure, deterministic.
// Camera model: a pivot point P (document px) is placed at screen anchor A, with
// roll/yaw/pitch about P and a dolly (translateZ) chosen so the local scale at P is `s`.
import { Easing, interpolate } from "remotion";
import { cursorColSmooth } from "../animations/typing";
import type { Breath, Script, WidePose } from "../scenes/script";
import { colX, LINE_PITCH, lineCenterY } from "../styles/tokens";

export type Cam = {
  px: number;
  py: number;
  ax: number; // screen px
  ay: number;
  s: number; // local scale at the pivot (1 = ECU, line pitch 240 px)
  roll: number;
  yaw: number;
  pitch: number;
};

const SWOOP_EASE = Easing.bezier(0.65, 0, 0.35, 1);
const OUTRO_EASE = Easing.bezier(0.45, 0, 0.55, 1);
const pitchToScale = (pct: number, H: number) => ((pct / 100) * H) / LINE_PITCH;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpCam = (a: Cam, b: Cam, t: number): Cam => ({
  px: lerp(a.px, b.px, t),
  py: lerp(a.py, b.py, t),
  ax: lerp(a.ax, b.ax, t),
  ay: lerp(a.ay, b.ay, t),
  s: lerp(a.s, b.s, t),
  roll: lerp(a.roll, b.roll, t),
  yaw: lerp(a.yaw, b.yaw, t),
  pitch: lerp(a.pitch, b.pitch, t),
});

const landFrame = (s: Script, b: number) =>
  b === 0 ? 0 : (s.beats[b - 1].enter as number) + s.timing.swoop;
const beatEnd = (s: Script, b: number) =>
  s.beats[b].enter ?? s.timing.outroStart;

// Camera during beat b (follow + creep + roll drift), valid for landFrame(b) <= frame <= beatEnd(b).
const beatCam = (
  s: Script,
  b: number,
  frame: number,
  W: number,
  H: number,
): Cam => {
  const { camera } = s;
  const beat = s.beats[b];
  const line = s.lines[beat.line];
  const base = pitchToScale(camera.ecuPitchPct, H);
  const land = landFrame(s, b);
  const end = beatEnd(s, b);

  // Pivot x when the landed cursor sits at landX (anchor stays at anchorX).
  const holdX =
    colX(line.indent) + ((camera.anchorX - camera.landX) * W) / base;
  // First-order follow lag (tau 5 f) on target max(hold, cursor). Simulated from landing.
  const k = 1 - Math.exp(-1 / camera.followTau);
  let px = holdX;
  for (let f = land + 1; f <= frame; f++) {
    const target = Math.max(holdX, colX(cursorColSmooth(s, beat.line, f)));
    px += (target - px) * k;
  }

  // Creep runs from landing (not first keystroke) so the camera never freezes (QA m7).
  const creepT = Math.max(0, Math.min(frame, end) - land) / 60;
  return {
    px,
    py: lineCenterY(beat.line),
    ax: camera.anchorX * W,
    ay: camera.anchorY * H,
    s: base * (1 + camera.creepPerSecond * creepT),
    roll: interpolate(frame, [land, Math.max(end, land + 1)], beat.roll, {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    yaw: camera.yaw,
    pitch: camera.pitch,
  };
};

const widePoseCam = (
  pose: WidePose,
  line: number,
  W: number,
  H: number,
): Cam => ({
  px: 0,
  py: lineCenterY(line),
  ax: pose.numColX * W,
  ay: pose.lineY * H,
  s: pitchToScale(pose.pitchPct, H),
  roll: pose.roll,
  yaw: pose.yaw,
  pitch: pose.pitch,
});

const endCam = (s: Script, W: number, H: number): Cam =>
  widePoseCam(s.camera.end, s.lines.length - 1, W, H);

export const outroProgress = (s: Script, frame: number) =>
  interpolate(frame, [s.timing.outroStart, s.timing.outroEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: OUTRO_EASE,
  });

// Breath containing `frame` (pull-out .. push-in), or undefined.
const breathAt = (s: Script, frame: number): Breath | undefined =>
  s.breaths.find((b) => frame >= b.from && frame < b.back);

// 0 -> 1 pull-out, 1 hold, 1 -> 0 push-in.
export const breathProgress = (s: Script, frame: number) => {
  const br = breathAt(s, frame);
  if (!br) return 0;
  return frame < br.wide
    ? OUTRO_EASE((frame - br.from) / (br.wide - br.from))
    : frame <= br.holdUntil
      ? 1
      : 1 - OUTRO_EASE((frame - br.holdUntil) / (br.back - br.holdUntil));
};

// How far the camera is toward a wide pose (drives reduced DOF).
export const wideProgress = (s: Script, frame: number) =>
  Math.max(outroProgress(s, frame), breathProgress(s, frame));

const breathCam = (
  s: Script,
  br: Breath,
  frame: number,
  W: number,
  H: number,
): Cam => {
  const b = s.beats.findIndex((x) => x.enter === br.back);
  const wide = widePoseCam(br.pose, br.centerLine, W, H);
  // slow creep during the hold so the camera never freezes
  const held = (f: number): Cam => ({
    ...wide,
    s:
      wide.s *
      (1 +
        (s.camera.creepPerSecond *
          Math.max(0, Math.min(f, br.holdUntil) - br.wide)) /
          60),
  });
  if (frame < br.wide) {
    return lerpCam(
      beatCam(s, b, br.from, W, H),
      wide,
      OUTRO_EASE((frame - br.from) / (br.wide - br.from)),
    );
  }
  if (frame <= br.holdUntil) return held(frame);
  return lerpCam(
    held(br.holdUntil),
    beatCam(s, b, br.back, W, H),
    OUTRO_EASE((frame - br.holdUntil) / (br.back - br.holdUntil)),
  );
};

export const computeCamera = (
  s: Script,
  frame: number,
  W: number,
  H: number,
): Cam => {
  const { beats, timing } = s;
  if (frame >= timing.outroStart) {
    const last = beats.length - 1;
    return lerpCam(
      beatCam(s, last, timing.outroStart, W, H),
      endCam(s, W, H),
      outroProgress(s, frame),
    );
  }
  const br = breathAt(s, frame);
  if (br) return breathCam(s, br, frame, W, H);
  for (let b = 0; b < beats.length - 1; b++) {
    const e = beats[b].enter as number;
    if (frame < e) return beatCam(s, b, frame, W, H);
    if (frame < e + timing.swoop) {
      const t = SWOOP_EASE((frame - e) / timing.swoop);
      return lerpCam(
        beatCam(s, b, e, W, H),
        beatCam(s, b + 1, e + timing.swoop, W, H),
        t,
      );
    }
  }
  return beatCam(s, beats.length - 1, frame, W, H);
};

// CSS transform for the world plane. Parent has `perspective: D` with origin at frame centre,
// like a physical lens. The dolly z gives scale s = D / (D - z) at the pivot.
export const cameraTransform = (s: Script, cam: Cam, W: number, H: number) => {
  const D = s.camera.perspective;
  const z = D * (1 - 1 / cam.s);
  // Offset in 3D so that after perspective the pivot lands exactly at the anchor.
  const tx = W / 2 + (cam.ax - W / 2) / cam.s;
  const ty = H / 2 + (cam.ay - H / 2) / cam.s;
  // CSS signs: rotateY(-) brings +x (right) nearer; rotateX(-) brings top nearer.
  return `translate3d(${tx}px, ${ty}px, ${z}px) rotateZ(${cam.roll}deg) rotateY(${-cam.yaw}deg) rotateX(${-cam.pitch}deg) translate(${-cam.px}px, ${-cam.py}px)`;
};
