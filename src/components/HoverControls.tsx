import { ArrowLeft } from "lucide-react";
import { THEME, DARK_THEME } from "../lib/theme";
import WindowControls from "./WindowControls";

type FontFamily = "serif" | "sans";

interface Props {
  onBack: () => void;
  wordCount: number;
  fontFamily: FontFamily;
  onFontChange: (f: FontFamily) => void;
  zoom: number;
  onZoomChange: (z: number) => void;
  showControls: boolean;
  darkMode: boolean;
}

export default function HoverControls({
  onBack,
  wordCount,
  fontFamily,
  onFontChange,
  zoom,
  onZoomChange,
  showControls,
  darkMode,
}: Props) {
  const vis = showControls ? "opacity-100" : "opacity-0 pointer-events-none";
  const theme = darkMode ? DARK_THEME : THEME;
  const textCls = "text-stone-400";
  const hoverCls = darkMode
    ? "hover:text-stone-200 hover:bg-white/5"
    : "hover:text-stone-700 hover:bg-black/5";

  return (
    <>
      {/* Top bar */}
      <div
        className={`fixed top-0 left-0 right-0 h-11 flex items-center justify-between px-3 transition-opacity duration-200 ${vis}`}
        style={{
          backgroundColor: theme.editorBg,
          borderBottom: `1px solid ${theme.controlBorder}`,
        }}
      >
        <button
          onClick={onBack}
          className={`w-8 h-8 rounded-full flex items-center justify-center ${textCls} ${hoverCls} transition-all duration-150`}
          title="Back"
        >
          <ArrowLeft size={15} strokeWidth={2} />
        </button>

        {/* Draggable middle */}
        <div className="flex-1 h-full" data-tauri-drag-region />

        <WindowControls />
      </div>

      {/* Bottom bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 h-11 flex items-center justify-between px-5 transition-opacity duration-200 ${vis}`}
        style={{
          backgroundColor: theme.editorBg,
          borderTop: `1px solid ${theme.controlBorder}`,
        }}
      >
        {/* Word count */}
        <span className={`text-xs ${textCls} pointer-events-none select-none`}>
          {wordCount} {wordCount === 1 ? "word" : "words"}
        </span>

        {/* Font + Zoom */}
        <div className="flex items-center gap-3">
          <div
            className="flex rounded-full overflow-hidden text-[11px] border"
            style={{ borderColor: theme.controlBorder }}
          >
            <button
              onClick={() => onFontChange("sans")}
              className={`px-3 py-1 transition-colors duration-100 ${textCls} ${hoverCls}`}
              style={
                fontFamily === "sans"
                  ? { backgroundColor: theme.controlActiveBg, color: darkMode ? "#D6D0C4" : "#44403C" }
                  : {}
              }
            >
              Sans
            </button>
            <button
              onClick={() => onFontChange("serif")}
              className={`px-3 py-1 transition-colors duration-100 ${textCls} ${hoverCls}`}
              style={
                fontFamily === "serif"
                  ? { backgroundColor: theme.controlActiveBg, color: darkMode ? "#D6D0C4" : "#44403C" }
                  : {}
              }
            >
              Serif
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onZoomChange(Math.max(10, zoom - 1))}
              className={`w-6 h-6 rounded-full flex items-center justify-center ${textCls} ${hoverCls} transition-colors duration-100 text-base leading-none`}
              title="Decrease font size"
            >
              −
            </button>
            <span className={`text-[11px] ${textCls} w-7 text-center select-none`}>
              {zoom}
            </span>
            <button
              onClick={() => onZoomChange(Math.min(24, zoom + 1))}
              className={`w-6 h-6 rounded-full flex items-center justify-center ${textCls} ${hoverCls} transition-colors duration-100 text-base leading-none`}
              title="Increase font size"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
