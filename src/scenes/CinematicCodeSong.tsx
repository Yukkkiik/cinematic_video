import React from "react";
import { Audio, staticFile } from "remotion";
import { CodeScene } from "./CodeScene";
import { ScriptProvider } from "./script";
import { SONG_SCRIPT } from "./song-script";

// Song clip starts at 132.74 s of the track = frame 7964 @60 fps (docs/AUDIO_SYNC.md).
export const CinematicCodeSong: React.FC = () => (
  <ScriptProvider script={SONG_SCRIPT}>
    <Audio src={staticFile("audio/song.mp3")} startFrom={7964} />
    <CodeScene />
  </ScriptProvider>
);
