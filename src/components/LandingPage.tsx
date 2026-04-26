import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import baiIcon from "../assets/bai_icon.png";
import heiIcon from "../assets/hei_icon.png";
import type { Note } from "../lib/types";
import { getNotes, createNote, deleteNote } from "../lib/db";
import { THEME, DARK_THEME } from "../lib/theme";
import NoteCard from "./NoteCard";
import WindowControls from "./WindowControls";

export default function LandingPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) return saved === "true";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  function toggleDark() {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem("darkMode", String(next));
  }
  const navigate = useNavigate();
  const theme = darkMode ? DARK_THEME : THEME;

  useEffect(() => {
    getNotes().then(setNotes);
  }, []);

  async function handleNew() {
    const id = await createNote();
    navigate(`/note/${id}`);
  }

  async function handleDelete(id: string) {
    await deleteNote(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div
      className="group relative h-screen overflow-hidden select-none transition-colors duration-300"
      style={{ backgroundColor: theme.landingBg }}
    >
      {/* Drag region + window controls */}
      <div
        className="absolute top-0 left-0 right-0 h-10 z-10 flex items-center justify-end pr-3"
        data-tauri-drag-region
      >
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <WindowControls />
        </div>
      </div>

      <div className="h-full overflow-y-auto">
      <div className="max-w-2xl mx-auto px-8 pt-12 pb-16">
        {/* App icon — click to toggle dark/light */}
        <div className="mb-8">
          <img
            src={darkMode ? heiIcon : baiIcon}
            alt={darkMode ? "hei" : "bai"}
            className="w-8 h-8 opacity-60 cursor-pointer transition-opacity duration-200 hover:opacity-100"
            onClick={toggleDark}
          />
        </div>

        {/* New note card */}
        <button
          onClick={handleNew}
          className={`w-full mb-3 flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed py-5 transition-all duration-150 ${
            darkMode ? "text-stone-500" : "text-stone-400"
          }`}
          style={{ borderColor: theme.newNoteBorder }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.backgroundColor = theme.newNoteHoverBg;
            el.style.borderColor = theme.newNoteHoverBorder;
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.backgroundColor = "transparent";
            el.style.borderColor = theme.newNoteBorder;
          }}
        >
          <Plus size={15} strokeWidth={2.5} />
          <span className="text-sm font-medium">New note</span>
        </button>

        {/* Note list */}
        <div className="flex flex-col gap-2">
          {notes.map((note, i) => (
            <NoteCard
              key={note.id}
              note={note}
              darkMode={darkMode}
              style={{
                animationDelay: `${i * 40}ms`,
                backgroundColor: theme.cardBg,
                border: `1px solid ${theme.cardBorder}`,
              }}
              onClick={() => navigate(`/note/${note.id}`)}
              onDelete={() => handleDelete(note.id)}
            />
          ))}
          {notes.length === 0 && (
            <p className={`text-center text-sm py-10 ${darkMode ? "text-stone-600" : "text-stone-400"}`}>
              No notes yet
            </p>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
