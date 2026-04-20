import { BubbleMenu } from "@tiptap/react/menus";
import { useEditorState } from "@tiptap/react";
import type { Editor } from "@tiptap/core";
import { AlignLeft, AlignCenter } from "lucide-react";
import { THEME } from "../lib/theme";

interface Props {
  editor: Editor;
  showHeading?: boolean;
}

export default function BubbleToolbar({ editor, showHeading = true }: Props) {
  const state = useEditorState({
    editor,
    selector: (ctx) => ({
      isBold: ctx.editor.isActive("bold"),
      isItalic: ctx.editor.isActive("italic"),
      isAlignLeft: ctx.editor.isActive({ textAlign: "left" }),
      isAlignCenter: ctx.editor.isActive({ textAlign: "center" }),
      isHeading: ctx.editor.isActive("heading", { level: 2 }),
    }),
  });

  return (
    <BubbleMenu
      editor={editor}
      options={{ placement: "top" }}
      className="flex items-center gap-0.5 rounded-full border px-2 py-1.5 animate-fadeUp"
      style={{
        backgroundColor: THEME.bubbleBg,
        borderColor: THEME.bubbleBorder,
        boxShadow: THEME.bubbleShadow,
      }}
    >
      <ToolBtn
        active={state.isBold}
        onMouseDown={() => editor.chain().focus().toggleBold().run()}
        className="font-bold text-[13px]"
        label="B"
      />
      <ToolBtn
        active={state.isItalic}
        onMouseDown={() => editor.chain().focus().toggleItalic().run()}
        className="italic text-[13px]"
        label="I"
      />
      <Divider />
      <ToolBtn
        active={state.isAlignLeft}
        onMouseDown={() => editor.chain().focus().setTextAlign("left").run()}
        icon={<AlignLeft size={13} strokeWidth={2} />}
      />
      <ToolBtn
        active={state.isAlignCenter}
        onMouseDown={() => editor.chain().focus().setTextAlign("center").run()}
        icon={<AlignCenter size={13} strokeWidth={2} />}
      />
      {showHeading && (
        <>
          <Divider />
          <ToolBtn
            active={state.isHeading}
            onMouseDown={() =>
              editor.chain().focus().toggleHeading({ level: 2 }).run()
            }
            className="font-semibold text-[11px] tracking-wide"
            label="T"
          />
        </>
      )}
    </BubbleMenu>
  );
}

function ToolBtn({
  active,
  onMouseDown,
  label,
  icon,
  className = "",
}: {
  active: boolean;
  onMouseDown: () => void;
  label?: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      onMouseDown={(e) => {
        e.preventDefault();
        onMouseDown();
      }}
      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-100 ${
        active
          ? "bg-stone-900 text-white"
          : "text-stone-500 hover:text-stone-900 hover:bg-stone-100"
      } ${className}`}
    >
      {icon ?? label}
    </button>
  );
}

function Divider() {
  return <div className="w-px h-4 bg-stone-200 mx-0.5" />;
}
