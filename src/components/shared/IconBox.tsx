"use client";

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type IconBoxVariant = "primary" | "secondary" | "on-dark" | "soft";
type IconBoxSize = "sm" | "md" | "lg";

const VARIANTS: Record<IconBoxVariant, string> = {
  primary:
    "bg-primary/12 text-primary border border-primary/15 group-hover:bg-primary group-hover:text-white group-hover:border-primary",
  secondary:
    "bg-secondary/10 text-secondary border border-secondary/15 group-hover:bg-secondary group-hover:text-white group-hover:border-secondary",
  "on-dark":
    "bg-white/12 text-white border border-white/20 group-hover:bg-primary group-hover:border-primary group-hover:text-white",
  soft: "bg-surface text-secondary border border-border group-hover:bg-secondary group-hover:text-white group-hover:border-secondary",
};

const SIZES: Record<IconBoxSize, { box: string; icon: number; stroke: number }> = {
  sm: { box: "w-10 h-10 rounded-xl", icon: 20, stroke: 2.25 },
  md: { box: "w-12 h-12 rounded-2xl", icon: 24, stroke: 2 },
  lg: { box: "w-14 h-14 rounded-2xl", icon: 28, stroke: 1.75 },
};

interface IconBoxProps {
  icon: LucideIcon;
  variant?: IconBoxVariant;
  size?: IconBoxSize;
  className?: string;
  iconClassName?: string;
}

export function IconBox({
  icon: Icon,
  variant = "primary",
  size = "md",
  className,
  iconClassName,
}: IconBoxProps) {
  const s = SIZES[size];
  return (
    <div
      className={cn(
        "flex items-center justify-center shrink-0 transition-all duration-300",
        s.box,
        VARIANTS[variant],
        className
      )}
    >
      <Icon size={s.icon} strokeWidth={s.stroke} className={iconClassName} />
    </div>
  );
}
