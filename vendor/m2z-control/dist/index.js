"use client";
import { useEditor, EditorContent, BubbleMenu } from '@tiptap/react';
import { createContext, useEffect, useState, useRef, useCallback, useMemo, useContext, useId, useLayoutEffect } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import StarterKit from '@tiptap/starter-kit';
import { Mark, mergeAttributes } from '@tiptap/core';
import { createPortal } from 'react-dom';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { useSensors, useSensor, PointerSensor, KeyboardSensor, DndContext, closestCenter } from '@dnd-kit/core';
import { sortableKeyboardCoordinates, SortableContext, rectSortingStrategy, arrayMove, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// src/tiptap/M2ZEditor.tsx
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
var M2ZBgColor = Mark.create({
  name: "m2zBgColor",
  addAttributes() {
    return {
      color: {
        default: null,
        parseHTML: (element) => element.style.backgroundColor?.replace(/['"]+/g, "") || null,
        renderHTML: (attributes) => {
          if (!attributes.color) return {};
          return {
            style: `background-color: ${attributes.color}; border-radius: 0.2em; padding: 0 0.12em`
          };
        }
      }
    };
  },
  parseHTML() {
    return [{ tag: "span[data-m2z-bg-color]", getAttrs: (node) => {
      const el = node;
      return { color: el.style.backgroundColor || el.getAttribute("data-color") };
    } }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "span",
      mergeAttributes(HTMLAttributes, { "data-m2z-bg-color": "" }),
      0
    ];
  },
  addCommands() {
    return {
      setM2ZBgColor: (color) => ({ chain }) => chain().setMark(this.name, { color }).run(),
      unsetM2ZBgColor: () => ({ chain }) => chain().unsetMark(this.name).run()
    };
  }
});
var M2ZTextColor = Mark.create({
  name: "m2zTextColor",
  addAttributes() {
    return {
      color: {
        default: null,
        parseHTML: (element) => element.style.color?.replace(/['"]+/g, "") || null,
        renderHTML: (attributes) => {
          if (!attributes.color) return {};
          return { style: `color: ${attributes.color}` };
        }
      }
    };
  },
  parseHTML() {
    return [{ tag: "span[data-m2z-text-color]", getAttrs: (node) => {
      const el = node;
      return { color: el.style.color || el.getAttribute("data-color") };
    } }];
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "span",
      mergeAttributes(HTMLAttributes, { "data-m2z-text-color": "" }),
      0
    ];
  },
  addCommands() {
    return {
      setM2ZTextColor: (color) => ({ chain }) => chain().setMark(this.name, { color }).run(),
      unsetM2ZTextColor: () => ({ chain }) => chain().unsetMark(this.name).run()
    };
  }
});

// src/tiptap/create-m2z-editor.ts
function createM2ZEditorExtensions(options = {}) {
  const { placeholder = "Clique para editar\u2026", openLinksOnClick = true } = options;
  return [
    StarterKit.configure({
      heading: { levels: [2, 3] }
    }),
    Link.configure({
      openOnClick: openLinksOnClick,
      HTMLAttributes: { class: "m2z-text-m2z-primary m2z-underline" }
    }),
    Placeholder.configure({ placeholder }),
    M2ZTextColor,
    M2ZBgColor
  ];
}

// src/tiptap/m2z-color-palette.ts
var M2Z_TEXT_COLORS = [
  { label: "Padr\xE3o", value: "" },
  { label: "Ink", value: "#1d1d1f" },
  { label: "Cinza escuro", value: "#333336" },
  { label: "Cinza m\xE9dio", value: "#6e6e73" },
  { label: "Cinza claro", value: "#aeaeb2" },
  { label: "Branco", value: "#ffffff" },
  { label: "A\xE7\xE3o", value: "#0066cc" }
];
var M2Z_BG_COLORS = [
  { label: "Nenhum", value: "" },
  { label: "Cinza 50", value: "#f5f5f7" },
  { label: "Cinza 100", value: "#e8e8ed" },
  { label: "Cinza 200", value: "#d2d2d7" },
  { label: "Cinza 800", value: "#333336" },
  { label: "Ink", value: "#1d1d1f" }
];
function IconBold({ className }) {
  return /* @__PURE__ */ jsx("svg", { className, viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": true, children: /* @__PURE__ */ jsx("path", { d: "M4.5 2h4.1a3.2 3.2 0 0 1 2.2 5.6A3.4 3.4 0 0 1 12 12.5H4.5V2Zm2 2.2V6.8H8a1.1 1.1 0 1 0 0-2.2H6.5Zm0 4.6v2.7H8.4a1.4 1.4 0 0 0 0-2.8H6.5Z" }) });
}
function IconItalic({ className }) {
  return /* @__PURE__ */ jsx("svg", { className, viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": true, children: /* @__PURE__ */ jsx("path", { d: "M9.5 2 8.7 4H11l-3.4 8H5.5l.8-2H3L6.4 2h3.1Z" }) });
}
function IconStrike({ className }) {
  return /* @__PURE__ */ jsx("svg", { className, viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": true, children: /* @__PURE__ */ jsx("path", { d: "M3 8.5h10v-1H3v1Zm1.5-4a3 3 0 0 1 3.1-2.2h3.2a2.8 2.8 0 0 1 2.6 3.5H10a1.2 1.2 0 0 0-1.1-.9H7.6a1.1 1.1 0 0 0-1 1.2c0 .6.5 1 1.2 1.3l2.2.8A3.2 3.2 0 0 1 12.5 13H8.8a3.4 3.4 0 0 1-3.3-2.6H6.8a1.4 1.4 0 0 0 1.3 1h3.7a1.2 1.2 0 0 0 1.1-1.4 1.1 1.1 0 0 0-1-.9l-2.2-.8A3.3 3.3 0 0 1 4.5 4.5Z" }) });
}
function IconLink({ className }) {
  return /* @__PURE__ */ jsx("svg", { className, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", "aria-hidden": true, children: /* @__PURE__ */ jsx("path", { d: "M6.2 9.8 9.8 6.2M5.4 7.4 3.8 8.9a2.2 2.2 0 0 0 0 3.1l.2.2a2.2 2.2 0 0 0 3.1 0l1.5-1.6M10.6 8.6l1.6-1.5a2.2 2.2 0 0 0 0-3.1l-.2-.2a2.2 2.2 0 0 0-3.1 0L7.4 5.4", strokeWidth: "1.25", strokeLinecap: "round" }) });
}
function IconList({ className }) {
  return /* @__PURE__ */ jsx("svg", { className, viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": true, children: /* @__PURE__ */ jsx("path", { d: "M2 4h1.5V2.5H2V4Zm0 5h1.5V7.5H2V9Zm0 5h1.5V12.5H2V14ZM5 3.25h9v1.5H5v-1.5Zm0 5h9v1.5H5v-1.5Zm0 5h9v1.5H5v-1.5Z" }) });
}
function IconTextColor({ className, color }) {
  return /* @__PURE__ */ jsxs("svg", { className, viewBox: "0 0 16 16", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx("path", { d: "M8 2.5 12.5 12H10.6l-.9-2.2H6.3l-.9 2.2H3.5L8 2.5Zm0 3.2L6.8 9h2.4L8 5.7Z", fill: "currentColor" }),
    /* @__PURE__ */ jsx("rect", { x: "2.5", y: "13", width: "11", height: "1.5", rx: "0.75", fill: color ?? "#1d1d1f" })
  ] });
}
function IconHighlight({ className, color }) {
  return /* @__PURE__ */ jsxs("svg", { className, viewBox: "0 0 16 16", "aria-hidden": true, children: [
    /* @__PURE__ */ jsx(
      "path",
      {
        d: "M3.5 11.5 9 6l3 3-5.5 5.5H3.5v-3Zm8.8-6.3 1.2-1.2a1 1 0 0 1 1.4 0l.8.8a1 1 0 0 1 0 1.4l-1.2 1.2-2.2-2.2Z",
        fill: "currentColor"
      }
    ),
    /* @__PURE__ */ jsx("rect", { x: "2", y: "13", width: "12", height: "2", rx: "1", fill: color ?? "#e8e8ed" })
  ] });
}
function ColorPanelPortal({
  anchorRef,
  open,
  onClose,
  ignoreOutsideCloseRef,
  children
}) {
  const panelRef = useRef(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  useEffect(() => {
    if (!open || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({
      top: rect.bottom + 6,
      left: Math.max(8, rect.left + rect.width / 2 - 80)
    });
  }, [open, anchorRef]);
  useEffect(() => {
    if (!open) return;
    function isNativeColorPickerActive() {
      const active = document.activeElement;
      return active instanceof HTMLInputElement && active.type === "color";
    }
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    function onPointerDown(e) {
      const target = e.target;
      if (panelRef.current?.contains(target)) return;
      if (anchorRef.current?.contains(target)) return;
      if (ignoreOutsideCloseRef?.current) return;
      if (isNativeColorPickerActive()) return;
      onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, [open, onClose, anchorRef, ignoreOutsideCloseRef]);
  if (!open || typeof document === "undefined") return null;
  return createPortal(
    /* @__PURE__ */ jsx(
      "div",
      {
        ref: panelRef,
        className: "m2z-bubble-panel",
        style: { top: pos.top, left: pos.left },
        role: "dialog",
        onMouseDown: (e) => e.preventDefault(),
        children
      }
    ),
    document.body
  );
}
function M2ZBubbleMenu({ editor }) {
  const [panel, setPanel] = useState(null);
  const textBtnRef = useRef(null);
  const bgBtnRef = useRef(null);
  const colorPickerActiveRef = useRef(false);
  const markColorPickerOpen = useCallback(() => {
    colorPickerActiveRef.current = true;
  }, []);
  const markColorPickerClosed = useCallback(() => {
    window.setTimeout(() => {
      colorPickerActiveRef.current = false;
    }, 400);
  }, []);
  const closePanel = useCallback(() => setPanel(null), []);
  const setLink = useCallback(() => {
    closePanel();
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL do link", previousUrl ?? "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor, closePanel]);
  const applyTextColor = useCallback(
    (color, closeAfter = true) => {
      if (!color) editor.chain().focus().unsetM2ZTextColor().run();
      else editor.chain().focus().setM2ZTextColor(color).run();
      if (closeAfter) closePanel();
    },
    [editor, closePanel]
  );
  const applyBgColor = useCallback(
    (color, closeAfter = true) => {
      if (!color) editor.chain().focus().unsetM2ZBgColor().run();
      else editor.chain().focus().setM2ZBgColor(color).run();
      if (closeAfter) closePanel();
    },
    [editor, closePanel]
  );
  const textSwatches = M2Z_TEXT_COLORS.filter((c) => c.value);
  const bgSwatches = M2Z_BG_COLORS.filter((c) => c.value);
  const activeText = editor.getAttributes("m2zTextColor").color;
  const activeBg = editor.getAttributes("m2zBgColor").color;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      BubbleMenu,
      {
        editor,
        tippyOptions: {
          duration: 100,
          placement: "top",
          offset: [0, 8],
          appendTo: () => document.body,
          interactive: true,
          maxWidth: "none"
        },
        shouldShow: ({ editor: ed }) => panel !== null || !ed.state.selection.empty,
        className: "m2z-bubble-menu",
        children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-icon-btn",
              "data-active": editor.isActive("bold"),
              onClick: () => {
                closePanel();
                editor.chain().focus().toggleBold().run();
              },
              "aria-label": "Negrito",
              children: /* @__PURE__ */ jsx(IconBold, { className: "m2z-bubble-icon" })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-icon-btn",
              "data-active": editor.isActive("italic"),
              onClick: () => {
                closePanel();
                editor.chain().focus().toggleItalic().run();
              },
              "aria-label": "It\xE1lico",
              children: /* @__PURE__ */ jsx(IconItalic, { className: "m2z-bubble-icon" })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-icon-btn",
              "data-active": editor.isActive("strike"),
              onClick: () => {
                closePanel();
                editor.chain().focus().toggleStrike().run();
              },
              "aria-label": "Tachado",
              children: /* @__PURE__ */ jsx(IconStrike, { className: "m2z-bubble-icon" })
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "m2z-bubble-divider", "aria-hidden": true }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-icon-btn",
              "data-active": editor.isActive("heading", { level: 2 }),
              onClick: () => {
                closePanel();
                editor.chain().focus().toggleHeading({ level: 2 }).run();
              },
              "aria-label": "T\xEDtulo H2",
              children: /* @__PURE__ */ jsx("span", { className: "m2z-bubble-icon-label", children: "H2" })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-icon-btn",
              "data-active": editor.isActive("bulletList"),
              onClick: () => {
                closePanel();
                editor.chain().focus().toggleBulletList().run();
              },
              "aria-label": "Lista",
              children: /* @__PURE__ */ jsx(IconList, { className: "m2z-bubble-icon" })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-icon-btn",
              "data-active": editor.isActive("link"),
              onClick: setLink,
              "aria-label": "Link",
              children: /* @__PURE__ */ jsx(IconLink, { className: "m2z-bubble-icon" })
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "m2z-bubble-divider", "aria-hidden": true }),
          /* @__PURE__ */ jsx(
            "button",
            {
              ref: textBtnRef,
              type: "button",
              className: "m2z-bubble-icon-btn",
              "data-active": panel === "text",
              "aria-label": "Cor do texto",
              "aria-expanded": panel === "text",
              onClick: () => setPanel((p) => p === "text" ? null : "text"),
              children: /* @__PURE__ */ jsx(IconTextColor, { className: "m2z-bubble-icon", color: activeText })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              ref: bgBtnRef,
              type: "button",
              className: "m2z-bubble-icon-btn",
              "data-active": panel === "bg",
              "aria-label": "Cor de fundo",
              "aria-expanded": panel === "bg",
              onClick: () => setPanel((p) => p === "bg" ? null : "bg"),
              children: /* @__PURE__ */ jsx(IconHighlight, { className: "m2z-bubble-icon", color: activeBg })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      ColorPanelPortal,
      {
        anchorRef: textBtnRef,
        open: panel === "text",
        onClose: closePanel,
        ignoreOutsideCloseRef: colorPickerActiveRef,
        children: /* @__PURE__ */ jsxs("div", { className: "m2z-bubble-swatch-grid", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-swatch m2z-bubble-swatch--reset",
              title: "Padr\xE3o",
              onClick: () => applyTextColor(""),
              children: "\u2205"
            }
          ),
          textSwatches.map((c) => /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-swatch",
              title: c.label,
              "data-active": activeText === c.value,
              onClick: () => applyTextColor(c.value),
              children: /* @__PURE__ */ jsx("span", { style: { color: c.value }, children: "A" })
            },
            c.label
          )),
          /* @__PURE__ */ jsxs(
            "label",
            {
              className: "m2z-bubble-swatch m2z-bubble-swatch--picker",
              title: "Personalizar",
              onMouseDown: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "color",
                    className: "m2z-bubble-color-input",
                    defaultValue: activeText ?? "#1d1d1f",
                    onFocus: markColorPickerOpen,
                    onBlur: markColorPickerClosed,
                    onInput: (e) => applyTextColor(e.currentTarget.value, false)
                  }
                ),
                "+"
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsx(
      ColorPanelPortal,
      {
        anchorRef: bgBtnRef,
        open: panel === "bg",
        onClose: closePanel,
        ignoreOutsideCloseRef: colorPickerActiveRef,
        children: /* @__PURE__ */ jsxs("div", { className: "m2z-bubble-swatch-grid", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-swatch m2z-bubble-swatch--reset",
              title: "Sem fundo",
              onClick: () => applyBgColor(""),
              children: "\u2205"
            }
          ),
          bgSwatches.map((c) => /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-bubble-swatch m2z-bubble-swatch--fill",
              title: c.label,
              "data-active": activeBg === c.value,
              style: { backgroundColor: c.value },
              onClick: () => applyBgColor(c.value)
            },
            c.label
          )),
          /* @__PURE__ */ jsxs(
            "label",
            {
              className: "m2z-bubble-swatch m2z-bubble-swatch--picker m2z-bubble-swatch--fill",
              title: "Personalizar",
              onMouseDown: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "color",
                    className: "m2z-bubble-color-input",
                    defaultValue: activeBg ?? "#e8e8ed",
                    onFocus: markColorPickerOpen,
                    onBlur: markColorPickerClosed,
                    onInput: (e) => applyBgColor(e.currentTarget.value, false)
                  }
                ),
                "+"
              ]
            }
          )
        ] })
      }
    )
  ] });
}
var SINGLE_PARAGRAPH_RE = /^<p(?:\s[^>]*)?>([\s\S]*)<\/p>$/i;
function M2ZEditorView({
  content,
  className
}) {
  const trimmed = (content || "<p></p>").trim();
  const singleParagraph = SINGLE_PARAGRAPH_RE.exec(trimmed);
  const isInline = /\binline(?:-|\b)/.test(className ?? "");
  const rootClass = cn("m2z-editor-root", !isInline && "block", className);
  if (singleParagraph && !/<\s*p[\s>]/i.test(singleParagraph[1])) {
    return /* @__PURE__ */ jsx(
      "span",
      {
        className: rootClass,
        dangerouslySetInnerHTML: { __html: singleParagraph[1] }
      }
    );
  }
  return /* @__PURE__ */ jsx("div", { className: rootClass, dangerouslySetInnerHTML: { __html: trimmed } });
}
function M2ZEditor({
  content = "<p></p>",
  mode = "view",
  placeholder = "Clique para editar\u2026",
  className,
  onChange
}) {
  const isEdit = mode === "edit";
  const editor = useEditor({
    extensions: createM2ZEditorExtensions({
      placeholder,
      openLinksOnClick: !isEdit
    }),
    content,
    editable: isEdit,
    immediatelyRender: false,
    onUpdate: ({ editor: ed }) => {
      onChange?.(ed.getHTML());
    },
    editorProps: {
      attributes: {
        class: cn(
          "m2z-prose m2z-outline-none",
          isEdit && "m2z-cursor-text",
          className
        )
      }
    }
  });
  useEffect(() => {
    if (!editor) return;
    editor.setEditable(isEdit);
  }, [editor, isEdit]);
  useEffect(() => {
    if (!editor || content === editor.getHTML()) return;
    editor.commands.setContent(content, false);
  }, [content, editor]);
  if (!editor) {
    return /* @__PURE__ */ jsx(
      M2ZEditorView,
      {
        content,
        className: cn(isEdit && "m2z-editor-root--wysiwyg", className)
      }
    );
  }
  if (!isEdit) {
    return /* @__PURE__ */ jsx(M2ZEditorView, { content, className });
  }
  const isInline = /\binline(?:-|\b)/.test(className ?? "");
  const Wrapper = isInline ? "span" : "div";
  return /* @__PURE__ */ jsxs(
    Wrapper,
    {
      className: cn(
        "m2z-editor-root m2z-editor-root--wysiwyg",
        isInline && "inline",
        className
      ),
      children: [
        /* @__PURE__ */ jsx(M2ZBubbleMenu, { editor }),
        /* @__PURE__ */ jsx(EditorContent, { editor })
      ]
    }
  );
}
function EditableText(props) {
  return /* @__PURE__ */ jsx(M2ZEditor, { ...props });
}

// src/lib/z-index.ts
var M2Z_Z = {
  /** Conteúdo do site (cliente): máximo permitido antes do modo edição */
  SITE_MAX: 999,
  /** Início da faixa reservada ao m2z-control */
  EDITOR_BASE: 1e3,
  /** Dicas visuais (ex.: "Arraste para reposicionar") */
  EDITOR_HINT: 1010,
  /** Controles locais (botões trocar imagem, handles de drag) */
  EDITOR_CONTROL: 1100,
  /** Painéis laterais, barras de ferramentas do editor */
  EDITOR_PANEL: 1200,
  /** Menus flutuantes (Tiptap bubble menu, popovers do editor) */
  EDITOR_BUBBLE: 1300,
  /** Modais exclusivos do modo edição */
  EDITOR_MODAL: 1400,
  /** Toasts / feedback do editor */
  EDITOR_TOAST: 1500,
  /** Teto da faixa m2z-control — não ultrapassar */
  EDITOR_MAX: 1599
};
var M2Z_Z_CLASS = {
  hint: "m2z-z-editor-hint",
  control: "m2z-z-editor-control",
  panel: "m2z-z-editor-panel",
  bubble: "m2z-z-editor-bubble",
  modal: "m2z-z-editor-modal",
  toast: "m2z-z-editor-toast"
};
var M2Z_HERO_LAYER = {
  BACKGROUND: 0,
  OVERLAY: 1,
  CONTENT: 2,
  IMAGE_CHROME: 3,
  SETTINGS_PANEL: 4
};
var M2Z_HERO_LAYER_CLASS = {
  background: "m2z-z-hero-bg",
  overlay: "m2z-z-hero-overlay",
  content: "m2z-z-hero-content",
  imageChrome: "m2z-z-hero-image-chrome",
  settingsPanel: "m2z-z-hero-settings"
};

// src/components/EditableItemList/editable-item-list-utils.ts
var EMPTY_EDITABLE_LIST_ITEM = "<p></p>";
function patchEditableListItem(items, index, html) {
  return items.map((item, i) => i === index ? html : item);
}
function removeEditableListItem(items, index, minItems = 1) {
  if (items.length <= minItems) return items;
  return items.filter((_, i) => i !== index);
}
function addEditableListItem(items, options) {
  const max = options?.maxItems ?? 24;
  if (items.length >= max) return items;
  return [...items, options?.html ?? EMPTY_EDITABLE_LIST_ITEM];
}
function EditableItemList({
  items,
  mode = "view",
  onItemsChange,
  columns = 1,
  className,
  listClassName,
  itemClassName,
  itemViewClassName,
  renderMarker,
  addLabel = "Adicionar item",
  newItemHtml = EMPTY_EDITABLE_LIST_ITEM,
  minItems = 1,
  maxItems = 24,
  placeholder
}) {
  const isEdit = mode === "edit" && Boolean(onItemsChange);
  const canAdd = isEdit && items.length < maxItems;
  const defaultMarker = /* @__PURE__ */ jsx("span", { className: "m2z-item-list__bullet", "aria-hidden": true });
  const patchItem = (index, html) => {
    onItemsChange?.(patchEditableListItem(items, index, html));
  };
  const removeItem = (index) => {
    onItemsChange?.(removeEditableListItem(items, index, minItems));
  };
  const appendItem = () => {
    onItemsChange?.(addEditableListItem(items, { html: newItemHtml, maxItems }));
  };
  return /* @__PURE__ */ jsxs("div", { className: cn("m2z-item-list", isEdit && "m2z-item-list--edit", className), children: [
    /* @__PURE__ */ jsx(
      "ul",
      {
        className: cn(
          "m2z-item-list__ul",
          columns === 2 && "m2z-item-list__ul--cols-2",
          listClassName
        ),
        children: items.map((item, index) => /* @__PURE__ */ jsxs("li", { className: cn("m2z-item-list__row", itemClassName), children: [
          renderMarker ? renderMarker(index) : defaultMarker,
          /* @__PURE__ */ jsx(
            EditableText,
            {
              mode,
              content: item,
              onChange: (html) => patchItem(index, html),
              className: cn("m2z-item-list__text", itemViewClassName),
              placeholder
            }
          ),
          isEdit && items.length > minItems ? /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: cn("m2z-item-list__remove", M2Z_Z_CLASS.control),
              onClick: () => removeItem(index),
              "aria-label": "Remover item",
              title: "Remover item",
              children: "\u2715"
            }
          ) : null
        ] }, `item-${index}`))
      }
    ),
    canAdd ? /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: cn("m2z-item-list__add", M2Z_Z_CLASS.control),
        onClick: appendItem,
        children: [
          "+ ",
          addLabel
        ]
      }
    ) : null
  ] });
}
var EditorToastContext = createContext(null);
var DEFAULT_DURATION = {
  success: 3200,
  error: 5600,
  warning: 4800,
  info: 4e3
};
function toastIcon(variant) {
  switch (variant) {
    case "success":
      return "\u2713";
    case "error":
      return "!";
    case "warning":
      return "\u26A0";
    default:
      return "i";
  }
}
function EditorToastCard({
  item,
  onDismiss
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(item.id), item.durationMs);
    return () => window.clearTimeout(timer);
  }, [item.durationMs, item.id, onDismiss]);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: item.variant === "error" ? "alert" : "status",
      className: cn(
        "m2z-editor-toast",
        `m2z-editor-toast--${item.variant}`,
        M2Z_Z_CLASS.toast
      ),
      children: [
        /* @__PURE__ */ jsx("span", { className: "m2z-editor-toast__icon", "aria-hidden": true, children: toastIcon(item.variant) }),
        /* @__PURE__ */ jsx("p", { className: "m2z-editor-toast__message", children: item.message }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "m2z-editor-toast__close",
            "aria-label": "Fechar",
            onClick: () => onDismiss(item.id),
            children: "\xD7"
          }
        )
      ]
    }
  );
}
function EditorToastProvider({ children }) {
  const [items, setItems] = useState([]);
  const [mounted, setMounted] = useState(false);
  const seq = useRef(0);
  useEffect(() => {
    setMounted(true);
  }, []);
  const dismiss = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);
  const push = useCallback((input) => {
    const variant = input.variant ?? "info";
    const id = `m2z-toast-${Date.now()}-${seq.current++}`;
    const item = {
      id,
      message: input.message,
      variant,
      durationMs: input.durationMs ?? DEFAULT_DURATION[variant]
    };
    setItems((prev) => [...prev.slice(-4), item]);
    return id;
  }, []);
  const value = useMemo(
    () => ({
      push,
      dismiss,
      success: (message, durationMs) => push({ message, variant: "success", durationMs }),
      error: (message, durationMs) => push({ message, variant: "error", durationMs }),
      warning: (message, durationMs) => push({ message, variant: "warning", durationMs }),
      info: (message, durationMs) => push({ message, variant: "info", durationMs })
    }),
    [push, dismiss]
  );
  return /* @__PURE__ */ jsxs(EditorToastContext.Provider, { value, children: [
    children,
    mounted ? createPortal(
      /* @__PURE__ */ jsx("div", { className: "m2z-editor-toast-stack", "aria-live": "polite", children: items.map((item) => /* @__PURE__ */ jsx(EditorToastCard, { item, onDismiss: dismiss }, item.id)) }),
      document.body
    ) : null
  ] });
}
function useEditorToast() {
  const ctx = useContext(EditorToastContext);
  if (!ctx) {
    throw new Error("useEditorToast requer EditorToastProvider");
  }
  return ctx;
}
function useEditorToastOptional() {
  return useContext(EditorToastContext);
}
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function clampFocus(value) {
  return clamp(value, 0, 100);
}
function computeCoverMetrics(containerW, containerH, imageW, imageH, scale) {
  if (containerW <= 0 || containerH <= 0 || imageW <= 0 || imageH <= 0) return null;
  const containerRatio = containerW / containerH;
  const imageRatio = imageW / imageH;
  let renderW;
  let renderH;
  if (imageRatio > containerRatio) {
    renderH = containerH;
    renderW = containerH * imageRatio;
  } else {
    renderW = containerW;
    renderH = containerW / imageRatio;
  }
  renderW *= scale;
  renderH *= scale;
  return {
    renderW,
    renderH,
    maxPanX: Math.max(0, (renderW - containerW) / 2),
    maxPanY: Math.max(0, (renderH - containerH) / 2)
  };
}
function focusToPan(focus, maxPan) {
  if (maxPan <= 0) return 0;
  return (50 - focus) / 50 * maxPan;
}
function panToFocus(pan, maxPan) {
  if (maxPan <= 0) return 50;
  return clampFocus(50 - pan / maxPan * 50);
}
function EditableImage({
  src,
  alt = "",
  mode = "view",
  objectPositionX: controlledX,
  objectPositionY: controlledY,
  objectScale: controlledScale,
  className,
  containerClassName,
  onPositionXChange,
  onPositionChange,
  onScaleChange,
  onUpload,
  accept = "image/*",
  editChromeHost,
  extraEditChrome,
  allowReposition = true
}) {
  const isEdit = mode === "edit";
  const canReposition = isEdit && allowReposition;
  const inputId = useId();
  const containerRef = useRef(null);
  const dragRef = useRef(null);
  const [internalX, setInternalX] = useState(50);
  const [internalY, setInternalY] = useState(50);
  const [internalScale, setInternalScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [isFileDragOver, setIsFileDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [previewSrc, setPreviewSrc] = useState(null);
  const previewBlobRef = useRef(null);
  const uploadBaseSrcRef = useRef(src);
  const fileDragDepthRef = useRef(0);
  const toast = useEditorToastOptional();
  const [containerSize, setContainerSize] = useState({ w: 0, h: 0 });
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const xPercent = controlledX ?? internalX;
  const yPercent = controlledY ?? internalY;
  const scale = controlledScale ?? internalScale;
  const setX = useCallback(
    (value) => {
      const next = clampFocus(value);
      if (controlledX === void 0) setInternalX(next);
      onPositionXChange?.(next);
    },
    [controlledX, onPositionXChange]
  );
  const setY = useCallback(
    (value) => {
      const next = clampFocus(value);
      if (controlledY === void 0) setInternalY(next);
      onPositionChange?.(next);
    },
    [controlledY, onPositionChange]
  );
  const setScale = useCallback(
    (value) => {
      const clamped = clamp(value, 1, 2.5);
      if (controlledScale === void 0) setInternalScale(clamped);
      onScaleChange?.(clamped);
    },
    [controlledScale, onScaleChange]
  );
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const updateSize = () => {
      const rect = node.getBoundingClientRect();
      const w = node.clientWidth || rect.width;
      const h = node.clientHeight || rect.height;
      setContainerSize({ w, h });
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const metrics = computeCoverMetrics(
    containerSize.w,
    containerSize.h,
    naturalSize.w,
    naturalSize.h,
    scale
  );
  const metricsRef = useRef(metrics);
  metricsRef.current = metrics;
  const panX = metrics ? focusToPan(xPercent, metrics.maxPanX) : 0;
  const panY = metrics ? focusToPan(yPercent, metrics.maxPanY) : 0;
  const applyPanDelta = useCallback(
    (dx, dy, origin) => {
      const m = metricsRef.current;
      if (!m) return;
      const nextPanX = clamp(
        focusToPan(origin.focusX, m.maxPanX) + dx,
        -m.maxPanX,
        m.maxPanX
      );
      const nextPanY = clamp(
        focusToPan(origin.focusY, m.maxPanY) + dy,
        -m.maxPanY,
        m.maxPanY
      );
      setX(panToFocus(nextPanX, m.maxPanX));
      setY(panToFocus(nextPanY, m.maxPanY));
    },
    [setX, setY]
  );
  const endDrag = useCallback(() => {
    dragRef.current = null;
    setIsDragging(false);
  }, []);
  useEffect(() => {
    if (!isDragging) return;
    const onPointerMove = (event) => {
      const origin = dragRef.current;
      if (!origin) return;
      event.preventDefault();
      applyPanDelta(
        event.clientX - origin.pointerX,
        event.clientY - origin.pointerY,
        origin
      );
    };
    const onPointerUp = () => endDrag();
    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [isDragging, applyPanDelta, endDrag]);
  const handlePointerDown = useCallback(
    (event) => {
      if (!canReposition || !metricsRef.current) return;
      const target = event.target;
      if (target.closest(".m2z-image-zoom, .m2z-image-upload")) return;
      event.preventDefault();
      event.stopPropagation();
      event.currentTarget.setPointerCapture(event.pointerId);
      dragRef.current = {
        pointerX: event.clientX,
        pointerY: event.clientY,
        focusX: xPercent,
        focusY: yPercent
      };
      setIsDragging(true);
    },
    [canReposition, xPercent, yPercent]
  );
  const handleImageLoad = useCallback((event) => {
    const img = event.currentTarget;
    setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
  }, []);
  const clearPreview = useCallback(() => {
    if (previewBlobRef.current) {
      URL.revokeObjectURL(previewBlobRef.current);
      previewBlobRef.current = null;
    }
    setPreviewSrc(null);
    setIsUploading(false);
  }, []);
  useEffect(() => {
    if (!previewSrc) return;
    if (src !== uploadBaseSrcRef.current) {
      clearPreview();
    }
  }, [src, previewSrc, clearPreview]);
  useEffect(
    () => () => {
      if (previewBlobRef.current) URL.revokeObjectURL(previewBlobRef.current);
    },
    []
  );
  const runUpload = useCallback(
    async (file) => {
      if (!onUpload) return;
      uploadBaseSrcRef.current = src;
      const blobUrl = URL.createObjectURL(file);
      if (previewBlobRef.current) URL.revokeObjectURL(previewBlobRef.current);
      previewBlobRef.current = blobUrl;
      setPreviewSrc(blobUrl);
      setIsUploading(true);
      try {
        await onUpload(file);
      } catch (error) {
        clearPreview();
        const message = error instanceof Error ? error.message : "Falha ao enviar imagem";
        toast?.error(message);
        throw error;
      } finally {
        setIsUploading(false);
      }
    },
    [onUpload, src, clearPreview, toast]
  );
  const handleFile = useCallback(
    async (event) => {
      const file = event.target.files?.[0];
      if (file) await runUpload(file);
      event.target.value = "";
    },
    [runUpload]
  );
  const uploadFile = useCallback(
    async (file) => {
      if (!file.type.startsWith("image/")) return;
      await runUpload(file);
    },
    [runUpload]
  );
  const hasFileDrag = useCallback((event) => {
    return [...event.dataTransfer.types].includes("Files");
  }, []);
  const handleDragEnter = useCallback(
    (event) => {
      if (!isEdit || !onUpload || !hasFileDrag(event)) return;
      event.preventDefault();
      fileDragDepthRef.current += 1;
      setIsFileDragOver(true);
    },
    [isEdit, onUpload, hasFileDrag]
  );
  const handleDragLeave = useCallback(
    (event) => {
      if (!isEdit || !onUpload) return;
      fileDragDepthRef.current = Math.max(0, fileDragDepthRef.current - 1);
      if (fileDragDepthRef.current === 0) setIsFileDragOver(false);
    },
    [isEdit, onUpload]
  );
  const handleDragOver = useCallback(
    (event) => {
      if (!isEdit || !onUpload || !hasFileDrag(event)) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "copy";
    },
    [isEdit, onUpload, hasFileDrag]
  );
  const handleDrop = useCallback(
    async (event) => {
      if (!isEdit || !onUpload) return;
      event.preventDefault();
      fileDragDepthRef.current = 0;
      setIsFileDragOver(false);
      const file = [...event.dataTransfer.files].find((f) => f.type.startsWith("image/"));
      if (file) await uploadFile(file);
    },
    [isEdit, onUpload, uploadFile]
  );
  const useAbsoluteLayout = metrics && naturalSize.w > 0 && naturalSize.h > 0;
  const displaySrc = previewSrc ?? src;
  const editChrome = isEdit ? /* @__PURE__ */ jsxs(Fragment, { children: [
    canReposition ? /* @__PURE__ */ jsx(
      "div",
      {
        className: cn(
          "m2z-pointer-events-none m2z-absolute m2z-inset-x-0 m2z-top-2 m2z-flex m2z-justify-center",
          M2Z_Z_CLASS.hint
        ),
        children: /* @__PURE__ */ jsx("span", { className: "m2z-ctrl-badge m2z-border-0 m2z-bg-black/60 m2z-text-white", children: "Arraste para reposicionar \xB7 solte arquivo para trocar \xB7 zoom expande o alcance" })
      }
    ) : null,
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: cn(
          "m2z-image-zoom",
          M2Z_Z_CLASS.control,
          "m2z-pointer-events-auto m2z-opacity-100"
        ),
        children: [
          /* @__PURE__ */ jsxs("div", { className: "m2z-image-zoom__label", children: [
            /* @__PURE__ */ jsx("span", { children: "Zoom" }),
            /* @__PURE__ */ jsxs("span", { children: [
              Math.round(scale * 100),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "range",
              min: 1,
              max: 2.5,
              step: 0.05,
              value: scale,
              onChange: (e) => setScale(Number(e.target.value)),
              className: "m2z-image-zoom__slider",
              "aria-label": "Zoom da imagem"
            }
          )
        ]
      }
    ),
    onUpload ? /* @__PURE__ */ jsx(
      "label",
      {
        htmlFor: inputId,
        className: cn(
          "m2z-image-upload m2z-image-upload--edit",
          isUploading && "m2z-image-upload--busy",
          M2Z_Z_CLASS.control
        ),
        children: isUploading ? "Enviando\u2026" : "Alterar imagem"
      }
    ) : null,
    extraEditChrome
  ] }) : null;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: containerRef,
      className: cn(
        "m2z-relative m2z-overflow-hidden m2z-bg-m2z-canvas-soft",
        isEdit && "m2z-group m2z-ring-1 m2z-ring-m2z-gray-200/90",
        isEdit && !canReposition && "m2z-pointer-events-none",
        isEdit && onUpload && isFileDragOver && "m2z-image-container--drop-active",
        containerClassName
      ),
      style: { touchAction: canReposition ? "none" : void 0 },
      onDragEnter: handleDragEnter,
      onDragLeave: handleDragLeave,
      onDragOver: handleDragOver,
      onDrop: handleDrop,
      children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: cn(
              "m2z-relative m2z-h-full m2z-w-full",
              canReposition && "m2z-cursor-grab",
              isDragging && "m2z-cursor-grabbing"
            ),
            children: /* @__PURE__ */ jsx(
              "img",
              {
                src: displaySrc,
                alt,
                draggable: false,
                onLoad: handleImageLoad,
                onPointerDown: handlePointerDown,
                style: useAbsoluteLayout && metrics ? {
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: metrics.renderW,
                  height: metrics.renderH,
                  maxWidth: "none",
                  transform: `translate(calc(-50% + ${panX}px), calc(-50% + ${panY}px))`,
                  willChange: isDragging ? "transform" : void 0
                } : {
                  objectPosition: `${xPercent}% ${yPercent}%`,
                  transform: `scale(${scale})`,
                  transformOrigin: "center center"
                },
                className: cn(
                  "m2z-select-none m2z-object-cover",
                  useAbsoluteLayout ? "m2z-max-w-none" : "m2z-h-full m2z-w-full",
                  className
                )
              }
            )
          }
        ),
        isEdit && onUpload && isFileDragOver ? /* @__PURE__ */ jsx("div", { className: "m2z-image-drop-overlay", "aria-hidden": true, children: /* @__PURE__ */ jsx("span", { className: "m2z-image-drop-overlay__label", children: "Solte a imagem aqui" }) }) : null,
        isUploading ? /* @__PURE__ */ jsx("div", { className: "m2z-image-uploading-overlay", "aria-live": "polite", children: /* @__PURE__ */ jsx("span", { className: "m2z-image-uploading-overlay__label", children: "Otimizando imagem\u2026" }) }) : null,
        onUpload ? /* @__PURE__ */ jsx(
          "input",
          {
            id: inputId,
            type: "file",
            accept,
            className: "m2z-sr-only",
            onChange: handleFile
          }
        ) : null,
        editChrome ? editChromeHost ? createPortal(editChrome, editChromeHost) : editChrome : null
      ]
    }
  );
}
function measureChWidth(el) {
  const probe = document.createElement("span");
  probe.textContent = "0";
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre;";
  const parent = el.closest(".ProseMirror") ?? el;
  const parentStyle = getComputedStyle(parent);
  probe.style.font = parentStyle.font;
  document.body.appendChild(probe);
  const measured = probe.getBoundingClientRect().width;
  document.body.removeChild(probe);
  const w = measured > 0 ? measured : parseFloat(parentStyle.fontSize) * 0.5;
  return w > 0 ? w : 8;
}
function ResizableTextBlock({
  mode = "view",
  maxWidthCh,
  onMaxWidthChChange,
  minCh = 8,
  maxCh = 52,
  className,
  children
}) {
  const isEdit = mode === "edit";
  const rootRef = useRef(null);
  const draggingRef = useRef(false);
  const blockStyle = {
    maxWidth: `min(100%, ${maxWidthCh}ch)`,
    width: `min(100%, ${maxWidthCh}ch)`
  };
  const clampCh = useCallback(
    (ch) => Math.min(maxCh, Math.max(minCh, ch)),
    [maxCh, minCh]
  );
  const onResizePointerDown = (e) => {
    if (!onMaxWidthChChange || !rootRef.current) return;
    e.preventDefault();
    e.stopPropagation();
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onResizePointerMove = (e) => {
    if (!draggingRef.current || !onMaxWidthChChange || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const chPx = measureChWidth(rootRef.current);
    const nextCh = clampCh(Math.round((e.clientX - rect.left) / chPx));
    onMaxWidthChChange(nextCh);
  };
  const endResize = (e) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: rootRef,
      className: cn(
        "m2z-resizable-text",
        isEdit && onMaxWidthChChange && "m2z-resizable-text--edit",
        className
      ),
      style: blockStyle,
      "data-max-ch": maxWidthCh,
      children: [
        children,
        isEdit && onMaxWidthChChange ? /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: cn("m2z-resizable-text__handle", M2Z_Z_CLASS.control),
            "aria-label": "Redimensionar largura do texto",
            title: "Arraste para ajustar a largura",
            onPointerDown: onResizePointerDown,
            onPointerMove: onResizePointerMove,
            onPointerUp: endResize,
            onPointerCancel: endResize
          }
        ) : null
      ]
    }
  );
}
function ColorPickerField({ label, value, onChange }) {
  const normalized = /^#[0-9a-f]{6}$/i.test(value) ? value : "#000000";
  return /* @__PURE__ */ jsxs(
    "label",
    {
      className: "m2z-color-picker-field",
      onMouseDown: (e) => e.stopPropagation(),
      onPointerDown: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ jsx("span", { className: "m2z-color-picker-field__label", children: label }),
        /* @__PURE__ */ jsxs("span", { className: "m2z-color-picker-field__control", children: [
          /* @__PURE__ */ jsx(
            "span",
            {
              className: "m2z-color-picker-field__swatch",
              style: { backgroundColor: normalized },
              "aria-hidden": true
            }
          ),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "color",
              className: "m2z-color-picker-field__input",
              value: normalized,
              onChange: (e) => onChange(e.target.value),
              "aria-label": label
            }
          ),
          /* @__PURE__ */ jsx("span", { className: "m2z-color-picker-field__hex", children: normalized.toUpperCase() })
        ] })
      ]
    }
  );
}

