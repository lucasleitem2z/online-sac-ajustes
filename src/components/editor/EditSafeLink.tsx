"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useM2ZEditMode } from "@agencia/m2z-dashboard";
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
  const mode = useM2ZEditMode();

  if (mode === "edit") {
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
  const mode = useM2ZEditMode();

  if (mode === "edit") {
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
