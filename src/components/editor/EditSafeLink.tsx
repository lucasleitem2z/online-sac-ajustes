"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useEditAwareMode } from "@/lib/m2z/edit-mode";
import { cn } from "@/lib/cn";

type EditSafeLinkProps = ComponentProps<typeof Link>;

/** Em mode=edit não navega — mantém o layout do link para edição. */
export function EditSafeLink({
  href,
  className,
  children,
  onClick,
  ...props
}: EditSafeLinkProps) {
  const editSession = useEditSessionActive();
  const mode = useEditAwareMode();

  if (editSession && mode === "edit") {
    return (
      <span
        className={cn(className, "cursor-text")}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        {children}
      </span>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick} {...props}>
      {children}
    </Link>
  );
}

type EditSafeAnchorProps = ComponentProps<"a">;

export function EditSafeAnchor({ href, className, children, onClick, ...props }: EditSafeAnchorProps) {
  const editSession = useEditSessionActive();
  const mode = useEditAwareMode();

  if (editSession && mode === "edit") {
    return (
      <span
        className={cn(className, "cursor-text")}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
        }}
      >
        {children}
      </span>
    );
  }

  return (
    <a href={href} className={className} onClick={onClick} {...props}>
      {children}
    </a>
  );
}