// src/components/EditableHeroBanner/hero-overlay-styles.ts
var HERO_OVERLAY_VARIANTS = [
  "none",
  "solid",
  "gradient-bottom",
  "gradient-top",
  "gradient-left",
  "gradient-right",
  "gradient-diagonal",
  "vignette",
  "duo-vertical",
  "duo-diagonal"
];
var HERO_OVERLAY_LABELS = {
  none: "Sem overlay",
  solid: "S\xF3lido",
  "gradient-bottom": "Gradiente \u2191",
  "gradient-top": "Gradiente \u2193",
  "gradient-left": "Gradiente \u2192",
  "gradient-right": "Gradiente \u2190",
  "gradient-diagonal": "Diagonal",
  vignette: "Vinheta",
  "duo-vertical": "Duo vertical",
  "duo-diagonal": "Duo diagonal"
};
function hexToRgb(hex) {
  const normalized = hex.replace("#", "").trim();
  const full = normalized.length === 3 ? normalized.split("").map((c) => c + c).join("") : normalized.slice(0, 6);
  const n = Number.parseInt(full, 16);
  if (Number.isNaN(n)) return { r: 0, g: 0, b: 0 };
  return { r: n >> 16 & 255, g: n >> 8 & 255, b: n & 255 };
}
function withAlpha(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${Math.min(1, Math.max(0, alpha))})`;
}
var INVERTED_VARIANT_MAP = {
  "gradient-left": "gradient-right",
  "gradient-right": "gradient-left",
  "gradient-top": "gradient-bottom",
  "gradient-bottom": "gradient-top"
};
function resolveHeroOverlayVariant(variant, inverted) {
  if (!inverted) return variant;
  return INVERTED_VARIANT_MAP[variant] ?? variant;
}
function buildHeroOverlayStyle(variant, color, color2, opacity, inverted = false) {
  const resolved = resolveHeroOverlayVariant(variant, inverted);
  const primary = inverted ? color2 : color;
  const secondary = inverted ? color : color2;
  const c = withAlpha(primary, opacity);
  const c2 = withAlpha(secondary, opacity);
  const cFade = withAlpha(primary, opacity * 0.15);
  const c2Fade = withAlpha(secondary, opacity * 0.35);
  switch (resolved) {
    case "none":
      return {};
    case "solid":
      return { backgroundColor: c };
    case "gradient-bottom":
      return { background: `linear-gradient(to top, ${c} 0%, transparent 72%)` };
    case "gradient-top":
      return { background: `linear-gradient(to bottom, ${c} 0%, transparent 72%)` };
    case "gradient-left":
      return { background: `linear-gradient(to right, ${c} 0%, transparent 72%)` };
    case "gradient-right":
      return { background: `linear-gradient(to left, ${c} 0%, transparent 72%)` };
    case "gradient-diagonal":
      return {
        background: `linear-gradient(135deg, ${c} 0%, transparent 55%, ${cFade} 100%)`
      };
    case "vignette":
      return {
        background: `radial-gradient(ellipse at center, transparent 35%, ${c} 100%)`
      };
    case "duo-vertical":
      return {
        background: `linear-gradient(to top, ${c} 0%, ${c2Fade} 45%, ${c2} 100%)`
      };
    case "duo-diagonal":
      return {
        background: `linear-gradient(135deg, ${c} 0%, ${c2} 100%)`
      };
    default:
      return {};
  }
}
function usesSecondOverlayColor(variant) {
  return variant === "duo-vertical" || variant === "duo-diagonal";
}
var HERO_CONTENT_ALIGN_LABELS = {
  left: "Esquerda",
  center: "Centro",
  right: "Direita"
};
function HeroOverlaySettingsPanel({
  overlayVariant,
  overlayColor,
  overlayColor2,
  overlayOpacity,
  overlayColorsInverted,
  contentAlign,
  repositionBackground,
  onOverlayVariantChange,
  onOverlayColorChange,
  onOverlayColor2Change,
  onOverlayOpacityChange,
  onOverlayColorsInvertedChange,
  onContentAlignChange,
  onRepositionBackgroundChange,
  onClose
}) {
  const showSecondColor = usesSecondOverlayColor(overlayVariant);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "m2z-hero-overlay-panel__header", children: [
      /* @__PURE__ */ jsx("p", { className: "m2z-hero-overlay-panel__title", children: "Configurar banner" }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-hero-overlay-panel__close", onClick: onClose, "aria-label": "Fechar", children: "\xD7" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "m2z-hero-overlay-panel__body", children: [
      /* @__PURE__ */ jsx("p", { className: "m2z-hero-overlay-panel__section-label", children: "Overlay" }),
      /* @__PURE__ */ jsx("div", { className: "m2z-hero-overlay-grid", children: HERO_OVERLAY_VARIANTS.map((variant) => /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          title: HERO_OVERLAY_LABELS[variant],
          className: "m2z-hero-overlay-swatch",
          "data-active": overlayVariant === variant,
          onClick: () => onOverlayVariantChange?.(variant),
          children: [
            /* @__PURE__ */ jsx(
              "span",
              {
                className: "m2z-hero-overlay-swatch__preview",
                "data-variant": variant,
                style: variant === "none" ? void 0 : buildHeroOverlayStyle(
                  variant,
                  overlayColor,
                  overlayColor2,
                  0.85,
                  overlayColorsInverted
                )
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "m2z-hero-overlay-swatch__label", children: HERO_OVERLAY_LABELS[variant] })
          ]
        },
        variant
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "m2z-hero-overlay-colors", children: [
        /* @__PURE__ */ jsx(ColorPickerField, { label: "Cor 1", value: overlayColor, onChange: (v) => onOverlayColorChange?.(v) }),
        showSecondColor ? /* @__PURE__ */ jsx(ColorPickerField, { label: "Cor 2", value: overlayColor2, onChange: (v) => onOverlayColor2Change?.(v) }) : null,
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "m2z-hero-overlay-invert m2z-col-span-2",
            "data-active": overlayColorsInverted,
            onClick: () => onOverlayColorsInvertedChange?.(!overlayColorsInverted),
            children: "Inverter cores"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("label", { className: "m2z-hero-overlay-opacity", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "Opacidade ",
          Math.round(overlayOpacity * 100),
          "%"
        ] }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "range",
            min: 0,
            max: 1,
            step: 0.05,
            value: overlayOpacity,
            onChange: (e) => onOverlayOpacityChange?.(Number(e.target.value))
          }
        )
      ] }),
      onContentAlignChange ? /* @__PURE__ */ jsxs("div", { className: "m2z-hero-content-align", children: [
        /* @__PURE__ */ jsx("span", { className: "m2z-hero-content-align__label", children: "Conte\xFAdo" }),
        /* @__PURE__ */ jsx("div", { className: "m2z-hero-content-align__buttons", children: ["left", "center", "right"].map((align) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "m2z-hero-content-align__btn",
            "data-active": contentAlign === align,
            onClick: () => onContentAlignChange(align),
            children: HERO_CONTENT_ALIGN_LABELS[align]
          },
          align
        )) })
      ] }) : null,
      onRepositionBackgroundChange ? /* @__PURE__ */ jsxs("label", { className: "m2z-hero-overlay-reposition", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "checkbox",
            checked: repositionBackground,
            onChange: (e) => onRepositionBackgroundChange(e.target.checked)
          }
        ),
        /* @__PURE__ */ jsx("span", { children: "Reposicionar imagem de fundo (arrastar)" })
      ] }) : null
    ] })
  ] });
}
var CONTENT_ALIGN_CLASS = {
  left: "m2z-items-stretch m2z-text-left",
  center: "m2z-items-stretch m2z-text-center",
  right: "m2z-items-stretch m2z-text-right"
};
var CONTENT_VERTICAL_ALIGN_CLASS = {
  start: "m2z-justify-start",
  center: "m2z-justify-center",
  end: "m2z-justify-end"
};
function EditableHeroBanner({
  children,
  backgroundImage,
  overlayVariant = "gradient-bottom",
  overlayColor = "#1d1d1f",
  overlayColor2 = "#000000",
  overlayOpacity = 0.55,
  overlayColorsInverted = false,
  backgroundPositionX = 50,
  backgroundPositionY = 50,
  backgroundScale = 1,
  contentAlign = "center",
  contentVerticalAlign = "end",
  contentMaxWidthCh = 0,
  contentClassName,
  mode = "view",
  className,
  minHeight = "28rem",
  onBackgroundChange,
  onOverlayVariantChange,
  onOverlayColorChange,
  onOverlayColor2Change,
  onOverlayOpacityChange,
  onOverlayColorsInvertedChange,
  onBackgroundPositionXChange,
  onBackgroundPositionChange,
  onBackgroundScaleChange,
  onContentAlignChange,
  onContentMaxWidthChChange
}) {
  const isEdit = mode === "edit";
  const sectionRef = useRef(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [repositionBackground, setRepositionBackground] = useState(false);
  const [panelMounted, setPanelMounted] = useState(false);
  const [imageChromeHost, setImageChromeHost] = useState(null);
  const overlayStyle = buildHeroOverlayStyle(
    overlayVariant,
    overlayColor,
    overlayColor2,
    overlayOpacity,
    overlayColorsInverted
  );
  useEffect(() => setPanelMounted(true), []);
  useEffect(() => {
    if (!settingsOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") setSettingsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [settingsOpen]);
  useEffect(() => {
    if (!isEdit) {
      setSettingsOpen(false);
      setRepositionBackground(false);
    }
  }, [isEdit]);
  const useChWidth = contentMaxWidthCh > 0;
  const contentBody = useChWidth && isEdit && onContentMaxWidthChChange ? /* @__PURE__ */ jsx(
    ResizableTextBlock,
    {
      mode,
      maxWidthCh: contentMaxWidthCh,
      onMaxWidthChChange: onContentMaxWidthChChange,
      maxCh: 120,
      className: cn(
        "m2z-w-full",
        contentClassName,
        contentAlign === "center" && "m2z-mx-auto",
        contentAlign === "right" && "m2z-ml-auto"
      ),
      children
    }
  ) : /* @__PURE__ */ jsx(
    "div",
    {
      className: cn(
        "m2z-w-full",
        contentClassName,
        useChWidth && cn(
          contentAlign === "center" && "m2z-mx-auto",
          contentAlign === "right" && "m2z-ml-auto"
        )
      ),
      style: useChWidth ? {
        maxWidth: `min(100%, ${contentMaxWidthCh}ch)`,
        width: `min(100%, ${contentMaxWidthCh}ch)`
      } : void 0,
      children
    }
  );
  return /* @__PURE__ */ jsxs(
    "section",
    {
      ref: sectionRef,
      className: cn(
        "m2z-relative m2z-grid m2z-isolate m2z-overflow-hidden m2z-font-display",
        isEdit && "m2z-ring-1 m2z-ring-m2z-gray-200/90",
        className
      ),
      style: { minHeight },
      "data-m2z-overlay": overlayVariant,
      "data-m2z-content-align": contentAlign,
      children: [
        backgroundImage && /* @__PURE__ */ jsx(
          EditableImage,
          {
            src: backgroundImage,
            alt: "",
            mode,
            allowReposition: repositionBackground,
            objectPositionX: backgroundPositionX,
            objectPositionY: backgroundPositionY,
            objectScale: backgroundScale,
            onPositionXChange: onBackgroundPositionXChange,
            onPositionChange: onBackgroundPositionChange,
            onScaleChange: onBackgroundScaleChange,
            editChromeHost: isEdit ? imageChromeHost : null,
            extraEditChrome: isEdit ? /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "m2z-hero-settings-btn",
                onClick: () => setSettingsOpen((open) => !open),
                title: "Configurar overlay e layout",
                "aria-label": "Configurar overlay e layout",
                "aria-expanded": settingsOpen,
                children: "\u2699 Overlay"
              }
            ) : null,
            onUpload: onBackgroundChange ? async (file) => {
              onBackgroundChange(URL.createObjectURL(file));
            } : void 0,
            containerClassName: cn(
              "m2z-col-start-1 m2z-row-start-1 m2z-min-h-[inherit] m2z-h-full m2z-w-full",
              M2Z_HERO_LAYER_CLASS.background
            )
          }
        ),
        overlayVariant !== "none" && /* @__PURE__ */ jsx(
          "div",
          {
            className: cn(
              "m2z-pointer-events-none m2z-col-start-1 m2z-row-start-1 m2z-min-h-[inherit] m2z-h-full m2z-w-full",
              M2Z_HERO_LAYER_CLASS.overlay
            ),
            style: overlayStyle,
            "aria-hidden": true
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: cn(
              "m2z-col-start-1 m2z-row-start-1 m2z-relative m2z-flex m2z-min-h-[inherit] m2z-w-full m2z-flex-col m2z-p-6 md:m2z-p-10",
              CONTENT_VERTICAL_ALIGN_CLASS[contentVerticalAlign],
              CONTENT_ALIGN_CLASS[contentAlign],
              M2Z_HERO_LAYER_CLASS.content,
              isEdit && "m2z-pointer-events-none [&_a]:m2z-pointer-events-auto [&_.m2z-editor-root]:m2z-pointer-events-auto [&_.ProseMirror]:m2z-pointer-events-auto [&_.m2z-resizable-text]:m2z-pointer-events-auto [&_.m2z-resizable-text__handle]:m2z-pointer-events-auto [&_button]:m2z-pointer-events-auto"
            ),
            children: contentBody
          }
        ),
        isEdit ? /* @__PURE__ */ jsx(
          "div",
          {
            ref: setImageChromeHost,
            className: cn(
              "m2z-col-start-1 m2z-row-start-1 m2z-relative m2z-min-h-[inherit] m2z-h-full m2z-w-full m2z-pointer-events-none m2z-image-chrome-host",
              M2Z_HERO_LAYER_CLASS.imageChrome,
              "[&_.m2z-image-zoom]:m2z-pointer-events-auto [&_.m2z-image-upload]:m2z-pointer-events-auto [&_.m2z-hero-settings-btn]:m2z-pointer-events-auto"
            ),
            "aria-hidden": true
          }
        ) : null,
        isEdit && settingsOpen && panelMounted ? createPortal(
          /* @__PURE__ */ jsx(
            "div",
            {
              className: cn("m2z-hero-overlay-panel m2z-hero-overlay-panel--portal", M2Z_Z_CLASS.panel),
              role: "dialog",
              "aria-label": "Configurar banner",
              onMouseDown: (e) => e.stopPropagation(),
              children: /* @__PURE__ */ jsx(
                HeroOverlaySettingsPanel,
                {
                  overlayVariant,
                  overlayColor,
                  overlayColor2,
                  overlayOpacity,
                  overlayColorsInverted,
                  contentAlign,
                  repositionBackground,
                  onOverlayVariantChange,
                  onOverlayColorChange,
                  onOverlayColor2Change,
                  onOverlayOpacityChange,
                  onOverlayColorsInvertedChange,
                  onContentAlignChange,
                  onRepositionBackgroundChange: setRepositionBackground,
                  onClose: () => setSettingsOpen(false)
                }
              )
            }
          ),
          document.body
        ) : null,
        isEdit && onBackgroundChange && !backgroundImage && /* @__PURE__ */ jsxs(
          "label",
          {
            className: cn(
              "m2z-pointer-events-auto m2z-absolute m2z-right-4 m2z-top-4 m2z-cursor-pointer m2z-ctrl-btn-utility m2z-bg-m2z-canvas/95",
              M2Z_Z_CLASS.control
            ),
            children: [
              "Alterar fundo",
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "file",
                  accept: "image/*",
                  className: "m2z-sr-only",
                  onChange: (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    onBackgroundChange(URL.createObjectURL(file));
                  }
                }
              )
            ]
          }
        )
      ]
    }
  );
}

// src/lib/phone-br.ts
function stripPhoneDigits(value) {
  return (value ?? "").replace(/\D/g, "");
}
function formatPhoneBrNationalDisplay(value) {
  let clean = stripPhoneDigits(value);
  if (clean.startsWith("55") && clean.length >= 12) {
    clean = clean.slice(2);
  }
  if (!clean) return "";
  if (clean.length > 11) {
    clean = clean.slice(0, 11);
  }
  clean = clean.replace(/^(\d{2})(\d)/, "($1) $2");
  clean = clean.replace(/^(\(\d{2}\) \d)(\d{4})/, "$1 $2");
  clean = clean.replace(/(\d{4})(\d)/, "$1-$2");
  return clean;
}
function isValidBrazilPhone(value) {
  const digits = stripPhoneDigits(value);
  const national = digits.startsWith("55") && digits.length >= 12 ? digits.slice(2) : digits;
  return national.length >= 10;
}
function ConfigSection({
  title,
  open,
  onToggle,
  children
}) {
  return /* @__PURE__ */ jsxs("div", { className: "m2z-editable-form-config-panel__section", children: [
    /* @__PURE__ */ jsxs("button", { type: "button", className: "m2z-editable-form-config-panel__section-toggle", onClick: onToggle, children: [
      /* @__PURE__ */ jsx("span", { children: title }),
      /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: open ? "\u25BE" : "\u25B8" })
    ] }),
    open ? /* @__PURE__ */ jsx("div", { className: "m2z-editable-form-config-panel__section-body", children }) : null
  ] });
}
function buildWhatsAppTemplate(fields) {
  const lines = fields.filter((field) => field.type !== "media" && field.type !== "boolean").map((field) => `${field.label}: {${field.id}}`);
  return lines.length ? `Ol\xE1!

