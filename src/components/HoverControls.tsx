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
  const textCls = darkMode ? "text-stone-400" : "text-stone-400";
  const hoverCls = darkMode
    ? "hover:text-stone-200 hover:bg-white/5"
    : "hover:text-stone-700 hover:bg-black/5";

  return (
    <>
      {/* Back button — top left */}
      <button
        onClick={onBack}
        className={`absolute top-5 left-5 w-8 h-8 rounded-full flex items-center justify-center ${textCls} ${hoverCls} transition-all duration-150 ${vis}`}
        title="Back"
      >
        <ArrowLeft size={15} strokeWidth={2} />
      </button>

      {/* Window controls — top right */}
      <div className={`absolute top-5 right-5 transition-opacity duration-200 ${vis}`}>
        <WindowControls />
      </div>

      {/* Word count — bottom left */}
      <div className={`absolute bottom-5 left-5 text-xs ${textCls} transition-opacity duration-200 pointer-events-none select-none ${vis}`}>
        {wordCount} {wordCount === 1 ? "word" : "words"}
      </div>

      {/* Font + Zoom — bottom right */}
      <div className={`absolute bottom-5 right-5 flex items-center gap-3 transition-opacity duration-200 ${vis}`}>
        {/* Font toggle */}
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

        {/* Zoom controls */}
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
    </>
  );
}
