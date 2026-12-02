import React from "react";
import { ScriptProvider } from "./script";
import { PROTOTYPE_SCRIPT } from "./prototype-data";
import { CodeScene } from "./CodeScene";

export const CinematicCodePrototype: React.FC = () => (
  <ScriptProvider script={PROTOTYPE_SCRIPT}>
    <CodeScene />
  </ScriptProvider>
);