${lines.join("\n")}` : "Ol\xE1! Acabei de preencher o formul\xE1rio.";
}
function EditableFormConfigPanel({
  open,
  config,
  fields = [],
  anchorEl,
  onClose,
  onPatch
}) {
  const panelRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [openSection, setOpenSection] = useState("gtm");
  useEffect(() => setMounted(true), []);
  useLayoutEffect(() => {
    if (!open || !anchorEl || !panelRef.current) return;
    const update = () => {
      const rect = anchorEl.getBoundingClientRect();
      const panel = panelRef.current;
      const panelW = panel.offsetWidth;
      const panelH = panel.offsetHeight;
      const pad = 10;
      let left = rect.right - panelW;
      left = Math.max(pad, Math.min(left, window.innerWidth - panelW - pad));
      const below = rect.bottom + 8;
      const above = rect.top - panelH - 8;
      const top = rect.bottom + panelH + 20 > window.innerHeight && rect.top > panelH + 20 ? above : below;
      setPosition({
        top: Math.max(pad, Math.min(top, window.innerHeight - panelH - pad)),
        left
      });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, anchorEl]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open || !mounted) return null;
  const wppEnabled = config.whatsappRedirect?.enabled ?? false;
  const wppPhone = config.whatsappRedirect?.phone ? formatPhoneBrNationalDisplay(config.whatsappRedirect.phone) : "";
  const wppMessage = config.whatsappRedirect?.message ?? "";
  const patchWhatsApp = (patch) => {
    onPatch({
      whatsappRedirect: {
        ...config.whatsappRedirect,
        ...patch
      }
    });
  };
  return createPortal(
    /* @__PURE__ */ jsxs(
      "div",
      {
        ref: panelRef,
        className: cn("m2z-editable-form-config-panel", M2Z_Z_CLASS.panel),
        style: { top: position.top, left: position.left },
        role: "dialog",
        "aria-label": "Configurar formul\xE1rio",
        onMouseDown: (event) => event.stopPropagation(),
        onPointerDown: (event) => event.stopPropagation(),
        children: [
          /* @__PURE__ */ jsxs("div", { className: "m2z-editable-form-config-panel__header", children: [
            /* @__PURE__ */ jsx("span", { className: "m2z-editable-form-config-panel__title", children: "Formul\xE1rio" }),
            /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-editable-form-config-panel__close", onClick: onClose, children: "\xD7" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "m2z-editable-form-config-panel__body", children: [
            /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__label", children: [
              "Nome do formul\xE1rio",
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  className: "m2z-editable-form-config-panel__input",
                  value: config.form_name ?? "",
                  onChange: (event) => onPatch({ form_name: event.target.value }),
                  placeholder: "Ex: Formul\xE1rio de contato"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__label", children: [
              "ID interno",
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  className: "m2z-editable-form-config-panel__input",
                  value: config.formId ?? "",
                  onChange: (event) => onPatch({ formId: event.target.value }),
                  placeholder: "contact"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__label", children: [
              "Tipo",
              /* @__PURE__ */ jsxs(
                "select",
                {
                  className: "m2z-editable-form-config-panel__select",
                  value: config.formType ?? "lead",
                  onChange: (event) => onPatch({ formType: event.target.value }),
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "lead", children: "Lead / proposta" }),
                    /* @__PURE__ */ jsx("option", { value: "contato", children: "Contato" }),
                    /* @__PURE__ */ jsx("option", { value: "trabalhe_conosco", children: "Trabalhe conosco" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxs(
              ConfigSection,
              {
                title: "Google GTM",
                open: openSection === "gtm",
                onToggle: () => setOpenSection((prev) => prev === "gtm" ? null : "gtm"),
                children: [
                  /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__label", children: [
                    "Nome do evento",
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "text",
                        className: "m2z-editable-form-config-panel__input",
                        value: config.gtmEventName ?? "",
                        onChange: (event) => onPatch({ gtmEventName: event.target.value }),
                        placeholder: "envio_formulario"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "m2z-editable-form-config-panel__hint", children: "Disparado no submit bem-sucedido (dataLayer)." })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              ConfigSection,
              {
                title: "RD Station",
                open: openSection === "rd",
                onToggle: () => setOpenSection((prev) => prev === "rd" ? null : "rd"),
                children: [
                  /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__label", children: [
                    "Identificador de convers\xE3o",
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "text",
                        className: "m2z-editable-form-config-panel__input",
                        value: config.rdStationConversionIdentifier ?? "",
                        onChange: (event) => onPatch({ rdStationConversionIdentifier: event.target.value }),
                        placeholder: "M2Z Control - Contato"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "m2z-editable-form-config-panel__hint", children: "Sobrescreve o identificador padr\xE3o da convers\xE3o RD Station." })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              ConfigSection,
              {
                title: "E-mail",
                open: openSection === "email",
                onToggle: () => setOpenSection((prev) => prev === "email" ? null : "email"),
                children: [
                  /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__check", children: [
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: Boolean(config.sendEmailTo),
                        onChange: (event) => onPatch({ sendEmailTo: event.target.checked })
                      }
                    ),
                    "Enviar c\xF3pia por e-mail"
                  ] }),
                  config.sendEmailTo ? /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__label", children: [
                    "Destinat\xE1rio",
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "email",
                        className: "m2z-editable-form-config-panel__input",
                        value: config.sendEmail ?? "",
                        onChange: (event) => onPatch({ sendEmail: event.target.value }),
                        placeholder: "comercial@empresa.com"
                      }
                    )
                  ] }) : null
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              ConfigSection,
              {
                title: "Webhook",
                open: openSection === "webhook",
                onToggle: () => setOpenSection((prev) => prev === "webhook" ? null : "webhook"),
                children: [
                  /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__label", children: [
                    "URL",
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "url",
                        className: "m2z-editable-form-config-panel__input",
                        value: config.webhookUrl ?? "",
                        onChange: (event) => onPatch({ webhookUrl: event.target.value }),
                        placeholder: "https://..."
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__label", children: [
                    "M\xE9todo HTTP",
                    /* @__PURE__ */ jsxs(
                      "select",
                      {
                        className: "m2z-editable-form-config-panel__select",
                        value: config.method ?? "POST",
                        onChange: (event) => onPatch({ method: event.target.value }),
                        children: [
                          /* @__PURE__ */ jsx("option", { value: "POST", children: "POST" }),
                          /* @__PURE__ */ jsx("option", { value: "PUT", children: "PUT" }),
                          /* @__PURE__ */ jsx("option", { value: "GET", children: "GET" })
                        ]
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              ConfigSection,
              {
                title: "WhatsApp ap\xF3s envio",
                open: openSection === "wpp",
                onToggle: () => setOpenSection((prev) => prev === "wpp" ? null : "wpp"),
                children: [
                  /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__check", children: [
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: wppEnabled,
                        onChange: (event) => patchWhatsApp({ enabled: event.target.checked })
                      }
                    ),
                    "Redirecionar para WhatsApp"
                  ] }),
                  wppEnabled ? /* @__PURE__ */ jsxs(Fragment, { children: [
                    /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-config-panel__label", children: [
                      "N\xFAmero (DDD + n\xFAmero)",
                      /* @__PURE__ */ jsx(
                        "input",
                        {
                          type: "tel",
                          className: "m2z-editable-form-config-panel__input",
                          value: wppPhone,
                          onChange: (event) => patchWhatsApp({ phone: formatPhoneBrNationalDisplay(event.target.value) }),
                          placeholder: "(11) 99999-9999"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "m2z-flex m2z-items-center m2z-justify-between m2z-gap-2", children: [
                      /* @__PURE__ */ jsx("span", { className: "m2z-text-xs m2z-font-medium m2z-text-m2z-gray-900", children: "Mensagem inicial" }),
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          type: "button",
                          className: "m2z-text-[10px] m2z-font-semibold m2z-text-m2z-gray-700 hover:m2z-underline",
                          onClick: () => patchWhatsApp({ message: buildWhatsAppTemplate(fields) }),
                          children: "Gerar com campos"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsx(
                      "textarea",
                      {
                        className: "m2z-editable-form-config-panel__input m2z-min-h-[88px] m2z-resize-y",
                        value: wppMessage,
                        onChange: (event) => patchWhatsApp({ message: event.target.value }),
                        placeholder: "Ol\xE1! Meu nome \xE9 {nome}\u2026"
                      }
                    ),
                    /* @__PURE__ */ jsxs("p", { className: "m2z-editable-form-config-panel__hint", children: [
                      "Use vari\xE1veis entre chaves com o ID do campo, ex: ",
                      "{email}",
                      "."
                    ] })
                  ] }) : null
                ]
              }
            )
          ] })
        ]
      }
    ),
    document.body
  );
}

// src/components/EditableForm/form-types.ts
var FORM_FIELD_TYPE_LABELS = {
  text: "Texto",
  email: "E-mail",
  tel: "Telefone",
  textarea: "Texto longo",
  select: "Sele\xE7\xE3o",
  media: "Arquivo",
  date: "Data",
  boolean: "Sim/N\xE3o"
};
var FORM_COL_SPAN_OPTIONS = [12, 6, 4, 8];

// src/components/EditableForm/form-utils.ts
function slugifyFieldId(text) {
  return text.toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "") || "campo";
}
var PROTECTED_FIELD_IDS = /* @__PURE__ */ new Set([
  "nome",
  "name",
  "email",
  "tel",
  "telefone",
  "phone",
  "empresa",
  "company",
  "curriculo"
]);
function isProtectedFormField(field) {
  const id = field.id.toLowerCase();
  if (PROTECTED_FIELD_IDS.has(id)) return true;
  const slug = slugifyFieldId(field.label);
  return slug.includes("email") || slug === "nome" || slug.includes("telefone") || slug.includes("whatsapp") || slug.includes("curriculo");
}
function isEmailLikeField(field) {
  const slug = slugifyFieldId(field.label);
  return field.id === "email" || field.type === "email" || slug.includes("email");
}
function isPhoneLikeField(field) {
  const slug = slugifyFieldId(field.label);
  return field.id === "tel" || field.id === "telefone" || field.id === "phone" || field.type === "tel" || slug.includes("telefone") || slug.includes("whatsapp");
}
function slugifyOptionValue(label, fallback) {
  const slug = label.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return slug || fallback;
}
function colSpanClass(colSpan) {
  switch (colSpan) {
    case 4:
      return "md:m2z-col-span-4";
    case 6:
      return "md:m2z-col-span-6";
    case 8:
      return "md:m2z-col-span-8";
    default:
      return "md:m2z-col-span-12";
  }
}
function normalizeFieldValue(field, value) {
  if (value instanceof File) return value.name;
  if (typeof value === "boolean") return value ? "Sim" : "N\xE3o";
  if (typeof value === "string" && field.type === "tel") {
    return stripPhoneDigits(value);
  }
  return typeof value === "string" ? value.trim() : "";
}
function buildFormSubmission(fields, values) {
  return fields.map((field) => ({
    fieldId: field.id,
    label: field.label,
    type: field.type,
    value: normalizeFieldValue(field, values[field.id])
  }));
}
function validateFormValues(fields, values) {
  const hasEmailField = fields.some(isEmailLikeField);
  const hasPhoneField = fields.some(isPhoneLikeField);
  let emailValue = "";
  let phoneValue = "";
  for (const field of fields) {
    const raw = values[field.id];
    const value = normalizeFieldValue(field, raw);
    if (field.required) {
      if (field.type === "media") {
        if (!(raw instanceof File)) return `O campo "${field.label}" \xE9 obrigat\xF3rio.`;
        if (field.maxSize && raw.size > field.maxSize) {
          const mb = Math.round(field.maxSize / 1024 / 1024);
          return `O arquivo "${field.label}" deve ter no m\xE1ximo ${mb} MB.`;
        }
      } else if (field.type === "boolean") {
        if (typeof raw !== "boolean") return `O campo "${field.label}" \xE9 obrigat\xF3rio.`;
      } else if (!value) {
        return `O campo "${field.label}" \xE9 obrigat\xF3rio.`;
      }
    }
    if (field.type === "email" || isEmailLikeField(field)) {
      emailValue = value;
      if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return "Informe um e-mail v\xE1lido.";
      }
    }
    if (field.type === "tel" || isPhoneLikeField(field)) {
      phoneValue = value;
      if (value && !isValidBrazilPhone(value)) {
        return "Informe um telefone v\xE1lido com DDD.";
      }
    }
  }
  if (hasEmailField && hasPhoneField && !emailValue && !phoneValue) {
    return "Informe e-mail ou telefone para contato.";
  }
  return null;
}
function applyPhoneMaskInput(value) {
  return formatPhoneBrNationalDisplay(value);
}
var DEFAULT_MEDIA_MAX_SIZE_MB = 5;
function EditableFormFieldConfigPanel({
  open,
  field,
  anchorEl,
  onClose,
  onPatch
}) {
  const panelRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  useEffect(() => setMounted(true), []);
  useLayoutEffect(() => {
    if (!open || !anchorEl || !panelRef.current) return;
    const update = () => {
      const rect = anchorEl.getBoundingClientRect();
      const panel = panelRef.current;
      const panelW = panel.offsetWidth;
      const panelH = panel.offsetHeight;
      const pad = 10;
      let left = rect.left;
      left = Math.max(pad, Math.min(left, window.innerWidth - panelW - pad));
      const below = rect.bottom + 8;
      const above = rect.top - panelH - 8;
      const top = rect.bottom + panelH + 20 > window.innerHeight && rect.top > panelH + 20 ? above : below;
      setPosition({
        top: Math.max(pad, Math.min(top, window.innerHeight - panelH - pad)),
        left
      });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, anchorEl]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    const onPointer = (event) => {
      const target = event.target;
      if (anchorEl?.contains(target) || panelRef.current?.contains(target)) return;
      onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, anchorEl, onClose]);
  if (!open || !mounted) return null;
  const protectedField = isProtectedFormField(field);
  const mediaMaxSizeMb = field.type === "media" ? Math.round((field.maxSize ?? DEFAULT_MEDIA_MAX_SIZE_MB * 1024 * 1024) / 1024 / 1024) : DEFAULT_MEDIA_MAX_SIZE_MB;
  return createPortal(
    /* @__PURE__ */ jsxs(
      "div",
      {
        ref: panelRef,
        className: cn("m2z-editable-form-field-panel", M2Z_Z_CLASS.panel),
        style: { top: position.top, left: position.left },
        role: "dialog",
        "aria-label": "Configurar campo",
        onMouseDown: (event) => event.stopPropagation(),
        onPointerDown: (event) => event.stopPropagation(),
        children: [
          /* @__PURE__ */ jsxs("div", { className: "m2z-editable-form-field-panel__header", children: [
            /* @__PURE__ */ jsx("span", { className: "m2z-editable-form-field-panel__title", children: "Campo" }),
            /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-editable-form-field-panel__close", onClick: onClose, children: "\xD7" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "m2z-editable-form-field-panel__body", children: [
            /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__label", children: [
              "R\xF3tulo",
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  className: "m2z-editable-form-field-panel__input",
                  value: field.label,
                  onChange: (event) => {
                    const label = event.target.value;
                    onPatch({
                      label,
                      id: protectedField ? field.id : slugifyFieldId(label)
                    });
                  }
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__label", children: [
              "ID interno",
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  className: "m2z-editable-form-field-panel__input",
                  value: field.id,
                  disabled: protectedField,
                  onChange: (event) => onPatch({ id: slugifyFieldId(event.target.value) })
                }
              ),
              protectedField ? /* @__PURE__ */ jsx("span", { className: "m2z-editable-form-config-panel__hint", children: "Campo protegido \u2014 o ID n\xE3o pode ser alterado." }) : null
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__label", children: [
              "Tipo",
              /* @__PURE__ */ jsx(
                "select",
                {
                  className: "m2z-editable-form-field-panel__select",
                  value: field.type,
                  onChange: (event) => {
                    const type = event.target.value;
                    if (type === "select") {
                      onPatch({
                        type,
                        options: [
                          { label: "Op\xE7\xE3o A", value: "a" },
                          { label: "Op\xE7\xE3o B", value: "b" }
                        ]
                      });
                      return;
                    }
                    if (type === "media") {
                      onPatch({
                        type,
                        accept: ".pdf,.doc,.docx,application/pdf",
                        maxFiles: 1,
                        maxSize: DEFAULT_MEDIA_MAX_SIZE_MB * 1024 * 1024
                      });
                      return;
                    }
                    onPatch({ type });
                  },
                  children: Object.keys(FORM_FIELD_TYPE_LABELS).map((type) => /* @__PURE__ */ jsx("option", { value: type, children: FORM_FIELD_TYPE_LABELS[type] }, type))
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__label", children: [
              "Largura",
              /* @__PURE__ */ jsx(
                "select",
                {
                  className: "m2z-editable-form-field-panel__select",
                  value: field.colSpan ?? 12,
                  onChange: (event) => onPatch({
                    colSpan: Number(event.target.value)
                  }),
                  children: FORM_COL_SPAN_OPTIONS.map((span) => /* @__PURE__ */ jsx("option", { value: span, children: span === 12 ? "Largura total" : span === 6 ? "Metade" : span === 4 ? "Um ter\xE7o" : "Dois ter\xE7os" }, span))
                }
              )
            ] }),
            "placeholder" in field || field.type !== "boolean" ? /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__label", children: [
              "Placeholder",
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  className: "m2z-editable-form-field-panel__input",
                  value: "placeholder" in field ? field.placeholder ?? "" : "",
                  disabled: field.type === "boolean" || field.type === "media",
                  onChange: (event) => onPatch({ placeholder: event.target.value })
                }
              )
            ] }) : null,
            field.type === "media" ? /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__label", children: [
                "Tipos aceitos",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "text",
                    className: "m2z-editable-form-field-panel__input",
                    value: field.accept ?? "",
                    onChange: (event) => onPatch({ accept: event.target.value })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__label", children: [
                "M\xE1ximo de arquivos",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "number",
                    min: 1,
                    className: "m2z-editable-form-field-panel__input",
                    value: field.maxFiles ?? 1,
                    onChange: (event) => onPatch({ maxFiles: Math.max(1, Number(event.target.value) || 1) })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__label", children: [
                "Tamanho m\xE1ximo (MB)",
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "number",
                    min: 1,
                    className: "m2z-editable-form-field-panel__input",
                    value: mediaMaxSizeMb,
                    onChange: (event) => onPatch({
                      maxSize: Math.max(1, Number(event.target.value) || 1) * 1024 * 1024
                    })
                  }
                )
              ] })
            ] }) : null,
            /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__label", children: [
              "Identificador RD Station",
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  className: "m2z-editable-form-field-panel__input",
                  value: field.rdStationIdentifier ?? "",
                  onChange: (event) => onPatch({ rdStationIdentifier: event.target.value || void 0 }),
                  placeholder: "Ex: email"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "m2z-editable-form-field-panel__check", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "checkbox",
                  checked: Boolean(field.required),
                  onChange: (event) => onPatch({ required: event.target.checked })
                }
              ),
              "Obrigat\xF3rio"
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function SelectOptionsEditor({
  options,
  onChange
}) {
  const updateOption = (index, patch) => {
    onChange(options.map((opt, i) => i === index ? { ...opt, ...patch } : opt));
  };
  const addOption = () => {
    const n = options.length + 1;
    onChange([...options, { label: `Op\xE7\xE3o ${n}`, value: `opcao-${n}` }]);
  };
  const removeOption = (index) => {
    if (options.length <= 1) return;
    onChange(options.filter((_, i) => i !== index));
  };
  return /* @__PURE__ */ jsxs("div", { className: "m2z-form-field__options", children: [
    options.map((opt, index) => /* @__PURE__ */ jsxs("div", { className: "m2z-form-field__option-row", children: [
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "text",
          value: opt.label,
          onChange: (e) => {
            const label = e.target.value;
            const autoValue = slugifyOptionValue(label, opt.value);
            updateOption(index, {
              label,
              value: opt.value === slugifyOptionValue(opt.label, opt.value) ? autoValue : opt.value
            });
          },
          placeholder: "Texto exibido",
          className: "m2z-ctrl-input",
          "aria-label": `Op\xE7\xE3o ${index + 1} \u2014 r\xF3tulo`
        }
      ),
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "text",
          value: opt.value,
          onChange: (e) => updateOption(index, { value: e.target.value }),
          placeholder: "valor-interno",
          className: "m2z-ctrl-input",
          "aria-label": `Op\xE7\xE3o ${index + 1} \u2014 valor`
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "m2z-form-field__option-remove",
          onClick: () => removeOption(index),
          disabled: options.length <= 1,
          "aria-label": "Remover op\xE7\xE3o",
          children: "\u2715"
        }
      )
    ] }, `${index}-${opt.value}`)),
    /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-form-field__option-add", onClick: addOption, children: "+ Adicionar op\xE7\xE3o" })
  ] });
}
function FormFieldRow({
  field,
  isEdit,
  value,
  onValueChange,
  onFieldChange,
  onRemove,
  inputClassName,
  labelClassName,
  fieldClassName,
  hideFieldLabels
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: field.id, disabled: !isEdit });
  const triggerRef = useRef(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  };
  const inputId = `m2z-field-${field.id}`;
  const inputClass = cn("m2z-ctrl-input", inputClassName);
  const showPublicLabel = !hideFieldLabels || isEdit;
  const protectedField = isProtectedFormField(field);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: setNodeRef,
      style,
      className: cn(
        "m2z-form-field",
        colSpanClass(field.colSpan),
        isEdit && "m2z-form-field--edit",
        isDragging && "m2z-opacity-80",
        fieldClassName
      ),
      children: [
        isEdit && onFieldChange ? /* @__PURE__ */ jsxs("div", { className: "m2z-form-field__actions", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-form-field__config",
              title: "Configurar campo",
              "aria-label": "Configurar campo",
              onClick: (event) => {
                event.stopPropagation();
                setPanelOpen((open) => !open);
              },
              children: "\u2699"
            }
          ),
          onRemove && !protectedField ? /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: onRemove,
              className: "m2z-form-field__remove",
              "aria-label": "Remover campo",
              title: "Remover campo",
              children: "\u2715"
            }
          ) : null
        ] }) : null,
        /* @__PURE__ */ jsxs("div", { ref: triggerRef, className: "m2z-form-field__head", children: [
          isEdit && /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-form-field__drag",
              "aria-label": "Arrastar campo",
              ...attributes,
              ...listeners,
              children: "\u283F"
            }
          ),
          showPublicLabel ? isEdit && onFieldChange ? /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              value: field.label,
              onChange: (e) => onFieldChange({ ...field, label: e.target.value }),
              className: "m2z-form-field__label-input",
              "aria-label": "R\xF3tulo do campo"
            }
          ) : /* @__PURE__ */ jsxs("label", { htmlFor: inputId, className: cn("m2z-form-field__label", labelClassName), children: [
            field.label,
            field.required && /* @__PURE__ */ jsx("span", { className: "m2z-form-field__req", children: " *" })
          ] }) : /* @__PURE__ */ jsx("span", { className: "m2z-sr-only", children: field.label })
        ] }),
        field.type === "text" || field.type === "email" || field.type === "date" ? /* @__PURE__ */ jsx(
          "input",
          {
            id: inputId,
            name: field.id,
            type: field.type === "text" ? "text" : field.type,
            disabled: isEdit,
            required: field.required,
            placeholder: field.placeholder,
            value: typeof value === "string" ? value : "",
            onChange: (e) => onValueChange(e.target.value),
            className: inputClass
          }
        ) : null,
        field.type === "tel" ? /* @__PURE__ */ jsx(
          "input",
          {
            id: inputId,
            name: field.id,
            type: "tel",
            disabled: isEdit,
            required: field.required,
            placeholder: field.placeholder ?? "(00) 0 0000-0000",
            value: typeof value === "string" ? value : "",
            maxLength: 16,
            onChange: (e) => onValueChange(applyPhoneMaskInput(e.target.value)),
            className: inputClass
          }
        ) : null,
        field.type === "textarea" ? /* @__PURE__ */ jsx(
          "textarea",
          {
            id: inputId,
            name: field.id,
            disabled: isEdit,
            required: field.required,
            placeholder: field.placeholder,
            rows: 3,
            value: typeof value === "string" ? value : "",
            onChange: (e) => onValueChange(e.target.value),
            className: cn(inputClass, "m2z-resize-none")
          }
        ) : null,
        field.type === "select" ? /* @__PURE__ */ jsxs(
          "select",
          {
            id: inputId,
            name: field.id,
            disabled: isEdit,
            required: field.required,
            value: typeof value === "string" ? value : "",
            onChange: (e) => onValueChange(e.target.value),
            className: inputClass,
            children: [
              /* @__PURE__ */ jsx("option", { value: "", children: field.placeholder ?? "Selecione\u2026" }),
              field.options.map((opt) => /* @__PURE__ */ jsx("option", { value: opt.value, children: opt.label }, opt.value))
            ]
          }
        ) : null,
        field.type === "media" ? /* @__PURE__ */ jsxs("div", { className: "m2z-flex m2z-flex-col m2z-gap-2", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              id: inputId,
              name: field.id,
              type: "file",
              accept: field.accept ?? "image/*,video/*,.pdf,.doc,.docx",
              disabled: isEdit,
              required: field.required,
              onChange: (e) => onValueChange(e.target.files?.[0] ?? null),
              className: "m2z-text-sm m2z-text-m2z-muted disabled:m2z-opacity-50"
            }
          ),
          value instanceof File ? /* @__PURE__ */ jsx("p", { className: "m2z-text-xs m2z-text-m2z-muted", children: value.name }) : null
        ] }) : null,
        field.type === "boolean" ? /* @__PURE__ */ jsxs("label", { className: "m2z-flex m2z-items-center m2z-gap-2 m2z-text-sm", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              id: inputId,
              name: field.id,
              type: "checkbox",
              disabled: isEdit,
              checked: value === true,
              onChange: (e) => onValueChange(e.target.checked)
            }
          ),
          /* @__PURE__ */ jsx("span", { children: field.placeholder ?? "Sim" })
        ] }) : null,
        isEdit && onFieldChange && field.type === "select" ? /* @__PURE__ */ jsxs("div", { className: "m2z-form-field__meta", children: [
          /* @__PURE__ */ jsx("span", { className: "m2z-form-field__meta-label", children: "Op\xE7\xF5es do select" }),
          /* @__PURE__ */ jsx(
            SelectOptionsEditor,
            {
              options: field.options,
              onChange: (options) => onFieldChange({ ...field, options })
            }
          )
        ] }) : null,
        isEdit && onFieldChange ? /* @__PURE__ */ jsx(
          EditableFormFieldConfigPanel,
          {
            open: panelOpen,
            field,
            anchorEl: triggerRef.current,
            onClose: () => setPanelOpen(false),
            onPatch: (patch) => onFieldChange({ ...field, ...patch })
          }
        ) : null
      ]
    }
  );
}
function createField(type) {
  const id = `field-${crypto.randomUUID().slice(0, 8)}`;
  switch (type) {
    case "select":
      return {
        id,
        type: "select",
        label: "Nova sele\xE7\xE3o",
        options: [
          { label: "Op\xE7\xE3o A", value: "a" },
          { label: "Op\xE7\xE3o B", value: "b" }
        ]
      };
    case "media":
      return {
        id,
        type: "media",
        label: "Upload de arquivo",
        accept: ".pdf,.doc,.docx,application/pdf"
      };
    case "email":
      return { id, type: "email", label: "E-mail", placeholder: "voce@empresa.com", required: true };
    case "tel":
      return { id, type: "tel", label: "Telefone", placeholder: "(00) 0 0000-0000", required: true };
    case "textarea":
      return { id, type: "textarea", label: "Mensagem", placeholder: "Descreva sua necessidade\u2026" };
    case "date":
      return { id, type: "date", label: "Data" };
    case "boolean":
      return { id, type: "boolean", label: "Aceito os termos", required: true };
    default:
      return { id, type: "text", label: "Novo campo", placeholder: "" };
  }
}
function EditableForm({
  fields: controlledFields,
  mode = "view",
  className,
  onFieldsChange,
  onSubmit,
  formConfig,
  onFormConfigChange,
  renderSubmit,
  inputClassName,
  labelClassName,
  fieldClassName,
  hideFieldLabels = false,
  isSubmitting = false,
  onValidationError
}) {
  const isEdit = mode === "edit";
  const formId = useId();
  const toolbarRef = useRef(null);
  const [configOpen, setConfigOpen] = useState(false);
  const [internalFields, setInternalFields] = useState(controlledFields);
  const [values, setValues] = useState({});
  const [internalConfig, setInternalConfig] = useState(formConfig ?? {});
  const [validationMessage, setValidationMessage] = useState(null);
  const fields = onFieldsChange ? controlledFields : internalFields;
  const config = onFormConfigChange ? formConfig ?? {} : internalConfig;
  const setFields = useCallback(
    (updater) => {
      const next = typeof updater === "function" ? updater(fields) : updater;
      if (onFieldsChange) onFieldsChange(next);
      else setInternalFields(next);
    },
    [fields, onFieldsChange]
  );
  const patchConfig = useCallback(
    (patch) => {
      const next = { ...config, ...patch };
      if (onFormConfigChange) onFormConfigChange(next);
      else setInternalConfig(next);
    },
    [config, onFormConfigChange]
  );
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = fields.findIndex((f) => f.id === active.id);
    const newIndex = fields.findIndex((f) => f.id === over.id);
    setFields(arrayMove(fields, oldIndex, newIndex));
  };
  const setValue = (id, value) => {
    setValidationMessage(null);
    setValues((prev) => ({ ...prev, [id]: value }));
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isEdit) return;
    const validationError = validateFormValues(fields, values);
    if (validationError) {
      onValidationError?.(validationError);
      if (!onValidationError) setValidationMessage(validationError);
      return;
    }
    setValidationMessage(null);
    await onSubmit?.(values);
  };
  const fieldList = /* @__PURE__ */ jsx("div", { className: "m2z-form-fields", children: fields.map((field) => /* @__PURE__ */ jsx(
    FormFieldRow,
    {
      field,
      isEdit,
      value: values[field.id],
      onValueChange: (value) => setValue(field.id, value),
      onFieldChange: isEdit ? (updated) => setFields(fields.map((f) => f.id === field.id ? updated : f)) : void 0,
      onRemove: isEdit ? () => setFields(fields.filter((f) => f.id !== field.id)) : void 0,
      inputClassName,
      labelClassName,
      fieldClassName,
      hideFieldLabels
    },
    field.id
  )) });
  return /* @__PURE__ */ jsxs(
    "form",
    {
      id: formId,
      onSubmit: handleSubmit,
      className: cn("m2z-form", isEdit && "m2z-form--edit", className),
      noValidate: true,
      children: [
        isEdit ? /* @__PURE__ */ jsxs("div", { ref: toolbarRef, className: "m2z-form-toolbar", children: [
          /* @__PURE__ */ jsx("span", { className: "m2z-form-toolbar__label", children: "Campos" }),
          /* @__PURE__ */ jsx("div", { className: "m2z-form-add", children: Object.keys(FORM_FIELD_TYPE_LABELS).map((type) => /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => setFields([...fields, createField(type)]),
              children: [
                "+ ",
                FORM_FIELD_TYPE_LABELS[type]
              ]
            },
            type
          )) }),
          onFormConfigChange || formConfig ? /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-form-toolbar__config",
              onClick: () => setConfigOpen((open) => !open),
              children: "\u2699 Formul\xE1rio"
            }
          ) : null
        ] }) : null,
        isEdit ? /* @__PURE__ */ jsx(DndContext, { sensors, collisionDetection: closestCenter, onDragEnd: handleDragEnd, children: /* @__PURE__ */ jsx(SortableContext, { items: fields.map((f) => f.id), strategy: rectSortingStrategy, children: fieldList }) }) : fieldList,
        !isEdit && (renderSubmit ? /* @__PURE__ */ jsxs(Fragment, { children: [
          validationMessage ? /* @__PURE__ */ jsx("p", { role: "alert", className: "m2z-form-validation-error", children: validationMessage }) : null,
          renderSubmit({ disabled: isSubmitting, formId, isSubmitting })
        ] }) : /* @__PURE__ */ jsx(
          "button",
          {
            type: "submit",
            className: "m2z-ctrl-btn-primary m2z-form-submit",
            disabled: isSubmitting,
            children: "Enviar"
          }
        )),
        isEdit && (onFormConfigChange || formConfig) ? /* @__PURE__ */ jsx(
          EditableFormConfigPanel,
          {
            open: configOpen,
            config,
            fields,
            anchorEl: toolbarRef.current,
            onClose: () => setConfigOpen(false),
            onPatch: patchConfig
          }
        ) : null
      ]
    }
  );
}

// src/lib/session-errors.ts
var SESSION_EXPIRED_MESSAGE = "Sess\xE3o expirada. Fa\xE7a login novamente.";
var SessionExpiredError = class extends Error {
  constructor(message = SESSION_EXPIRED_MESSAGE) {
    super(message);
    this.name = "SessionExpiredError";
  }
};
function isSessionExpiredMessage(message) {
  const m = message.trim().toLowerCase();
  return m.includes("sess\xE3o expirada") || m.includes("sessao expirada") || m.includes("session expired") || m.includes("token expirado") || m.includes("jwt expired") || m === "unauthorized" || m === "401";
}
function isSessionExpiredError(error) {
  if (error instanceof SessionExpiredError) return true;
  if (error instanceof Error) return isSessionExpiredMessage(error.message);
  return isSessionExpiredMessage(String(error));
}

// src/lib/media-url.ts
var UPLOADS_PREFIX = "/uploads/";
function normalizeMediaUrl(value) {
  if (!value) return value;
  const trimmed = value.trim();
  if (!trimmed) return trimmed;
  if (trimmed.includes("cdn.sanity.io")) return trimmed;
  if (trimmed.startsWith(UPLOADS_PREFIX)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    const idx = parsed.pathname.indexOf(UPLOADS_PREFIX);
    if (idx >= 0) return parsed.pathname.slice(idx);
  } catch {
  }
  return trimmed;
}

// src/lib/upload-image.ts
async function uploadOptimizedImage(options) {
  const base = options.apiBaseUrl.replace(/\/$/, "") || "/api";
  const form = new FormData();
  form.append("file", options.file);
  form.append("siteId", options.siteId);
  if (options.tags?.length) form.append("tags", options.tags.join(","));
  const headers = { siteid: options.siteId };
  if (options.token) headers.Authorization = `Bearer ${options.token}`;
  const response = await fetch(`${base}/media/upload`, {
    method: "POST",
    headers,
    body: form
  });
  if (!response.ok) {
    let message = `Upload falhou (${response.status})`;
    try {
      const body = await response.json();
      if (body.message) message = body.message;
    } catch {
    }
    if (response.status === 401) {
      throw new SessionExpiredError(
        message.toLowerCase().includes("sess\xE3o") || message.toLowerCase().includes("sessao") ? message : void 0
      );
    }
    throw new Error(message);
  }
  const data = await response.json();
  return {
    url: normalizeMediaUrl(data.url),
    thumbnail: data.thumbnail ? normalizeMediaUrl(data.thumbnail) : void 0,
    mimetype: data.mimetype,
    size: data.size
  };
}
function createImageUploadHandler(config) {
  return async (file) => {
    const result = await uploadOptimizedImage({
      apiBaseUrl: config.apiBaseUrl,
      siteId: config.siteId,
      file,
      token: config.getToken?.() ?? null
    });
    return result.url;
  };
}
function clampCount(count) {
  return Math.min(120, Math.max(6, count));
}
function IconPatternLayer({
  glyph,
  count,
  color,
  opacity,
  effect,
  className
}) {
  const rootRef = useRef(null);
  const n = clampCount(count);
  const items = useMemo(
    () => Array.from({ length: n }, (_, i) => ({
      id: i,
      left: `${i * 37 % 97 + 1}%`,
      top: `${i * 53 % 93 + 2}%`,
      size: 0.75 + i % 5 * 0.15,
      rotate: i * 29 % 360,
      delay: i % 8 * 0.35
    })),
    [n]
  );
  useEffect(() => {
    if (effect !== "mouse" || !rootRef.current) return;
    const el = rootRef.current;
    function onMove(e) {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 24;
      el.style.setProperty("--m2z-icon-shift-x", `${x}px`);
      el.style.setProperty("--m2z-icon-shift-y", `${y}px`);
    }
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [effect]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: rootRef,
      className: cn(
        "m2z-icon-pattern",
        effect === "scroll" && "m2z-icon-pattern--scroll",
        effect === "mouse" && "m2z-icon-pattern--mouse",
        className
      ),
      "aria-hidden": true,
      style: {
        "--m2z-icon-color": color,
        "--m2z-icon-opacity": opacity
      },
      children: items.map((item) => /* @__PURE__ */ jsx(
        "span",
        {
          className: "m2z-icon-pattern__item",
          style: {
            left: item.left,
            top: item.top,
            fontSize: `${item.size}rem`,
            transform: `rotate(${item.rotate}deg)`,
            animationDelay: `${item.delay}s`
          },
          children: glyph
        },
        item.id
      ))
    }
  );
}

// src/components/EditableSection/section-icon-presets.ts
var SECTION_ICON_PRESETS = [
  { id: "diamond", glyph: "\u25C6", label: "Losango" },
  { id: "diamond-outline", glyph: "\u25C7", label: "Losango vazio" },
  { id: "star", glyph: "\u2726", label: "Estrela" },
  { id: "star-outline", glyph: "\u2727", label: "Estrela vazia" },
  { id: "spark", glyph: "\u2605", label: "Estrela cheia" },
  { id: "spark-outline", glyph: "\u2606", label: "Estrela contorno" },
  { id: "circle", glyph: "\u25CF", label: "C\xEDrculo" },
  { id: "circle-outline", glyph: "\u25CB", label: "C\xEDrculo vazio" },
  { id: "square", glyph: "\u25A0", label: "Quadrado" },
  { id: "triangle", glyph: "\u25B2", label: "Tri\xE2ngulo" },
  { id: "plus", glyph: "+", label: "Cruz" },
  { id: "dot", glyph: "\xB7", label: "Ponto" },
  { id: "ring", glyph: "\u25CE", label: "Alvo" },
  { id: "infinity", glyph: "\u221E", label: "Infinito" },
  { id: "bolt", glyph: "\u26A1", label: "Raio" },
  { id: "flower", glyph: "\u273F", label: "Flor" },
  { id: "snowflake", glyph: "\u274B", label: "Floco" },
  { id: "hash", glyph: "#", label: "Hash" },
  { id: "slash", glyph: "/", label: "Barra" },
  { id: "m2z", glyph: "M", label: "Letra M" }
];
var DEFAULT_SECTION_ICON_ID = "diamond";
function findSectionIconPreset(iconId) {
  return SECTION_ICON_PRESETS.find((p) => p.id === iconId);
}
function resolveSectionIconGlyph(config) {
  const preset = findSectionIconPreset(config.iconId);
  if (preset) return preset.glyph;
  return config.iconGlyph.trim() || "\u25C6";
}
function iconIdFromGlyph(glyph) {
  const match = SECTION_ICON_PRESETS.find((p) => p.glyph === glyph);
  return match?.id ?? "custom";
}
function SectionIconPicker({ iconId, onSelect, className }) {
  return /* @__PURE__ */ jsxs("div", { className: cn("m2z-section-icon-picker", className), children: [
    /* @__PURE__ */ jsx("p", { className: "m2z-section-icon-picker__label", children: "\xCDcone" }),
    /* @__PURE__ */ jsx("div", { className: "m2z-section-icon-picker__grid", role: "listbox", "aria-label": "Selecionar \xEDcone", children: SECTION_ICON_PRESETS.map((preset) => /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        role: "option",
        "aria-selected": iconId === preset.id,
        title: preset.label,
        className: "m2z-section-icon-picker__btn",
        "data-active": iconId === preset.id,
        onClick: () => onSelect(preset),
        children: [
          /* @__PURE__ */ jsx("span", { className: "m2z-section-icon-picker__glyph", "aria-hidden": true, children: preset.glyph }),
          /* @__PURE__ */ jsx("span", { className: "m2z-section-icon-picker__name", children: preset.label })
        ]
      },
      preset.id
    )) })
  ] });
}

// src/components/EditableSection/section-background-types.ts
var SECTION_BACKGROUND_KINDS = [
  "solid",
  "gradient",
  "image",
  "icons"
];
var SECTION_BACKGROUND_LABELS = {
  solid: "Cor s\xF3lida",
  gradient: "Gradiente",
  image: "Imagem",
  icons: "\xCDcones"
};
var SECTION_GRADIENT_LABELS = {
  "to-bottom": "\u2193",
  "to-top": "\u2191",
  "to-right": "\u2192",
  "to-left": "\u2190",
  diagonal: "\u2198"
};
function createDefaultSectionBackground(overrides) {
  return {
    kind: "solid",
    color: "#f5f5f7",
    color2: "#e8e8ed",
    gradientDirection: "to-bottom",
    imageUrl: "",
    imageParallax: false,
    iconId: DEFAULT_SECTION_ICON_ID,
    iconGlyph: "\u25C6",
    iconCount: 24,
    iconOpacity: 0.12,
    iconColor: "#1d1d1f",
    iconEffect: "scroll",
    ...overrides
  };
}
function gradientCss(direction, c1, c2) {
  switch (direction) {
    case "to-top":
      return `linear-gradient(to top, ${c1}, ${c2})`;
    case "to-right":
      return `linear-gradient(to right, ${c1}, ${c2})`;
    case "to-left":
      return `linear-gradient(to left, ${c1}, ${c2})`;
    case "diagonal":
      return `linear-gradient(135deg, ${c1}, ${c2})`;
    default:
      return `linear-gradient(to bottom, ${c1}, ${c2})`;
  }
}
function buildSectionBackgroundStyle(config) {
  switch (config.kind) {
    case "gradient":
      return { background: gradientCss(config.gradientDirection, config.color, config.color2) };
    case "image":
      if (!config.imageUrl) return { backgroundColor: config.color };
      return {
        backgroundColor: config.color,
        backgroundImage: `url(${config.imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      };
    case "icons":
      return { backgroundColor: config.color };
    default:
      return { backgroundColor: config.color };
  }
}
function SectionBackgroundPanel({
  background,
  onPatch,
  onImageUpload
}) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("div", { className: "m2z-section-bg-kind-grid", children: SECTION_BACKGROUND_KINDS.map((kind) => /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: "m2z-hero-overlay-swatch",
        "data-active": background.kind === kind,
        onClick: () => onPatch({ kind }),
        children: [
          /* @__PURE__ */ jsx("span", { className: "m2z-hero-overlay-swatch__preview" }),
          /* @__PURE__ */ jsx("span", { className: "m2z-hero-overlay-swatch__label", children: SECTION_BACKGROUND_LABELS[kind] })
        ]
      },
      kind
    )) }),
    (background.kind === "solid" || background.kind === "gradient" || background.kind === "icons") && /* @__PURE__ */ jsx(
      ColorPickerField,
      {
        label: background.kind === "gradient" ? "Cor 1" : "Cor",
        value: background.color,
        onChange: (v) => onPatch({ color: v })
      }
    ),
    background.kind === "gradient" && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        ColorPickerField,
        {
          label: "Cor 2",
          value: background.color2,
          onChange: (v) => onPatch({ color2: v })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "m2z-section-bg-kind-grid m2z-mt-2", children: Object.keys(SECTION_GRADIENT_LABELS).map((dir) => /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "m2z-hero-overlay-swatch",
          "data-active": background.gradientDirection === dir,
          onClick: () => onPatch({ gradientDirection: dir }),
          children: /* @__PURE__ */ jsx("span", { className: "m2z-hero-overlay-swatch__label m2z-text-sm", children: SECTION_GRADIENT_LABELS[dir] })
        },
        dir
      )) })
    ] }),
    background.kind === "image" && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        ColorPickerField,
        {
          label: "Fallback",
          value: background.color,
          onChange: (v) => onPatch({ color: v })
        }
      ),
      /* @__PURE__ */ jsxs("label", { className: "m2z-flex m2z-cursor-pointer m2z-items-center m2z-gap-2 m2z-text-xs m2z-text-m2z-gray-800", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "checkbox",
            checked: background.imageParallax,
            onChange: (e) => onPatch({ imageParallax: e.target.checked })
          }
        ),
        "Parallax no scroll"
      ] }),
      onImageUpload ? /* @__PURE__ */ jsxs("label", { className: "m2z-mt-2 m2z-block m2z-cursor-pointer m2z-rounded-apple-sm m2z-border m2z-border-m2z-hairline m2z-bg-m2z-gray-50 m2z-px-2 m2z-py-1.5 m2z-text-center m2z-text-xs", children: [
        "Trocar imagem",
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "file",
            accept: "image/*",
            className: "m2z-sr-only",
            onChange: async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const url = await onImageUpload(file);
              onPatch({ imageUrl: url });
            }
          }
        )
      ] }) : null
    ] }),
    background.kind === "icons" && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("label", { className: "m2z-hero-overlay-opacity", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "Quantidade ",
          background.iconCount
        ] }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "range",
            min: 6,
            max: 120,
            step: 2,
            value: background.iconCount,
            onChange: (e) => onPatch({ iconCount: Number(e.target.value) })
          }
        )
      ] }),
      /* @__PURE__ */ jsx(
        SectionIconPicker,
        {
          iconId: background.iconId,
          onSelect: (preset) => onPatch({ iconId: preset.id, iconGlyph: preset.glyph })
        }
      ),
      /* @__PURE__ */ jsx(
        ColorPickerField,
        {
          label: "Cor \xEDcone",
          value: background.iconColor,
          onChange: (v) => onPatch({ iconColor: v })
        }
      ),
      /* @__PURE__ */ jsxs("label", { className: "m2z-hero-overlay-opacity", children: [
        /* @__PURE__ */ jsxs("span", { children: [
          "Opacidade ",
          Math.round(background.iconOpacity * 100),
          "%"
        ] }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "range",
            min: 0.04,
            max: 0.5,
            step: 0.02,
            value: background.iconOpacity,
            onChange: (e) => onPatch({ iconOpacity: Number(e.target.value) })
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "m2z-section-bg-kind-grid m2z-mt-1", children: ["scroll", "mouse"].map((fx) => /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "m2z-hero-overlay-swatch",
          "data-active": background.iconEffect === fx,
          onClick: () => onPatch({ iconEffect: fx }),
          children: /* @__PURE__ */ jsx("span", { className: "m2z-hero-overlay-swatch__label", children: fx === "scroll" ? "Scroll" : "Mouse" })
        },
        fx
      )) })
    ] })
  ] });
}
function IconChevron({ open }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      viewBox: "0 0 12 12",
      className: cn("m2z-section-bg-toggle__chevron", open && "m2z-section-bg-toggle__chevron--open"),
      "aria-hidden": true,
      children: /* @__PURE__ */ jsx("path", { d: "M3 4.5 6 7.5 9 4.5", stroke: "currentColor", strokeWidth: "1.25", fill: "none" })
    }
  );
}
function EditableSection({
  children,
  background,
  mode = "view",
  id,
  className,
  contentClassName,
  minHeight,
  onBackgroundChange,
  onImageUpload
}) {
  const isEdit = mode === "edit";
  const [panelOpen, setPanelOpen] = useState(false);
  const controlsRef = useRef(null);
  const parallaxRef = useRef(null);
  const bgStyle = buildSectionBackgroundStyle(background);
  const iconGlyph = resolveSectionIconGlyph(background);
  useEffect(() => {
    if (background.kind !== "image" || !background.imageParallax || !background.imageUrl || !parallaxRef.current) {
      return;
    }
    const el = parallaxRef.current;
    function onScroll() {
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      if (rect.bottom < 0 || rect.top > viewH) return;
      const progress = (viewH - rect.top) / (viewH + rect.height);
      const offset = (progress - 0.5) * 80;
      el.style.backgroundPositionY = `calc(50% + ${offset}px)`;
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [background.kind, background.imageParallax, background.imageUrl]);
  useEffect(() => {
    if (!panelOpen) return;
    function onKey(e) {
      if (e.key === "Escape") setPanelOpen(false);
    }
    function onPointerDown(e) {
      if (!controlsRef.current?.contains(e.target)) {
        setPanelOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, [panelOpen]);
  function patch(partial) {
    onBackgroundChange?.(partial);
  }
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id,
      className: cn(
        "m2z-editable-section m2z-relative m2z-isolate m2z-overflow-hidden",
        isEdit && "m2z-ring-1 m2z-ring-m2z-gray-200/90",
        className
      ),
      style: minHeight ? { minHeight } : void 0,
      "data-section-bg": background.kind,
      children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            ref: parallaxRef,
            className: cn(
              "m2z-editable-section__bg m2z-absolute m2z-inset-0",
              background.kind === "image" && background.imageParallax && "m2z-editable-section__bg--parallax"
            ),
            style: bgStyle,
            "aria-hidden": true
          }
        ),
        background.kind === "icons" ? /* @__PURE__ */ jsx(
          IconPatternLayer,
          {
            glyph: iconGlyph,
            count: background.iconCount,
            color: background.iconColor,
            opacity: background.iconOpacity,
            effect: background.iconEffect,
            className: "m2z-absolute m2z-inset-0"
          }
        ) : null,
        /* @__PURE__ */ jsx("div", { className: cn("m2z-editable-section__content m2z-relative", contentClassName), children }),
        isEdit && onBackgroundChange ? /* @__PURE__ */ jsxs(
          "div",
          {
            ref: controlsRef,
            className: cn("m2z-section-bg-controls", M2Z_Z_CLASS.control),
            onMouseDown: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  className: "m2z-section-bg-toggle",
                  "aria-expanded": panelOpen,
                  "aria-haspopup": "dialog",
                  onClick: () => setPanelOpen((v) => !v),
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Background" }),
                    /* @__PURE__ */ jsx("span", { className: "m2z-section-bg-toggle__kind", children: SECTION_BACKGROUND_LABELS[background.kind] }),
                    /* @__PURE__ */ jsx(IconChevron, { open: panelOpen })
                  ]
                }
              ),
              panelOpen ? /* @__PURE__ */ jsxs("div", { className: "m2z-section-bg-panel m2z-section-bg-panel--dropdown", role: "dialog", children: [
                /* @__PURE__ */ jsx("p", { className: "m2z-hero-overlay-panel__title", children: "Background da section" }),
                /* @__PURE__ */ jsx(
                  SectionBackgroundPanel,
                  {
                    background,
                    onPatch: patch,
                    onImageUpload
                  }
                )
              ] }) : null
            ]
          }
        ) : null
      ]
    }
  );
}

