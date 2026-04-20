import { Trash2 } from "lucide-react";
import type { Note } from "../lib/types";
import { formatDate } from "../lib/utils";

interface Props {
  note: Note;
  darkMode?: boolean;
  style?: React.CSSProperties;
  onClick: () => void;
  onDelete: () => void;
}

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, "").trim();
}

export default function NoteCard({ note, darkMode = false, style, onClick, onDelete }: Props) {
  const title = stripHtml(note.title || "");
  return (
    <div
      className="group flex items-center rounded-2xl shadow-sm hover:shadow-md transition-all duration-150 cursor-pointer animate-fadeIn"
      style={style}
      onClick={onClick}
    >
      <div className="flex-1 px-5 py-4 min-w-0">
        <p
          className={`text-sm font-medium truncate ${
            title
              ? darkMode ? "text-stone-200" : "text-stone-900"
              : darkMode ? "text-stone-600" : "text-stone-400"
          }`}
        >
          {title || "Untitled"}
        </p>
        <p className={`text-xs mt-0.5 ${darkMode ? "text-stone-600" : "text-stone-400"}`}>
          {formatDate(note.updated_at)}
        </p>
      </div>
      <button
        className="mr-4 flex-shrink-0 p-2 rounded-xl text-stone-300 hover:text-red-400 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all duration-150"
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        title="Delete note"
      >
        <Trash2 size={15} strokeWidth={2} />
      </button>
    </div>
  );
}
