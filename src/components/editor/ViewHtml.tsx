import { cn } from "@/lib/cn";

const SINGLE_PARAGRAPH_RE = /^<p(?:\s[^>]*)?>([\s\S]*)<\/p>$/i;

/** HTML estático do snapshot — paridade com M2ZEditor view (sem Tiptap). */
export function ViewHtml({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  const trimmed = (content || "<p></p>").trim();
  const singleParagraph = SINGLE_PARAGRAPH_RE.exec(trimmed);
  const isInline = /\binline(?:-|\b)/.test(className ?? "");
  const rootClass = cn("m2z-editor-root", !isInline && "block", className);

  if (singleParagraph && !/<\s*p[\s>]/i.test(singleParagraph[1])) {
    return (
      <span
        className={rootClass}
        dangerouslySetInnerHTML={{ __html: singleParagraph[1] }}
      />
    );
  }

  return (
    <div className={rootClass} dangerouslySetInnerHTML={{ __html: trimmed }} />
  );
}
