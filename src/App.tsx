import { useEffect } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { getCurrentWindow } from "@tauri-apps/api/window";
import LandingPage from "./components/LandingPage";
import WritingPage from "./components/WritingPage";

export default function App() {
  useEffect(() => {
    const win = getCurrentWindow();
    const handler = async (e: KeyboardEvent) => {
      if (e.key === "F11") {
        e.preventDefault();
        const fs = await win.isFullscreen();
        win.setFullscreen(!fs);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/note/:id" element={<WritingPage />} />
      </Routes>
    </HashRouter>
  );
}
