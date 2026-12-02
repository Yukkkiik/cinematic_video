import React from "react";
import { useScript } from "../scenes/script";
import { CHROME_FONT_SIZE, COLOR, FONT_FAMILY, LAYOUT } from "../styles/tokens";

const TAB_H = 190;
const ROW_Y = LAYOUT.line0Y - 672; // tab row centre (plan §6)
const CRUMB_BASELINE = LAYOUT.line0Y - 408;

const text: React.CSSProperties = {
  fontFamily: FONT_FAMILY,
  fontWeight: 400,
  fontSize: CHROME_FONT_SIZE,
  color: COLOR.chromeText,
  whiteSpace: "pre",
};

// Tabs + breadcrumb. Always defocused (blur set by the parent).
export const EditorChrome: React.FC<{ blurPx: number }> = ({ blurPx }) => {
  const { chrome: CHROME, planeWidth = LAYOUT.planeWidth } = useScript();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        filter: blurPx > 0.05 ? `blur(${blurPx}px)` : undefined,
      }}
    >
      {/* chrome surface */}
      <div
        style={{
          position: "absolute",
          left: LAYOUT.planeLeft,
          top: ROW_Y - TAB_H / 2 - 200,
          width: planeWidth,
          height: CRUMB_BASELINE + 70 - (ROW_Y - TAB_H / 2 - 200),
          background: COLOR.bg, // QA m6: lit slab removed, separators only
          borderBottom: `2px solid ${COLOR.bandEdge}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: LAYOUT.planeLeft,
          top: ROW_Y + TAB_H / 2,
          width: planeWidth,
          height: 2,
          background: COLOR.bandEdge,
        }}
      />
      {/* active tab */}
      <div
        style={{
          position: "absolute",
          left: -260,
          top: ROW_Y - TAB_H / 2,
          width: 1000,
          height: TAB_H,
          background: "#000000",
          borderTop: `4px solid ${COLOR.chromeAccentRed}`,
          borderRight: `2px solid ${COLOR.bandEdge}`,
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          paddingLeft: 260,
          gap: 60,
        }}
      >
        <span style={text}>{CHROME.activeTab}</span>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            background: COLOR.chromeAccentYellow,
          }}
        />
      </div>
      {/* second tab */}
      <div
        style={{
          position: "absolute",
          left: 740,
          top: ROW_Y - TAB_H / 2,
          height: TAB_H,
          display: "flex",
          alignItems: "center",
          paddingLeft: 60,
          gap: 28,
        }}
      >
        <div
          style={{
            width: 64,
            height: 52,
            borderRadius: 6,
            background: COLOR.tsChipBg,
            color: COLOR.tsChipText,
            fontFamily: FONT_FAMILY,
            fontWeight: 500,
            fontSize: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          TS
        </div>
        <span style={text}>{CHROME.otherTab}</span>
      </div>
      {/* breadcrumb */}
      <div
        style={{
          ...text,
          position: "absolute",
          left: 0,
          top: CRUMB_BASELINE - CHROME_FONT_SIZE,
          lineHeight: `${CHROME_FONT_SIZE * 1.2}px`,
        }}
      >
        {CHROME.breadcrumb.join("  ›  ")}
        {"  ›  "}
        <span style={{ color: COLOR.chromeAccentRed }}>fn</span>{" "}
        <span style={{ color: COLOR.chromeAccentYellow }}>{CHROME.fnName}</span>
      </div>
    </div>
  );
};
