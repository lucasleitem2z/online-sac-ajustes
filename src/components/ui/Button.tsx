"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "outline-white" | "ghost";
  size?: "sm" | "md" | "lg";
  tracking?: {
    event: string;
    category: string;
    label: string;
  };
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", tracking, children, ...props }, ref) => {
    
    const variants = {
      primary: "bg-primary text-white hover:bg-primary-hover shadow-lg shadow-orange-900/20 border border-transparent",
      secondary: "bg-secondary text-white hover:bg-secondary-dark shadow-md border border-transparent",
      outline: "bg-transparent border-2 border-secondary text-secondary hover:bg-secondary/5",
      // Variante específica para o Hero (Fundo azul)
      "outline-white": "bg-white/10 border border-white/30 text-white hover:bg-white/20 backdrop-blur-sm",
      ghost: "bg-transparent text-text-muted hover:text-primary hover:bg-gray-100",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg font-bold", // Botão grande do Hero
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-all focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 gap-2 cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        data-nt-ut-event={tracking?.event}
        data-nt-ut-category={tracking?.category}
        data-nt-ut-label={tracking?.label}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";