// src/components/EditableButton/button-navigation.ts
var NAVIGATION_ACTIONS = /* @__PURE__ */ new Set([
  "scroll_to_form",
  "lead_capture",
  "scroll_to_anchor",
  "scroll_to_plans",
  "whatsapp"
]);
function hasNavigationAction(data) {
  return Boolean(data.action && NAVIGATION_ACTIONS.has(data.action));
}
function canNavigateViaHref(data) {
  const href = data.href?.trim();
  if (!href || hasNavigationAction(data)) return false;
  if (href.startsWith("#") && href !== "#anchor") return false;
  return true;
}
function resolveButtonData(data, fallback) {
  const merged = {
    label: "Bot\xE3o",
    variant: fallback?.variant ?? "primary",
    size: fallback?.size ?? "md",
    radius: fallback?.radius ?? "full",
    ...fallback,
    ...data,
    href: data?.href || fallback?.href
  };
  const savedHref = data?.href?.trim();
  if (savedHref && data?.action === void 0) {
    if (savedHref.startsWith("#") && savedHref !== "#anchor") {
      merged.action = void 0;
    } else if (!savedHref.startsWith("#")) {
      merged.action = void 0;
    }
  }
  return merged;
}
function scrollToTarget(selector) {
  const id = selector.startsWith("#") ? selector.slice(1) : selector;
  const el = document.getElementById(id) || document.querySelector(selector.startsWith("#") ? selector : `#${selector}`);
  if (!el) return;
  const fixedHeader = document.querySelector(
    "header.fixed, header[style*='position:fixed'], .fixed.top-0"
  );
  const headerH = fixedHeader?.getBoundingClientRect().height || 0;
  const top = window.scrollY + el.getBoundingClientRect().top - headerH - 12;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}
