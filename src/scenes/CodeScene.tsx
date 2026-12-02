import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraRig } from "../camera/CameraRig";
import { computeCamera } from "../camera/camera-rig";
import { CodeEditor } from "../components/CodeEditor";
import { globalOpacity, swoopGain, swoopIntensity } from "../effects/optics";
import { Vignette } from "../effects/Vignette";
import { useScript } from "./script";
import { COLOR } from "../styles/tokens";

// Shared scene body: camera + editor + swoop defocus + fades, driven by the surrounding Script.
export const CodeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const s = useScript();
  const cam = computeCamera(s, frame, width, height);
  const swoop = swoopIntensity(s, frame) * swoopGain(s, frame);
  const blur = s.timing.swoopBlurMax * swoop;
  const brightness = 1 - (1 - s.timing.swoopDarken) * swoop;

  return (
    <AbsoluteFill style={{ background: COLOR.bg }}>
      <AbsoluteFill style={{ opacity: globalOpacity(s, frame) }}>
        {/* swoop defocus + exposure dip, screen space */}
        <AbsoluteFill
          style={{
            filter:
              swoop > 0
                ? `blur(${blur}px) brightness(${brightness})`
                : undefined,
          }}
        >
          <CameraRig cam={cam} width={width} height={height}>
            <CodeEditor frame={frame} cam={cam} />
          </CameraRig>
        </AbsoluteFill>
        <Vignette />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
