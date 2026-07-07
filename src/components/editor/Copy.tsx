"use client";

import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useM2ZControl, useM2ZEditMode } from "@/lib/m2z";
import { usePageContextOptional } from "@/context/PageContext";
import { getAtPathSimple } from "@/lib/snapshots/path";
import { ViewHtml } from "@/components/editor/ViewHtml";
import { cn } from "@/lib/cn";

interface CopyProps {
  path: string;
  className?: string;
  viewClassName?: string;
  /** Valor fallback quando fora do PageProvider */
  fallback?: string;
}

function CopyEdit({ path, className, viewClassName, fallback = "" }: CopyProps) {
  const { EditableText } = useM2ZControl();
  const mode = useM2ZEditMode();
  const ctx = usePageContextOptional();
  const content = ctx ? getAtPathSimple(ctx.state, path) : fallback;

  return (
    <EditableText
      mode={mode}
      content={content || fallback}
      onChange={(html) => ctx?.setField(path, html)}
      className={cn(viewClassName, className)}
    />
  );
}

/** Texto editável por path no snapshot da página. */
export function Copy({ path, className, viewClassName, fallback = "" }: CopyProps) {
  const editSession = useEditSessionActive();
  const ctx = usePageContextOptional();
  const content = ctx ? getAtPathSimple(ctx.state, path) : fallback;

  if (!editSession) {
    return (
      <ViewHtml
        content={content || fallback}
        className={cn(viewClassName, className)}
      />
    );
  }

  return (
    <CopyEdit
      path={path}
      className={className}
      viewClassName={viewClassName}
      fallback={fallback}
    />
  );
}
