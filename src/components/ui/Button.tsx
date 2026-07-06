"use client";

import React from "react";
import Link from "next/link";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "outline-white" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  tracking?: {
    event: string;
    category: string;
    label: string;
  };
}

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:") || href.startsWith("tel:");
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", tracking, href, target, children, ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/20 border border-transparent",
      secondary: "bg-secondary text-white hover:bg-secondary-dark shadow-md border border-transparent",
      outline: "bg-transparent border-2 border-secondary text-secondary hover:bg-secondary/5",
      "outline-white": "bg-white/10 border border-white/30 text-white hover:bg-white/20 backdrop-blur-sm",
      ghost: "bg-transparent text-text-muted hover:text-primary hover:bg-surface",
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
      className
    );

    const trackingProps = tracking
      ? {
          "data-nt-ut-event": tracking.event,
          "data-nt-ut-category": tracking.category,
          "data-nt-ut-label": tracking.label,
        }
      : {};

    const animationProps = {
      whileHover: { scale: 1.02 },
      whileTap: { scale: 0.98 },
    };

    if (href) {
      if (isExternalHref(href)) {
        return (
          <motion.a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            target={target ?? "_blank"}
            rel={target === "_self" ? undefined : "noopener noreferrer"}
            className={styles}
            {...animationProps}
            {...trackingProps}
            {...(props as React.ComponentProps<typeof motion.a>)}
          >
            {children}
          </motion.a>
        );
      }

      return (
        <MotionLink
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target={target}
          className={styles}
          {...animationProps}
          {...trackingProps}
          {...(props as React.ComponentProps<typeof MotionLink>)}
        >
          {children}
        </MotionLink>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={styles}
        {...animationProps}
        {...trackingProps}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";