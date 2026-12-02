// Optics curves (plan §5): swoop blur/darkening, DOF radii, fades. Pure functions of frame.
import { Easing, interpolate } from "remotion";
import type { Script } from "../scenes/script";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Active swoop: index of the beat whose Enter started it, and local frame 0..23. null outside swoops.
export const swoopAt = (s: Script, frame: number) => {
  for (let b = 0; b < s.beats.length; b++) {
    const e = s.beats[b].enter;
    if (e !== null && frame >= e && frame < e + s.timing.swoop) {
      return { beat: b, enter: e, t: frame - e };
    }
  }
  return null;
};

// 0 -> 1 -> 0 swoop intensity, peak at Enter + 10. In-out on both sides: zero slope at the peak (QA m4).
export const swoopIntensity = (script: Script, frame: number) => {
  const s = swoopAt(script, frame);
  if (!s) return 0;
  const p = script.timing.swoopBlurPeak;
  if (s.t <= p) {
    return interpolate(s.t, [0, p], [0, 1], {
      ...clamp,
      easing: Easing.inOut(Easing.quad),
    });
  }
  return interpolate(s.t, [p, script.timing.swoop], [1, 0], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
};

// Line that is in focus (DOF), lit line number and bloom: switches at Enter + 12.
export const focusLineAt = (s: Script, frame: number) => {
  let line = s.beats[0].line;
  for (let b = 1; b < s.beats.length; b++) {
    if (frame >= (s.beats[b - 1].enter as number) + s.timing.swoop / 2) {
      line = s.beats[b].line;
    }
  }
  return line;
};

// DOF radius in screen px at ECU by signed line distance (negative = above the focus line).
export const dofRadius = (distance: number) => {
  const d = Math.abs(distance);
  if (d === 0) return 0;
  const below = d === 1 ? 4 : d === 2 ? 8 : 12;
  return distance < 0 ? Math.min(below * 1.3, 15) : below;
};

// Multiplier on swoop blur + darkening: set by the beat the swoop ENDS on.
export const swoopGain = (s: Script, frame: number) => {
  const sw = swoopAt(s, frame);
  return sw ? (s.beats[sw.beat + 1].swoop ?? 1) : 1;
};

export const globalOpacity = (s: Script, frame: number) => {
  const fadeIn = interpolate(frame, [0, s.timing.fadeIn], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(frame, s.timing.fadeOut, [1, 0], clamp);
  return Math.min(fadeIn, fadeOut);
};
