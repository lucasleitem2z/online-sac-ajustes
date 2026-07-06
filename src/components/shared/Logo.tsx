"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** dark = cores originais | light = monocromático branco (uso restrito) */
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
}

const SIZES = {
  sm: { width: 120, height: 38, className: "w-20 md:w-24" },
  md: { width: 140, height: 45, className: "w-28 md:w-32" },
  lg: { width: 160, height: 50, className: "w-32 md:w-40" },
};

export function Logo({ variant = "dark", size = "md", href = "/", className }: LogoProps) {
  const { width, height, className: sizeClass } = SIZES[size];

  const image = (
    <Image
      width={width}
      height={height}
      src="/images/logo-online-sac.svg"
      alt="On Line SAC"
      priority={size === "lg"}
      className={cn(
        "object-contain transition-all duration-300 ease-in-out",
        sizeClass,
        variant === "light" && "brightness-0 invert",
        className
      )}
    />
  );

  if (!href) return image;

  return (
    <Link href={href} className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-lg">
      {image}
    </Link>
  );
}

/** Logo em fundo branco sólido — máximo contraste sobre áreas azuis */
export function LogoBadge({
  size = "md",
  href = "/",
  className,
}: {
  size?: LogoProps["size"];
  href?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center bg-white rounded-2xl",
        "shadow-[0_8px_32px_-8px_rgba(0,0,0,0.35)] ring-1 ring-white/80",
        size === "sm" && "px-3 py-2",
        size === "md" && "px-5 py-3",
        size === "lg" && "px-7 py-4",
        className
      )}
    >
      <Logo variant="dark" size={size} href={href} />
    </div>
  );
}
