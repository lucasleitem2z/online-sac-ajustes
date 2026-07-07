"use client";

import type { LucideIcon } from "lucide-react";
import { Copy } from "@/components/editor/Copy";
import { cn } from "@/lib/cn";

interface SectionBadgeProps {
  path: string;
  fallback: string;
  icon?: LucideIcon;
  className?: string;
}

export function SectionBadge({ path, fallback, icon: Icon, className }: SectionBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary",
        className,
      )}
    >
      {Icon ? <Icon className="h-5 w-5 shrink-0" aria-hidden /> : null}
      <Copy
        path={path}
        fallback={fallback}
        viewClassName="inline text-primary text-sm font-bold uppercase tracking-widest"
      />
    </div>
  );
}