function handleButtonNavigate(data, event, options = {}) {
  const { onWhatsApp, onTrack, isEdit, onClick } = options;
  if (isEdit) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }
  onTrack?.(data);
  const href = data.href?.trim();
  if (href?.startsWith("#") && href !== "#anchor") {
    event.preventDefault();
    scrollToTarget(href);
    return;
  }
  if (data.action === "scroll_to_form" || data.action === "lead_capture") {
    event.preventDefault();
    const form = document.getElementById("contato") || document.getElementById("block-form") || document.querySelector("form");
    if (!form) return;
    const fixedHeader = document.querySelector(
      "header.fixed, header[style*='position:fixed'], .fixed.top-0"
    );
    const headerH = fixedHeader?.getBoundingClientRect().height || 0;
    const top = window.scrollY + form.getBoundingClientRect().top - headerH - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    return;
  }
  if (data.action === "scroll_to_anchor" || data.action === "scroll_to_plans") {
    event.preventDefault();
    const anchor = data.anchor || data.href || "#contato";
    scrollToTarget(anchor.startsWith("#") ? anchor : `#${anchor}`);
    return;
  }
  if (data.action === "whatsapp") {
    event.preventDefault();
    onWhatsApp?.();
    return;
  }
  if (href) {
    if (data.target === "_blank") {
      event.preventDefault();
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    return;
  }
  onClick?.(event);
}

