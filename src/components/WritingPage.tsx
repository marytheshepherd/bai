import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import { Extension } from "@tiptap/core";
import { getNote, updateNote } from "../lib/db";
import { THEME, DARK_THEME } from "../lib/theme";
import BubbleToolbar from "./BubbleToolbar";
import HoverControls from "./HoverControls";

type FontFamily = "serif" | "sans";

const FONT_MAP: Record<FontFamily, string> = {
  serif: 'Georgia, "Times New Roman", serif',
  sans: '"Arial", "Inter", system-ui, sans-serif',
};

const TabIndent = Extension.create({
  name: "tabIndent",
  addKeyboardShortcuts() {
    return {
      Tab: ({ editor }) => {
        if (editor.can().sinkListItem("listItem")) {
          return editor.commands.sinkListItem("listItem");
        }
        editor.commands.insertContent("\u00A0\u00A0\u00A0\u00A0");
        return true;
      },
      "Shift-Tab": ({ editor }) => {
        return editor.commands.liftListItem("listItem");
      },
    };
  },
});

/** Prevents Enter from inserting a newline (for title) */
const NoNewline = Extension.create({
  name: "noNewline",
  addKeyboardShortcuts() {
    return {
      Enter: () => true,
      "Shift-Enter": () => true,
    };
  },
});

export default function WritingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [fontFamily, setFontFamily] = useState<FontFamily>(() => {
    const saved = localStorage.getItem("fontFamily");
    return saved === "sans" ? "sans" : "serif";
  });
  const [zoom, setZoom] = useState(14);
  const [darkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) return saved === "true";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const theme = darkMode ? DARK_THEME : THEME;
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    const show = () => setShowControls(true);
    const hide = () => setShowControls(false);
    window.addEventListener("mousemove", show);
    window.addEventListener("keydown", hide);
    return () => {
      window.removeEventListener("mousemove", show);
      window.removeEventListener("keydown", hide);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("fontFamily", fontFamily);
  }, [fontFamily]);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bodyEditorRef = useRef<ReturnType<typeof useEditor>>(null);

  // ── Title editor ────────────────────────────────────────────────────────
  const titleEditor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
        bulletList: false,
        orderedList: false,
        blockquote: false,
        codeBlock: false,
        horizontalRule: false,
        code: false,
      }),
      TextAlign.configure({ types: ["paragraph"] }),
      Placeholder.configure({ placeholder: "Untitled" }),
      NoNewline,
    ],
    content: "",
    editorProps: {
      attributes: {
        class:
          "outline-none font-semibold text-stone-900 w-full bg-transparent",
      },
      handleKeyDown: (_view, event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          bodyEditorRef.current?.commands.focus("start");
          return true;
        }
        return false;
      },
    },
  });

  // ── Body editor ─────────────────────────────────────────────────────────
  const bodyEditor = useEditor({
    extensions: [
      StarterKit,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Start writing..." }),
      TabIndent,
    ],
    content: "",
    editorProps: {
      attributes: {
        class: "outline-none min-h-[60vh] leading-relaxed text-stone-800",
      },
    },
  });

  // Keep ref in sync so NoNewline handler can focus body editor
  useEffect(() => {
    bodyEditorRef.current = bodyEditor;
  }, [bodyEditor]);

  // ── Load note ────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!id || !titleEditor || !bodyEditor) return;
    getNote(id).then((n) => {
      if (!n) {
        navigate("/");
        return;
      }
      titleEditor.commands.setContent(n.title || "");
      bodyEditor.commands.setContent(n.content || "");
      setLoaded(true);
    });
  }, [id, titleEditor, bodyEditor]);

  // ── Auto-save ────────────────────────────────────────────────────────────
  function schedSave() {
    if (!id) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      updateNote(id, {
        title: titleEditor?.getHTML() ?? "",
        content: bodyEditor?.getHTML() ?? "",
      });
    }, 500);
  }

  useEffect(() => {
    if (!titleEditor || !bodyEditor || !id || !loaded) return;
    titleEditor.on("update", schedSave);
    bodyEditor.on("update", schedSave);
    return () => {
      titleEditor.off("update", schedSave);
      bodyEditor.off("update", schedSave);
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [titleEditor, bodyEditor, id, loaded]);

  async function handleBack() {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    await updateNote(id!, {
      title: titleEditor?.getHTML() ?? "",
      content: bodyEditor?.getHTML() ?? "",
    });
    navigate("/");
  }

  const [wordCount, setWordCount] = useState(0);
  useEffect(() => {
    if (!bodyEditor) return;
    const update = () =>
      setWordCount(
        bodyEditor.getText().trim().split(/\s+/).filter(Boolean).length
      );
    bodyEditor.on("update", update);
    return () => { bodyEditor.off("update", update); };
  }, [bodyEditor]);

  return (
    <div
      className={`group relative min-h-screen${darkMode ? " dark-mode" : ""}`}
      style={{
        fontFamily: FONT_MAP[fontFamily],
        fontSize: zoom,
        backgroundColor: theme.editorBg,
      }}
    >
      {/* Drag region */}
      <div
        className="absolute top-0 left-0 right-0 h-10"
        data-tauri-drag-region
      />

      {/* 1-inch margins + padding for fixed bars */}
      <div className="px-[1in] pt-[calc(0.5in+2.75rem)] pb-[calc(1.5in+2.75rem)]">
        {/* Title — TipTap editor for selection + formatting */}
        <div style={{ fontSize: zoom * 2, marginBottom: "1.5rem" }}>
          {titleEditor && (
            <>
              <BubbleToolbar editor={titleEditor} showHeading={false} />
              <EditorContent editor={titleEditor} />
            </>
          )}
        </div>

        {/* Body editor */}
        {bodyEditor && (
          <>
            <BubbleToolbar editor={bodyEditor} />
            <EditorContent editor={bodyEditor} />
          </>
        )}
      </div>

      <HoverControls
        onBack={handleBack}
        wordCount={wordCount}
        fontFamily={fontFamily}
        onFontChange={setFontFamily}
        zoom={zoom}
        onZoomChange={setZoom}
        showControls={showControls}
        darkMode={darkMode}
      />
    </div>
  );
}
