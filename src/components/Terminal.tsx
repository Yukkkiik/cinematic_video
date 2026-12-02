import React from "react";
import { useScript } from "../scenes/script";
import {
  CHROME_FONT_SIZE,
  COLOR,
  FONT_FAMILY,
  LAYOUT,
  lineCenterY,
} from "../styles/tokens";

const LINE_H = 105;

// Terminal panel, 6 line pitches below the last line (plan §6). Readable only in the wide shot.
export const Terminal: React.FC<{ blurPx: number }> = ({ blurPx }) => {
  const {
    lines,
    terminal: TERMINAL,
    planeWidth = LAYOUT.planeWidth,
  } = useScript();
  const top = lineCenterY(lines.length - 1) + TERMINAL.offsetFromLastLine;
  const text: React.CSSProperties = {
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    fontSize: CHROME_FONT_SIZE,
    lineHeight: `${LINE_H}px`,
    whiteSpace: "pre",
  };
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top,
        filter: blurPx > 0.05 ? `blur(${blurPx}px)` : undefined,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: LAYOUT.planeLeft,
          top: 0,
          width: planeWidth,
          height: 900,
          background: COLOR.plane,
          borderTop: `2px solid ${COLOR.bandEdge}`,
        }}
      />
      <div
        style={{
          ...text,
          position: "absolute",
          left: 0,
          top: 40,
          display: "flex",
          gap: 84,
          color: COLOR.chromeText,
        }}
      >
        {TERMINAL.tabs.map((t, i) => (
          <span
            key={t}
            style={
              i === TERMINAL.activeTab
                ? {
                    color: COLOR.termPrompt,
                    borderBottom: `3px solid ${COLOR.chromeAccentRed}`,
                  }
                : undefined
            }
          >
            {t}
          </span>
        ))}
      </div>
      <div
        style={{
          ...text,
          position: "absolute",
          left: 0,
          top: 40 + LINE_H + 40,
        }}
      >
        <div style={{ color: COLOR.termPrompt }}>{TERMINAL.prompt}</div>
        {TERMINAL.logs.map((l, i) => (
          <div key={i} style={{ color: COLOR.chromeText }}>
            <span style={{ color: l.color }}>{l.label}</span>
            {l.text}
          </div>
        ))}
      </div>
    </div>
  );
};
