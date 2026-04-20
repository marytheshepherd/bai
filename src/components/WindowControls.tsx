import { useEffect, useState } from "react";
import { Minus, Maximize2, Minimize2, X } from "lucide-react";
import { getCurrentWindow } from "@tauri-apps/api/window";

export default function WindowControls() {
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const win = getCurrentWindow();
    win.isFullscreen().then(setFullscreen);
    let unlisten: (() => void) | null = null;
    win.onResized(async () => {
      setFullscreen(await win.isFullscreen());
    }).then((fn) => {
      unlisten = fn;
    });
    return () => {
      unlisten?.();
    };
  }, []);

  const win = getCurrentWindow();

  return (
    <div className="flex gap-1">
      <button
        onClick={() => win.minimize()}
        className="w-7 h-7 rounded-full flex items-center justify-center text-stone-400 hover:text-stone-700 hover:bg-black/5 transition-colors duration-100"
        title="Minimize"
      >
        <Minus size={12} strokeWidth={2.5} />
      </button>
      <button
        onClick={() => win.setFullscreen(!fullscreen)}
        className="w-7 h-7 rounded-full flex items-center justify-center text-stone-400 hover:text-stone-700 hover:bg-black/5 transition-colors duration-100"
        title={fullscreen ? "Exit Fullscreen" : "Fullscreen"}
      >
        {fullscreen ? (
          <Minimize2 size={11} strokeWidth={2.5} />
        ) : (
          <Maximize2 size={11} strokeWidth={2.5} />
        )}
      </button>
      <button
        onClick={() => win.close()}
        className="w-7 h-7 rounded-full flex items-center justify-center text-stone-400 hover:text-red-500 hover:bg-red-100 transition-colors duration-100"
        title="Close"
      >
        <X size={12} strokeWidth={2.5} />
      </button>
    </div>
  );
}
