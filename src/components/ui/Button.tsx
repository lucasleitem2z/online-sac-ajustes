"use client";

import React from "react";
import Link from "next/link";
import { motion, HTMLMotionProps } from "framer-motion";
import { useEditAwareMode } from "@/lib/m2z/edit-mode";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

interface ButtonProps extends Omit<HTMLMotionProps<"div">, "type"> {
  variant?: "primary" | "secondary" | "outline" | "outline-white" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  style?: React.CSSProperties;
  tracking?: {
    event: string;
    category: string;
    label: string;
  };
}

export const Button = React.forwardRef<HTMLDivElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      tracking,
      href,
      type = "button",
      disabled,
      onClick,
      children,
      ...props
    },
    ref,
  ) => {
    const mode = useEditAwareMode();
    const isEdit = mode === "edit";

    const variants = {
      primary: "bg-primary text-white hover:bg-primary-hover shadow-lg shadow-orange-900/20 border border-transparent",
      secondary: "bg-secondary text-white hover:bg-secondary-dark shadow-md border border-transparent",
      outline: "bg-transparent border-2 border-secondary text-secondary hover:bg-secondary/5",
      "outline-white": "bg-white/10 border border-white/30 text-white hover:bg-white/20 backdrop-blur-sm",
      ghost: "bg-transparent text-text-muted hover:text-primary hover:bg-gray-100",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg font-bold",
    };

    const styles = cn(
      "inline-flex items-center justify-center rounded-full font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 gap-2 cursor-pointer",
      variants[variant],
      sizes[size],
      disabled && "pointer-events-none opacity-50",
      className,
    );

    const trackingProps = tracking
      ? {
          "data-nt-ut-event": tracking.event,
          "data-nt-ut-category": tracking.category,
          "data-nt-ut-label": tracking.label,
        }
      : {};

    const animationProps = disabled
      ? {}
      : {
          whileHover: { scale: 1.02 },
          whileTap: { scale: 0.98 },
        };

    if (href && !isEdit) {
      return (
        <MotionLink
          href={href}
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={styles}
          {...animationProps}
          {...trackingProps}
          {...(props as React.ComponentProps<typeof MotionLink>)}
        >
          {children}
        </MotionLink>
      );
    }

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
      if (disabled) return;
      if (isEdit) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      if (type === "submit") {
        const form = event.currentTarget.closest("form");
        if (form) {
          event.preventDefault();
          form.requestSubmit();
          return;
        }
      }

      onClick?.(event);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.currentTarget.click();
      }
    };

    return (
      <motion.div
        ref={ref as React.Ref<HTMLDivElement>}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        className={styles}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        {...animationProps}
        {...trackingProps}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);
Button.displayName = "Button";
