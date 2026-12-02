import React from "react";
import { Composition } from "remotion";
import { CinematicCodePrototype } from "../scenes/CinematicCodePrototype";

// 10 s prototype, docs/PROTOTYPE_PLAN.md §0.
export const CinematicCodePrototypeComposition: React.FC = () => (
  <Composition
    id="CinematicCodePrototype"
    component={CinematicCodePrototype}
    durationInFrames={600}
    fps={60}
    width={1080}
    height={1920}
  />
);