// src/components/EditableButton/button-types.ts
var BUTTON_ICON_PRESETS = [
  { id: "none", label: "Nenhum" },
  { id: "ArrowRight", label: "Seta" },
  { id: "Mail", label: "E-mail" },
  { id: "Phone", label: "Telefone" },
  { id: "MessageCircle", label: "Chat" },
  { id: "Instagram", label: "Instagram" },
  { id: "Facebook", label: "Facebook" },
  { id: "Linkedin", label: "LinkedIn" },
  { id: "Download", label: "Download" },
  { id: "Star", label: "Estrela" },
  { id: "Heart", label: "Cora\xE7\xE3o" },
  { id: "MapPin", label: "Local" }
];
function EditableButtonConfigPanel({
  open,
  onClose,
  anchorEl,
  data,
  onPatch,
  pages = [],
  anchors = []
}) {
  const panelRef = useRef(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useLayoutEffect(() => {
    if (!open || !anchorEl || !panelRef.current) return;
    const update = () => {
      const rect = anchorEl.getBoundingClientRect();
      const panel = panelRef.current;
      const panelW = panel.offsetWidth;
      const panelH = panel.offsetHeight;
      const pad = 10;
      let left = rect.left + rect.width / 2 - panelW / 2;
      left = Math.max(pad, Math.min(left, window.innerWidth - panelW - pad));
      const below = rect.bottom + 8;
      const above = rect.top - panelH - 8;
      const top = rect.bottom + panelH + 20 > window.innerHeight && rect.top > panelH + 20 ? above : below;
      setPosition({
        top: Math.max(pad, Math.min(top, window.innerHeight - panelH - pad)),
        left
      });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, anchorEl]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const onPointer = (e) => {
      if (panelRef.current?.contains(e.target) || anchorEl?.contains(e.target)) {
        return;
      }
      onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer, true);
    };
  }, [open, onClose, anchorEl]);
  if (!mounted || !open) return null;
  const href = data.href?.trim() ?? "";
  const isExternal = !data.action && (!href || /^https?:/i.test(href));
  const isAnchor = !data.action && href.startsWith("#");
  const isInternal = !data.action && Boolean(href && !href.startsWith("http") && !href.startsWith("#"));
  const isAction = Boolean(data.action);
  const hashIdx = href.indexOf("#");
  const pagePath = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
  const currentAnchor = hashIdx >= 0 ? href.slice(hashIdx + 1) : "";
  return createPortal(
    /* @__PURE__ */ jsxs(
      "div",
      {
        ref: panelRef,
        className: cn("m2z-editable-button-panel", M2Z_Z_CLASS.control),
        style: { top: position.top, left: position.left },
        role: "dialog",
        "aria-label": "Configurar bot\xE3o",
        onMouseDown: (e) => e.stopPropagation(),
        onPointerDown: (e) => e.stopPropagation(),
        children: [
          /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__header", children: [
            /* @__PURE__ */ jsx("span", { className: "m2z-editable-button-panel__title", children: "Configurar bot\xE3o" }),
            /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-editable-button-panel__close", onClick: onClose, children: "\xD7" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__body", children: [
            /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__section", children: [
              /* @__PURE__ */ jsx("p", { className: "m2z-editable-button-panel__label", children: "Tipo de a\xE7\xE3o" }),
              /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__tabs", children: [
                /* @__PURE__ */ jsx(Tab, { active: isExternal, onClick: () => onPatch({ action: void 0, href: "https://" }), children: "Externo" }),
                /* @__PURE__ */ jsx(Tab, { active: isInternal, onClick: () => onPatch({ action: void 0, href: "/" }), children: "P\xE1gina" }),
                /* @__PURE__ */ jsx(Tab, { active: isAnchor, onClick: () => onPatch({ action: void 0, href: "#anchor" }), children: "\xC2ncora" }),
                /* @__PURE__ */ jsx(Tab, { active: isAction, onClick: () => onPatch({ action: "scroll_to_form", href: void 0 }), children: "A\xE7\xE3o" })
              ] })
            ] }),
            isAction ? /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__section", children: [
              /* @__PURE__ */ jsx("label", { className: "m2z-editable-button-panel__label", children: "A\xE7\xE3o" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  className: "m2z-editable-button-panel__select",
                  value: data.action ?? "scroll_to_form",
                  onChange: (e) => onPatch({ action: e.target.value }),
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "scroll_to_form", children: "Rolar at\xE9 formul\xE1rio" }),
                    /* @__PURE__ */ jsx("option", { value: "scroll_to_anchor", children: "Rolar at\xE9 \xE2ncora" }),
                    /* @__PURE__ */ jsx("option", { value: "whatsapp", children: "Abrir WhatsApp" })
                  ]
                }
              ),
              data.action === "scroll_to_anchor" ? /* @__PURE__ */ jsxs(
                "select",
                {
                  className: "m2z-editable-button-panel__select m2z-mt-2",
                  value: data.anchor ?? data.href ?? "#contato",
                  onChange: (e) => onPatch({
                    action: "scroll_to_anchor",
                    anchor: e.target.value,
                    href: e.target.value
                  }),
                  children: [
                    anchors.map((item) => /* @__PURE__ */ jsx("option", { value: `#${item.id}`, children: item.label }, item.id)),
                    /* @__PURE__ */ jsx("option", { value: "#contato", children: "#contato" })
                  ]
                }
              ) : null
            ] }) : isAnchor ? /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__section", children: [
              /* @__PURE__ */ jsx("label", { className: "m2z-editable-button-panel__label", children: "\xC2ncora na p\xE1gina" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  className: "m2z-editable-button-panel__select",
                  value: href || "#anchor",
                  onChange: (e) => onPatch({ href: e.target.value, action: void 0 }),
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "#anchor", children: "Selecione\u2026" }),
                    anchors.map((item) => /* @__PURE__ */ jsx("option", { value: `#${item.id}`, children: item.label }, item.id)),
                    /* @__PURE__ */ jsx("option", { value: "#contato", children: "Contato" })
                  ]
                }
              )
            ] }) : isInternal ? /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__section", children: [
              /* @__PURE__ */ jsx("label", { className: "m2z-editable-button-panel__label", children: "P\xE1gina" }),
              /* @__PURE__ */ jsx(
                "select",
                {
                  className: "m2z-editable-button-panel__select",
                  value: pagePath || "/",
                  onChange: (e) => onPatch({ href: e.target.value, action: void 0 }),
                  children: pages.map((page) => /* @__PURE__ */ jsx("option", { value: page.path, children: page.label }, page.slug))
                }
              ),
              pagePath ? /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx("label", { className: "m2z-editable-button-panel__label m2z-mt-3", children: "\xC2ncora (opcional)" }),
                /* @__PURE__ */ jsxs(
                  "select",
                  {
                    className: "m2z-editable-button-panel__select",
                    value: currentAnchor,
                    onChange: (e) => {
                      const anchor = e.target.value;
                      onPatch({
                        href: anchor ? `${pagePath}#${anchor}` : pagePath,
                        action: void 0
                      });
                    },
                    children: [
                      /* @__PURE__ */ jsx("option", { value: "", children: "Sem \xE2ncora" }),
                      anchors.map((item) => /* @__PURE__ */ jsx("option", { value: item.id, children: item.label }, item.id))
                    ]
                  }
                )
              ] }) : null
            ] }) : /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__section", children: [
              /* @__PURE__ */ jsx("label", { className: "m2z-editable-button-panel__label", children: "URL externa" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  className: "m2z-editable-button-panel__input",
                  value: href,
                  onChange: (e) => onPatch({ href: e.target.value, action: void 0 }),
                  placeholder: "https://exemplo.com"
                }
              ),
              /* @__PURE__ */ jsxs("label", { className: "m2z-editable-button-panel__check m2z-mt-2", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: data.target === "_blank",
                    onChange: (e) => onPatch({ target: e.target.checked ? "_blank" : "_self" })
                  }
                ),
                "Abrir em nova aba"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__section m2z-editable-button-panel__section--border", children: [
              /* @__PURE__ */ jsx("p", { className: "m2z-editable-button-panel__label", children: "\xCDcone (opcional)" }),
              /* @__PURE__ */ jsx("div", { className: "m2z-editable-button-panel__icon-grid", children: BUTTON_ICON_PRESETS.map((preset) => /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "m2z-editable-button-panel__icon-btn",
                  "data-active": (data.icon || "none") === preset.id,
                  onClick: () => onPatch({ icon: preset.id === "none" ? void 0 : preset.id }),
                  title: preset.label,
                  children: /* @__PURE__ */ jsx("span", { className: "m2z-editable-button-panel__icon-btn-label", children: preset.label })
                },
                preset.id
              )) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__section", children: [
              /* @__PURE__ */ jsx("p", { className: "m2z-editable-button-panel__label", children: "Estilo" }),
              /* @__PURE__ */ jsx(
                OptionGrid,
                {
                  value: data.variant ?? "primary",
                  options: ["primary", "secondary", "outline", "outline-white", "ghost", "link"],
                  onChange: (variant) => onPatch({ variant })
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__section", children: [
              /* @__PURE__ */ jsx("p", { className: "m2z-editable-button-panel__label", children: "Tamanho" }),
              /* @__PURE__ */ jsx(
                OptionGrid,
                {
                  value: data.size ?? "md",
                  options: ["sm", "md", "lg"],
                  onChange: (size) => onPatch({ size })
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "m2z-editable-button-panel__section", children: [
              /* @__PURE__ */ jsx("label", { className: "m2z-editable-button-panel__label", htmlFor: "m2z-btn-font-size", children: "Tamanho da fonte (px)" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: "m2z-btn-font-size",
                  type: "number",
                  className: "m2z-editable-button-panel__input",
                  value: data.fontSize ?? "",
                  onChange: (e) => onPatch({
                    fontSize: e.target.value ? Number.parseInt(e.target.value, 10) : void 0
                  }),
                  placeholder: "Padr\xE3o"
                }
              )
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function Tab({
  active,
  onClick,
  children
}) {
  return /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      className: "m2z-editable-button-panel__tab",
      "data-active": active,
      onClick,
      children
    }
  );
}
function OptionGrid({
  value,
  options,
  onChange
}) {
  return /* @__PURE__ */ jsx("div", { className: "m2z-editable-button-panel__option-grid", children: options.map((option) => /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      className: "m2z-editable-button-panel__option-btn",
      "data-active": value === option,
      onClick: () => onChange(option),
      children: option
    },
    option
  )) });
}
function EditableButton({
  mode = "view",
  data,
  fallback,
  className,
  type = "button",
  disabled,
  pages,
  anchors,
  onChange,
  onWhatsApp,
  onTrack,
  renderButton,
  renderIcon,
  children
}) {
  const isEdit = mode === "edit";
  const [panelOpen, setPanelOpen] = useState(false);
  const rootRef = useRef(null);
  const resolved = resolveButtonData(data, fallback);
  const label = resolved.label ?? "";
  if (!label && !resolved.icon && !isEdit) {
    return null;
  }
  const visualClassName = cn(
    className,
    isEdit && "m2z-relative m2z-cursor-text"
  );
  const visualStyle = resolved.fontSize ? { fontSize: `${resolved.fontSize}px` } : void 0;
  const iconNode = resolved.icon && renderIcon ? renderIcon(resolved.icon) : null;
  const labelContent = /* @__PURE__ */ jsxs(Fragment, { children: [
    iconNode,
    /* @__PURE__ */ jsx(
      EditableText,
      {
        mode,
        content: label || "<p>Bot\xE3o</p>",
        onChange: (html) => onChange?.({ label: html }),
        className: "m2z-inline text-inherit [&_.m2z-editor-root]:inline [&_p]:text-inherit"
      }
    ),
    children
  ] });
  const navigate = (event) => {
    handleButtonNavigate(resolved, event, {
      isEdit,
      onWhatsApp,
      onTrack
    });
  };
  if (isEdit) {
    return /* @__PURE__ */ jsxs(
      "div",
      {
        ref: rootRef,
        className: cn("m2z-editable-button m2z-group m2z-inline-flex", M2Z_EDIT_WRAP),
        children: [
          renderButton({
            variant: resolved.variant ?? "primary",
            size: resolved.size ?? "md",
            className: visualClassName,
            style: visualStyle,
            type,
            disabled,
            onClick: navigate,
            children: labelContent
          }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-editable-button__config-toggle",
              title: "Configurar bot\xE3o",
              onClick: (e) => {
                e.stopPropagation();
                setPanelOpen((v) => !v);
              },
              children: "\u2699"
            }
          ),
          onChange ? /* @__PURE__ */ jsx(
            EditableButtonConfigPanel,
            {
              open: panelOpen,
              onClose: () => setPanelOpen(false),
              anchorEl: rootRef.current,
              data: resolved,
              onPatch: onChange,
              pages,
              anchors
            }
          ) : null
        ]
      }
    );
  }
  if (canNavigateViaHref(resolved)) {
    const href = resolved.href.trim();
    const isExternal = /^(https?:|mailto:|tel:)/i.test(href);
    const openInNewTab = resolved.target === "_blank";
    return renderButton({
      variant: resolved.variant ?? "primary",
      size: resolved.size ?? "md",
      className: visualClassName,
      style: visualStyle,
      href,
      target: openInNewTab || isExternal ? "_blank" : resolved.target,
      type,
      disabled,
      onClick: (event) => {
        onTrack?.(resolved);
        if (isExternal && openInNewTab) event.preventDefault();
      },
      children: /* @__PURE__ */ jsxs(Fragment, { children: [
        iconNode,
        /* @__PURE__ */ jsx("span", { dangerouslySetInnerHTML: { __html: label } }),
        children
      ] })
    });
  }
  return renderButton({
    variant: resolved.variant ?? "primary",
    size: resolved.size ?? "md",
    className: visualClassName,
    style: visualStyle,
    type,
    disabled,
    onClick: navigate,
    children: /* @__PURE__ */ jsxs(Fragment, { children: [
      iconNode,
      /* @__PURE__ */ jsx("span", { dangerouslySetInnerHTML: { __html: label } }),
      children
    ] })
  });
}
var M2Z_EDIT_WRAP = "m2z-relative m2z-inline-flex";

