import React from "react";
import { AbsoluteFill } from "remotion";
import { useScript } from "../scenes/script";
import { Cam, cameraTransform } from "./camera-rig";

// Physical-camera wrapper: perspective with origin at frame centre (lens axis),
// the flat world plane is moved by the rig transform.
export const CameraRig: React.FC<{
  cam: Cam;
  width: number;
  height: number;
  children: React.ReactNode;
}> = ({ cam, width, height, children }) => {
  const script = useScript();
  return (
    <AbsoluteFill
      style={{
        perspective: script.camera.perspective,
        perspectiveOrigin: "50% 50%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          transformOrigin: "0 0",
          transform: cameraTransform(script, cam, width, height),
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
