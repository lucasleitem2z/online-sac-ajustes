"use client";

import { EditableText } from "@agencia/m2z-control";
import { useM2ZEditMode } from "@agencia/m2z-dashboard";
import { usePageContextOptional } from "@/context/PageContext";
import { getAtPathSimple } from "@/lib/snapshots/path";
import { cn } from "@/lib/cn";

interface CopyProps {
  path: string;
  className?: string;
  viewClassName?: string;
  /** Valor fallback quando fora do PageProvider */
  fallback?: string;
}

/** Texto editável por path no snapshot da página. */
export function Copy({ path, className, viewClassName, fallback = "" }: CopyProps) {
  const mode = useM2ZEditMode();
  const ctx = usePageContextOptional();

  const content = ctx ? getAtPathSimple(ctx.state, path) : fallback;

  const onChange = (html: string) => {
    ctx?.setField(path, html);
  };

  return (
    <EditableText
      mode={mode}
      content={content || fallback}
      onChange={onChange}
      className={cn(viewClassName, className)}
    />
  );
}