// src/components/EditableImageGallery/gallery-types.ts
var IMAGE_GALLERY_LAYOUT_LABELS = {
  mosaic: "Mosaico (grade)",
  "marquee-rows": "Duas faixas em movimento",
  "marquee-single": "Faixa \xFAnica em movimento"
};
var DEFAULT_IMAGE_GALLERY_CONFIG = {
  layout: "marquee-rows",
  marqueeDuration: 60,
  mosaicColumns: 6,
  itemHeight: 80,
  gap: 16
};
function GalleryLayoutForm({ config, onPatch }) {
  const showMarquee = config.layout !== "mosaic";
  return /* @__PURE__ */ jsxs("div", { className: "m2z-gallery-layout-form", children: [
    /* @__PURE__ */ jsxs("label", { className: "m2z-gallery-layout-form__label", children: [
      "Modo de exibi\xE7\xE3o",
      /* @__PURE__ */ jsx(
        "select",
        {
          className: "m2z-gallery-layout-form__select",
          value: config.layout,
          onChange: (e) => onPatch({ layout: e.target.value }),
          children: Object.keys(IMAGE_GALLERY_LAYOUT_LABELS).map((layout) => /* @__PURE__ */ jsx("option", { value: layout, children: IMAGE_GALLERY_LAYOUT_LABELS[layout] }, layout))
        }
      )
    ] }),
    showMarquee ? /* @__PURE__ */ jsxs("label", { className: "m2z-gallery-layout-form__label", children: [
      "Velocidade (segundos por ciclo)",
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "range",
          min: 20,
          max: 120,
          step: 5,
          value: config.marqueeDuration ?? 60,
          onChange: (e) => onPatch({ marqueeDuration: Number(e.target.value) })
        }
      ),
      /* @__PURE__ */ jsxs("span", { className: "m2z-gallery-layout-form__hint", children: [
        config.marqueeDuration ?? 60,
        "s"
      ] })
    ] }) : /* @__PURE__ */ jsxs("label", { className: "m2z-gallery-layout-form__label", children: [
      "Colunas (mosaico)",
      /* @__PURE__ */ jsx(
        "select",
        {
          className: "m2z-gallery-layout-form__select",
          value: config.mosaicColumns ?? 6,
          onChange: (e) => onPatch({ mosaicColumns: Number(e.target.value) }),
          children: [4, 5, 6, 7, 8].map((n) => /* @__PURE__ */ jsxs("option", { value: n, children: [
            n,
            " colunas"
          ] }, n))
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "m2z-gallery-layout-form__label", children: [
      "Altura dos logos (px)",
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "number",
          min: 48,
          max: 160,
          className: "m2z-gallery-layout-form__input",
          value: config.itemHeight ?? 80,
          onChange: (e) => onPatch({ itemHeight: Number(e.target.value) || 80 })
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "m2z-gallery-layout-form__label", children: [
      "Espa\xE7amento (px)",
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "number",
          min: 8,
          max: 48,
          className: "m2z-gallery-layout-form__input",
          value: config.gap ?? 16,
          onChange: (e) => onPatch({ gap: Number(e.target.value) || 16 })
        }
      )
    ] })
  ] });
}
function EditableImageGalleryManageModal({
  open,
  title = "Galeria de imagens",
  items,
  config,
  onClose,
  onItemsChange,
  onConfigPatch,
  onUpload,
  onRestoreDefaults,
  restoreDefaultsLabel = "Restaurar padr\xE3o"
}) {
  const addInputRef = useRef(null);
  const replaceInputRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState("images");
  const [selected, setSelected] = useState(/* @__PURE__ */ new Set());
  const [uploading, setUploading] = useState(false);
  const [replaceIndex, setReplaceIndex] = useState(null);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) {
      setSelected(/* @__PURE__ */ new Set());
      setTab("images");
      setReplaceIndex(null);
    }
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open || !mounted) return null;
  const selectedCount = selected.size;
  const allSelected = items.length > 0 && selectedCount === items.length;
  function toggleSelect(index) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }
  function toggleSelectAll() {
    if (allSelected) {
      setSelected(/* @__PURE__ */ new Set());
      return;
    }
    setSelected(new Set(items.map((_, index) => index)));
  }
  async function uploadFiles(files) {
    if (!onUpload || files.length === 0) return [];
    setUploading(true);
    try {
      return await Promise.all(files.map((file) => onUpload(file)));
    } finally {
      setUploading(false);
    }
  }
  async function handleAddFiles(event) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;
    const urls = await uploadFiles(files);
    if (urls.length === 0) return;
    onItemsChange([
      ...items,
      ...urls.map((src) => ({ src, alt: `Imagem ${items.length + 1}` }))
    ]);
  }
  async function handleReplaceFiles(event) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;
    if (replaceIndex !== null) {
      const urls2 = await uploadFiles(files.slice(0, 1));
      if (urls2[0]) {
        const next2 = [...items];
        next2[replaceIndex] = { ...next2[replaceIndex], src: urls2[0] };
        onItemsChange(next2);
      }
      setReplaceIndex(null);
      return;
    }
    const selectedIndices = [...selected].sort((a, b) => a - b);
    if (selectedIndices.length === 0) return;
    const urls = await uploadFiles(files);
    if (urls.length === 0) return;
    const next = [...items];
    for (let i = 0; i < selectedIndices.length && i < urls.length; i++) {
      const index = selectedIndices[i];
      next[index] = { ...next[index], src: urls[i] };
    }
    const extra = urls.slice(selectedIndices.length);
    if (extra.length > 0) {
      next.push(...extra.map((src, offset) => ({ src, alt: `Imagem ${items.length + offset + 1}` })));
    }
    onItemsChange(next);
    setSelected(/* @__PURE__ */ new Set());
  }
  function handleRemoveSelected() {
    if (selectedCount === 0) return;
    onItemsChange(items.filter((_, index) => !selected.has(index)));
    setSelected(/* @__PURE__ */ new Set());
  }
  function handleRemoveOne(index) {
    onItemsChange(items.filter((_, i) => i !== index));
    setSelected((prev) => {
      const next = /* @__PURE__ */ new Set();
      for (const i of prev) {
        if (i < index) next.add(i);
        else if (i > index) next.add(i - 1);
      }
      return next;
    });
  }
  function openReplace(index) {
    setReplaceIndex(index);
    replaceInputRef.current?.click();
  }
  function openReplaceSelected() {
    setReplaceIndex(null);
    replaceInputRef.current?.click();
  }
  return createPortal(
    /* @__PURE__ */ jsxs("div", { className: cn("m2z-gallery-modal", M2Z_Z_CLASS.modal), role: "dialog", "aria-modal": "true", "aria-label": title, children: [
      /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-gallery-modal__backdrop", "aria-label": "Fechar", onClick: onClose }),
      /* @__PURE__ */ jsxs("div", { className: "m2z-gallery-modal__dialog", children: [
        /* @__PURE__ */ jsxs("header", { className: "m2z-gallery-modal__header", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h2", { className: "m2z-gallery-modal__title", children: title }),
            /* @__PURE__ */ jsxs("p", { className: "m2z-gallery-modal__subtitle", children: [
              items.length,
              " imagens na galeria"
            ] })
          ] }),
          /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-gallery-modal__close", onClick: onClose, "aria-label": "Fechar", children: "\xD7" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "m2z-gallery-modal__tabs", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-gallery-modal__tab",
              "data-active": tab === "images",
              onClick: () => setTab("images"),
              children: "Imagens"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "m2z-gallery-modal__tab",
              "data-active": tab === "layout",
              onClick: () => setTab("layout"),
              children: "Layout"
            }
          )
        ] }),
        tab === "images" ? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs("div", { className: "m2z-gallery-modal__toolbar", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "m2z-gallery-modal__btn m2z-gallery-modal__btn--primary",
                disabled: uploading || !onUpload,
                onClick: () => addInputRef.current?.click(),
                children: uploading ? "Enviando\u2026" : "+ Adicionar imagens"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "m2z-gallery-modal__btn",
                disabled: selectedCount === 0 || uploading || !onUpload,
                onClick: openReplaceSelected,
                children: "Substituir selecionadas"
              }
            ),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                className: "m2z-gallery-modal__btn m2z-gallery-modal__btn--danger",
                disabled: selectedCount === 0,
                onClick: handleRemoveSelected,
                children: [
                  "Remover selecionadas (",
                  selectedCount,
                  ")"
                ]
              }
            ),
            /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-gallery-modal__btn", onClick: toggleSelectAll, children: allSelected ? "Desmarcar todas" : "Selecionar todas" }),
            onRestoreDefaults ? /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "m2z-gallery-modal__btn",
                disabled: uploading,
                onClick: onRestoreDefaults,
                children: restoreDefaultsLabel
              }
            ) : null
          ] }),
          /* @__PURE__ */ jsx("div", { className: "m2z-gallery-modal__body", children: items.length === 0 ? /* @__PURE__ */ jsx("p", { className: "m2z-gallery-modal__empty", children: 'Nenhuma imagem ainda. Use "Adicionar imagens" para enviar v\xE1rias de uma vez.' }) : /* @__PURE__ */ jsx("div", { className: "m2z-gallery-modal__grid", children: items.map((item, index) => {
            const isSelected = selected.has(index);
            return /* @__PURE__ */ jsxs(
              "div",
              {
                className: cn("m2z-gallery-modal__card", isSelected && "m2z-gallery-modal__card--selected"),
                children: [
                  /* @__PURE__ */ jsx("label", { className: "m2z-gallery-modal__card-check", children: /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: isSelected,
                      onChange: () => toggleSelect(index)
                    }
                  ) }),
                  /* @__PURE__ */ jsx("div", { className: "m2z-gallery-modal__thumb", children: /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: normalizeMediaUrl(item.src),
                      alt: item.alt ?? `Imagem ${index + 1}`,
                      className: "m2z-gallery-modal__thumb-img"
                    }
                  ) }),
                  /* @__PURE__ */ jsxs("div", { className: "m2z-gallery-modal__card-actions", children: [
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        className: "m2z-gallery-modal__card-btn",
                        disabled: uploading || !onUpload,
                        onClick: () => openReplace(index),
                        children: "Trocar"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        className: "m2z-gallery-modal__card-btn m2z-gallery-modal__card-btn--danger",
                        onClick: () => handleRemoveOne(index),
                        children: "Remover"
                      }
                    )
                  ] })
                ]
              },
              `${item.src}-${index}`
            );
          }) }) })
        ] }) : /* @__PURE__ */ jsx("div", { className: "m2z-gallery-modal__body m2z-gallery-modal__body--layout", children: /* @__PURE__ */ jsx(GalleryLayoutForm, { config, onPatch: onConfigPatch }) }),
        /* @__PURE__ */ jsxs("footer", { className: "m2z-gallery-modal__footer", children: [
          /* @__PURE__ */ jsx("p", { className: "m2z-gallery-modal__footer-hint", children: "Selecione v\xE1rias imagens para substituir ou remover em lote. A pr\xE9via no site continua animando." }),
          /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-gallery-modal__btn m2z-gallery-modal__btn--primary", onClick: onClose, children: "Conclu\xEDdo" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "input",
        {
          ref: addInputRef,
          type: "file",
          accept: "image/*",
          multiple: true,
          className: "m2z-gallery-modal__file-input",
          onChange: handleAddFiles
        }
      ),
      /* @__PURE__ */ jsx(
        "input",
        {
          ref: replaceInputRef,
          type: "file",
          accept: "image/*",
          multiple: true,
          className: "m2z-gallery-modal__file-input",
          onChange: handleReplaceFiles
        }
      )
    ] }),
    document.body
  );
}

