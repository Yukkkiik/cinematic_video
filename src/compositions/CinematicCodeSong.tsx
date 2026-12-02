import React from "react";
import { Composition } from "remotion";
import { CinematicCodeSong } from "../scenes/CinematicCodeSong";

// 45 s song clip, docs/SONG_PLAN.md.
export const CinematicCodeSongComposition: React.FC = () => (
  <Composition
    id="CinematicCodeSong"
    component={CinematicCodeSong}
    durationInFrames={2700}
    fps={60}
    width={1080}
    height={1920}
  />
);
