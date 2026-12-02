import { MyComposition } from "./Composition";
import { CinematicCodePrototypeComposition } from "./compositions/CinematicCodePrototype";
import { CinematicCodeSongComposition } from "./compositions/CinematicCodeSong";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <CinematicCodePrototypeComposition />
      <CinematicCodeSongComposition />
    </>
  );
};