// src/components/EditableImageGallery/gallery-utils.ts
var MIN_MARQUEE_ITEMS_PER_ROW = 12;
function splitMarqueeRows(items) {
  if (items.length === 0) return [[], []];
  const half = Math.ceil(items.length / 2);
  const row1 = items.slice(0, half);
  const row2 = items.slice(half);
  if (row2.length === 0) {
    return [row1, row1];
  }
  return [row1, row2];
}
function expandForMarquee(items, minItems = MIN_MARQUEE_ITEMS_PER_ROW) {
  if (items.length === 0) return items;
  const expanded = [];
  while (expanded.length < minItems) {
    expanded.push(...items);
  }
  return expanded;
}
function GalleryImage({ item }) {
  return /* @__PURE__ */ jsx(
    "img",
    {
      src: normalizeMediaUrl(item.src),
      alt: item.alt ?? "",
      className: "m2z-gallery-image",
      loading: "lazy",
      draggable: false
    }
  );
}
function buildCell(item, index, itemHeight, keyPrefix) {
  const cellWidth = Math.round(itemHeight * 1.75);
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: "m2z-gallery-cell",
      style: {
        height: `${itemHeight}px`,
        width: `${cellWidth}px`,
        minWidth: `${cellWidth}px`,
        maxWidth: `${cellWidth}px`
      },
      children: /* @__PURE__ */ jsx(GalleryImage, { item })
    },
    `${keyPrefix}-${index}-${item.src}`
  );
}
function buildMarqueeTrack(rowItems, itemHeight, gap, duration, direction, keyPrefix) {
  const expanded = expandForMarquee(rowItems);
  const copyA = expanded.map((item, index) => buildCell(item, index, itemHeight, `${keyPrefix}-a`));
  const copyB = expanded.map((item, index) => buildCell(item, index, itemHeight, `${keyPrefix}-b`));
  return /* @__PURE__ */ jsx("div", { className: "m2z-gallery-marquee m2z-gallery-marquee--animate", children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn(
        "m2z-gallery-marquee__track",
        direction === "right" && "m2z-gallery-marquee__track--reverse"
      ),
      style: {
        gap: `${gap}px`,
        animationDuration: `${duration}s`
      },
      children: [
        copyA,
        copyB
      ]
    }
  ) });
}
function EditableImageGallery({
  items,
  mode = "view",
  config: controlledConfig,
  onConfigChange,
  onItemsChange,
  onUpload,
  manageTitle = "Galeria de imagens",
  onRestoreDefaults,
  restoreDefaultsLabel,
  className
}) {
  const isEdit = mode === "edit";
  const canManage = isEdit && Boolean(onItemsChange);
  const [modalOpen, setModalOpen] = useState(false);
  const [internalConfig, setInternalConfig] = useState(
    controlledConfig ?? DEFAULT_IMAGE_GALLERY_CONFIG
  );
  const config = controlledConfig ?? internalConfig;
  const itemHeight = config.itemHeight ?? 80;
  const gap = config.gap ?? 16;
  const duration = config.marqueeDuration ?? 60;
  const mosaicColumns = config.mosaicColumns ?? 6;
  const visibleItems = useMemo(
    () => items.filter((item) => item.src?.trim()),
    [items]
  );
  const patchConfig = (patch) => {
    const next = { ...config, ...patch };
    if (onConfigChange) onConfigChange(next);
    else setInternalConfig(next);
  };
  const mosaicCells = useMemo(
    () => visibleItems.map(
      (item, index) => buildCell(item, index, itemHeight, "mosaic")
    ),
    [visibleItems, itemHeight]
  );
  const [row1Items, row2Items] = useMemo(
    () => splitMarqueeRows(visibleItems),
    [visibleItems]
  );
  let body;
  switch (config.layout) {
    case "mosaic":
      body = /* @__PURE__ */ jsx(
        "div",
        {
          className: "m2z-gallery-mosaic",
          style: {
            gap: `${gap}px`,
            gridTemplateColumns: `repeat(${mosaicColumns}, minmax(0, 1fr))`
          },
          children: mosaicCells
        }
      );
      break;
    case "marquee-single":
      body = buildMarqueeTrack(
        visibleItems,
        itemHeight,
        gap,
        duration,
        "left",
        "single"
      );
      break;
    case "marquee-rows":
    default:
      body = /* @__PURE__ */ jsxs("div", { className: "m2z-gallery-rows", style: { gap: `${gap * 2}px` }, children: [
        buildMarqueeTrack(row1Items, itemHeight, gap, duration, "left", "row1"),
        buildMarqueeTrack(row2Items, itemHeight, gap, duration, "right", "row2")
      ] });
      break;
  }
  return /* @__PURE__ */ jsxs("div", { className: cn("m2z-editable-gallery", canManage && "m2z-editable-gallery--manageable", className), children: [
    canManage ? /* @__PURE__ */ jsxs("div", { className: "m2z-editable-gallery__manage-bar", children: [
      /* @__PURE__ */ jsxs("span", { className: "m2z-editable-gallery__manage-label", children: [
        visibleItems.length,
        " imagens"
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: "m2z-editable-gallery__manage-btn",
          onClick: () => setModalOpen(true),
          children: "Gerenciar galeria"
        }
      )
    ] }) : null,
    body,
    canManage && onItemsChange ? /* @__PURE__ */ jsx(
      EditableImageGalleryManageModal,
      {
        open: modalOpen,
        title: manageTitle,
        items,
        config,
        onClose: () => setModalOpen(false),
        onItemsChange,
        onConfigPatch: patchConfig,
        onUpload,
        onRestoreDefaults,
        restoreDefaultsLabel
      }
    ) : null
  ] });
}
function EditableImageGalleryConfigPanel({
  open,
  config,
  anchorEl,
  onClose,
  onPatch
}) {
  const panelRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  useEffect(() => setMounted(true), []);
  useLayoutEffect(() => {
    if (!open || !anchorEl || !panelRef.current) return;
    const update = () => {
      const rect = anchorEl.getBoundingClientRect();
      const panel = panelRef.current;
      const panelW = panel.offsetWidth;
      const panelH = panel.offsetHeight;
      const pad = 10;
      let left = rect.right - panelW;
      left = Math.max(pad, Math.min(left, window.innerWidth - panelW - pad));
      const below = rect.bottom + 8;
      const above = rect.top - panelH - 8;
      const top = rect.bottom + panelH + 20 > window.innerHeight && rect.top > panelH + 20 ? above : below;
      setPosition({
        top: Math.max(pad, Math.min(top, window.innerHeight - panelH - pad)),
        left
      });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, anchorEl]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open || !mounted) return null;
  return createPortal(
    /* @__PURE__ */ jsxs(
      "div",
      {
        ref: panelRef,
        className: cn("m2z-editable-gallery-panel", M2Z_Z_CLASS.panel),
        style: { top: position.top, left: position.left },
        role: "dialog",
        "aria-label": "Configurar galeria de imagens",
        onMouseDown: (e) => e.stopPropagation(),
        children: [
          /* @__PURE__ */ jsxs("div", { className: "m2z-editable-gallery-panel__header", children: [
            /* @__PURE__ */ jsx("span", { className: "m2z-editable-gallery-panel__title", children: "Galeria" }),
            /* @__PURE__ */ jsx("button", { type: "button", className: "m2z-editable-gallery-panel__close", onClick: onClose, children: "\xD7" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "m2z-editable-gallery-panel__body", children: /* @__PURE__ */ jsx(GalleryLayoutForm, { config, onPatch }) })
        ]
      }
    ),
    document.body
  );
}

// src/components/EditableBrandLogo/brand-logo-types.ts
var BRAND_LOGO_ROLE_LABELS = {
  site: "Logo do site",
  "header-top": "Logo no topo",
  "header-scrolled": "Logo ao rolar",
  footer: "Logo do rodap\xE9"
};
var BRAND_LOGO_ROLE_HINTS = {
  site: "Usada no menu superior e no rodap\xE9. Formatos: PNG, JPG, SVG ou WebP.",
  "header-top": "Exibida no topo da p\xE1gina, antes de rolar.",
  "header-scrolled": "Exibida no menu ap\xF3s rolar a p\xE1gina.",
  footer: "Exibida no rodap\xE9 do site. Recomendado PNG branco ou SVG claro sobre fundo escuro."
};
var DEFAULT_BRAND_LOGO_CONFIG = {
  src: "",
  alt: "Logo",
  width: 128
};
var BRAND_LOGO_WIDTH_MIN = 72;
var BRAND_LOGO_WIDTH_MAX = 200;
function EditableBrandLogo({
  src,
  alt = "Logo",
  mode = "view",
  width = 128,
  displayWidth,
  className,
  imageClassName,
  onUpload,
  onConfigPatch,
  role = "site",
  active = true,
  suppressInlineActions = false
}) {
  const isEdit = mode === "edit" && Boolean(onUpload && onConfigPatch);
  const inputId = useId();
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelMounted, setPanelMounted] = useState(false);
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0 });
  const renderedWidth = displayWidth ?? width;
  useEffect(() => setPanelMounted(true), []);
  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") setPanelOpen(false);
    };
    const onPointerDown = (event) => {
      const target = event.target;
      if (rootRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      setPanelOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [panelOpen]);
  useEffect(() => {
    if (!panelOpen || !rootRef.current) return;
    const update = () => {
      const rect = rootRef.current.getBoundingClientRect();
      setPanelPos({
        top: rect.bottom + 8,
        left: Math.max(12, Math.min(rect.left, window.innerWidth - 280))
      });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [panelOpen]);
  const handleFile = useCallback(
    async (event) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file || !onUpload) return;
      const url = await onUpload(file);
      onConfigPatch?.({ src: url });
    },
    [onUpload, onConfigPatch]
  );
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: rootRef,
      className: cn(
        "m2z-brand-logo",
        isEdit && "m2z-brand-logo--edit",
        isEdit && !active && "m2z-brand-logo--inactive",
        className
      ),
      style: { width: renderedWidth, maxWidth: "100%" },
      children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: normalizeMediaUrl(src),
            alt,
            className: cn("m2z-brand-logo__img", imageClassName),
            draggable: false
          }
        ),
        isEdit && !suppressInlineActions ? /* @__PURE__ */ jsxs(
          "div",
          {
            className: "m2z-brand-logo__actions",
            onMouseDown: (e) => e.stopPropagation(),
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsx("label", { htmlFor: inputId, className: "m2z-brand-logo__upload", children: "Alterar logo" }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "m2z-brand-logo__config",
                  onClick: () => setPanelOpen((open) => !open),
                  "aria-expanded": panelOpen,
                  "aria-label": "Ajustar tamanho da logo",
                  children: "Tamanho"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: inputId,
                  type: "file",
                  accept: "image/*,.svg",
                  className: "m2z-sr-only",
                  onChange: handleFile
                }
              )
            ]
          }
        ) : null,
        isEdit && panelOpen && panelMounted ? createPortal(
          /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: cn("m2z-brand-logo-panel__backdrop", M2Z_Z_CLASS.panel),
                "aria-label": "Fechar",
                onClick: () => setPanelOpen(false)
              }
            ),
            /* @__PURE__ */ jsxs(
              "div",
              {
                ref: panelRef,
                className: cn("m2z-brand-logo-panel", M2Z_Z_CLASS.panel),
                style: { top: panelPos.top, left: panelPos.left },
                role: "dialog",
                "aria-label": "Ajustar logo",
                onMouseDown: (e) => e.stopPropagation(),
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "m2z-brand-logo-panel__header", children: [
                    /* @__PURE__ */ jsx("span", { className: "m2z-brand-logo-panel__title", children: BRAND_LOGO_ROLE_LABELS[role] }),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        className: "m2z-brand-logo-panel__close",
                        onClick: () => setPanelOpen(false),
                        "aria-label": "Fechar",
                        children: "\xD7"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "m2z-brand-logo-panel__body", children: [
                    /* @__PURE__ */ jsx("label", { htmlFor: inputId, className: "m2z-brand-logo-panel__upload", children: "Alterar imagem" }),
                    /* @__PURE__ */ jsxs("label", { className: "m2z-brand-logo-panel__label", children: [
                      "Largura (",
                      width,
                      "px)",
                      /* @__PURE__ */ jsx(
                        "input",
                        {
                          type: "range",
                          min: BRAND_LOGO_WIDTH_MIN,
                          max: BRAND_LOGO_WIDTH_MAX,
                          step: 4,
                          value: width,
                          onChange: (e) => onConfigPatch?.({ width: Number(e.target.value) }),
                          className: "m2z-brand-logo-panel__slider"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxs("label", { className: "m2z-brand-logo-panel__label", children: [
                      "Texto alternativo (acessibilidade)",
                      /* @__PURE__ */ jsx(
                        "input",
                        {
                          type: "text",
                          className: "m2z-brand-logo-panel__input",
                          value: alt,
                          onChange: (e) => onConfigPatch?.({ alt: e.target.value })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsx("p", { className: "m2z-brand-logo-panel__hint", children: BRAND_LOGO_ROLE_HINTS[role] })
                  ] })
                ]
              }
            )
          ] }),
          document.body
        ) : null
      ]
    }
  );
}
function compactWidth(width) {
  return Math.max(72, Math.round(width * 0.75));
}
function LogoEditSection({ title, logo, inputId, onUpload, onPatch }) {
  const handleFile = useCallback(
    async (event) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file || !onUpload) return;
      const url = await onUpload(file);
      onPatch?.({ src: url });
    },
    [onUpload, onPatch]
  );
  return /* @__PURE__ */ jsxs("div", { className: "m2z-brand-logo-switcher-panel__section", children: [
    /* @__PURE__ */ jsx("p", { className: "m2z-brand-logo-switcher-panel__section-title", children: title }),
    /* @__PURE__ */ jsx("label", { htmlFor: inputId, className: "m2z-brand-logo-switcher-panel__upload", children: "Alterar imagem" }),
    /* @__PURE__ */ jsx(
      "input",
      {
        id: inputId,
        type: "file",
        accept: "image/*,.svg",
        className: "m2z-sr-only",
        onChange: handleFile
      }
    ),
    /* @__PURE__ */ jsxs("label", { className: "m2z-brand-logo-switcher-panel__field", children: [
      "Largura (",
      logo.width ?? 128,
      "px)",
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "range",
          min: BRAND_LOGO_WIDTH_MIN,
          max: BRAND_LOGO_WIDTH_MAX,
          step: 4,
          value: logo.width ?? 128,
          onChange: (e) => onPatch?.({ width: Number(e.target.value) }),
          className: "m2z-brand-logo-switcher-panel__slider"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("label", { className: "m2z-brand-logo-switcher-panel__field", children: [
      "Texto alternativo",
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "text",
          className: "m2z-brand-logo-switcher-panel__input",
          value: logo.alt ?? "",
          onChange: (e) => onPatch?.({ alt: e.target.value })
        }
      )
    ] })
  ] });
}
function EditableBrandLogoSwitcher({
  dualLogo,
  isCompact,
  mode = "view",
  logo,
  logoScrolled,
  className,
  initialImageClassName,
  scrolledImageClassName,
  onUpload,
  onDualLogoChange,
  onLogoPatch,
  onLogoScrolledPatch
}) {
  const isEdit = mode === "edit" && Boolean(onUpload && onLogoPatch);
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelMounted, setPanelMounted] = useState(false);
  const [panelPos, setPanelPos] = useState({ top: 0, left: 0 });
  const panelId = useId();
  const topInputId = useId();
  const scrolledInputId = useId();
  const initialWidth = logo.width ?? 128;
  const scrolled = logoScrolled ?? logo;
  const scrolledWidth = scrolled.width ?? compactWidth(initialWidth);
  const showTopLogo = dualLogo ? !isCompact : true;
  const showScrolledLogo = dualLogo && isCompact;
  useEffect(() => setPanelMounted(true), []);
  useEffect(() => {
    if (!panelOpen || !rootRef.current) return;
    const update = () => {
      const rect = rootRef.current.getBoundingClientRect();
      setPanelPos({
        top: rect.bottom + 8,
        left: Math.max(12, Math.min(rect.left, window.innerWidth - 300))
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [panelOpen]);
  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") setPanelOpen(false);
    };
    const onPointerDown = (event) => {
      const target = event.target;
      if (rootRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      setPanelOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [panelOpen]);
  const logoBlock = dualLogo ? /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: cn(
          "m2z-brand-logo-switcher__layer",
          !showTopLogo && "m2z-brand-logo-switcher__layer--hidden"
        ),
        "aria-hidden": !showTopLogo,
        children: /* @__PURE__ */ jsx(
          EditableBrandLogo,
          {
            mode,
            src: logo.src,
            alt: logo.alt,
            width: initialWidth,
            displayWidth: isCompact ? compactWidth(initialWidth) : initialWidth,
            role: "header-top",
            suppressInlineActions: true,
            imageClassName: initialImageClassName,
            onUpload,
            onConfigPatch: onLogoPatch
          }
        )
      }
    ),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: cn(
          "m2z-brand-logo-switcher__layer",
          !showScrolledLogo && "m2z-brand-logo-switcher__layer--hidden"
        ),
        "aria-hidden": !showScrolledLogo,
        children: /* @__PURE__ */ jsx(
          EditableBrandLogo,
          {
            mode,
            src: scrolled.src,
            alt: scrolled.alt ?? logo.alt,
            width: scrolled.width ?? scrolledWidth,
            displayWidth: scrolled.width ?? scrolledWidth,
            role: "header-scrolled",
            suppressInlineActions: true,
            imageClassName: scrolledImageClassName,
            onUpload,
            onConfigPatch: onLogoScrolledPatch
          }
        )
      }
    )
  ] }) : /* @__PURE__ */ jsx(
    EditableBrandLogo,
    {
      mode,
      src: logo.src,
      alt: logo.alt,
      width: initialWidth,
      displayWidth: isCompact ? compactWidth(initialWidth) : initialWidth,
      role: "header-top",
      suppressInlineActions: true,
      imageClassName: isCompact ? scrolledImageClassName : initialImageClassName,
      onUpload,
      onConfigPatch: onLogoPatch
    }
  );
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: rootRef,
      className: cn(
        "m2z-brand-logo-switcher",
        dualLogo && "m2z-brand-logo-switcher--dual",
        isEdit && "m2z-brand-logo-switcher--edit",
        className
      ),
      children: [
        logoBlock,
        isEdit ? /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "m2z-brand-logo-switcher__edit-btn",
            onClick: (e) => {
              e.preventDefault();
              e.stopPropagation();
              setPanelOpen((open) => !open);
            },
            onMouseDown: (e) => e.stopPropagation(),
            "aria-expanded": panelOpen,
            "aria-controls": panelId,
            children: "Editar logo"
          }
        ) : null,
        isEdit && panelOpen && panelMounted ? createPortal(
          /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: cn(
                  "m2z-brand-logo-switcher-panel__backdrop",
                  M2Z_Z_CLASS.panel
                ),
                "aria-label": "Fechar",
                onClick: () => setPanelOpen(false)
              }
            ),
            /* @__PURE__ */ jsxs(
              "div",
              {
                ref: panelRef,
                id: panelId,
                className: cn(
                  "m2z-brand-logo-switcher-panel",
                  M2Z_Z_CLASS.modal
                ),
                style: { top: panelPos.top, left: panelPos.left },
                role: "dialog",
                "aria-label": "Editar logo",
                onMouseDown: (e) => e.stopPropagation(),
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "m2z-brand-logo-switcher-panel__header", children: [
                    /* @__PURE__ */ jsx("span", { className: "m2z-brand-logo-switcher-panel__title", children: "Logo do menu" }),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        className: "m2z-brand-logo-switcher-panel__close",
                        onClick: () => setPanelOpen(false),
                        "aria-label": "Fechar",
                        children: "\xD7"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "m2z-brand-logo-switcher-panel__body", children: [
                    onDualLogoChange ? /* @__PURE__ */ jsxs("label", { className: "m2z-brand-logo-switcher-panel__toggle", children: [
                      /* @__PURE__ */ jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: dualLogo,
                          onChange: (e) => onDualLogoChange(e.target.checked)
                        }
                      ),
                      "Usar duas logos (topo e ao rolar)"
                    ] }) : null,
                    /* @__PURE__ */ jsx(
                      LogoEditSection,
                      {
                        title: dualLogo ? BRAND_LOGO_ROLE_LABELS["header-top"] : "Imagem da logo",
                        logo,
                        inputId: topInputId,
                        onUpload,
                        onPatch: onLogoPatch
                      }
                    ),
                    dualLogo ? /* @__PURE__ */ jsx(
                      LogoEditSection,
                      {
                        title: BRAND_LOGO_ROLE_LABELS["header-scrolled"],
                        logo: scrolled,
                        inputId: scrolledInputId,
                        onUpload,
                        onPatch: onLogoScrolledPatch
                      }
                    ) : null
                  ] })
                ]
              }
            )
          ] }),
          document.body
        ) : null
      ]
    }
  );
}

export { BRAND_LOGO_ROLE_HINTS, BRAND_LOGO_ROLE_LABELS, BRAND_LOGO_WIDTH_MAX, BRAND_LOGO_WIDTH_MIN, BUTTON_ICON_PRESETS, ColorPickerField, DEFAULT_BRAND_LOGO_CONFIG, DEFAULT_IMAGE_GALLERY_CONFIG, DEFAULT_SECTION_ICON_ID, EMPTY_EDITABLE_LIST_ITEM, EditableBrandLogo, EditableBrandLogoSwitcher, EditableButton, EditableButtonConfigPanel, EditableForm, EditableHeroBanner, EditableImage, EditableImageGallery, EditableImageGalleryConfigPanel, EditableImageGalleryManageModal, EditableItemList, EditableSection, EditableText, EditorToastProvider, HERO_OVERLAY_LABELS, HERO_OVERLAY_VARIANTS, IMAGE_GALLERY_LAYOUT_LABELS, M2ZEditor, M2Z_HERO_LAYER, M2Z_HERO_LAYER_CLASS, M2Z_Z, M2Z_Z_CLASS, ResizableTextBlock, SECTION_BACKGROUND_LABELS, SECTION_ICON_PRESETS, SESSION_EXPIRED_MESSAGE, SectionIconPicker, SessionExpiredError, addEditableListItem, buildFormSubmission, canNavigateViaHref, createDefaultSectionBackground, createImageUploadHandler, createM2ZEditorExtensions, findSectionIconPreset, handleButtonNavigate, iconIdFromGlyph, isSessionExpiredError, isSessionExpiredMessage, normalizeMediaUrl, patchEditableListItem, removeEditableListItem, resolveButtonData, resolveSectionIconGlyph, uploadOptimizedImage, useEditorToast, useEditorToastOptional, validateFormValues };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map