import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const LAYOUT = {
  // Container centralizado igual da referência
  container: "container mx-auto px-4 md:px-6 lg:px-8 max-w-[1280px]",
  
  // Paddings padrões
  sectionPadding: "py-16 md:py-24",
  
  // Estilos de texto padrão
  sectionTitle: "text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-text-main text-center mb-6",
  sectionSubtitle: "text-lg md:text-xl text-text-muted text-center max-w-3xl mx-auto mb-12 leading-relaxed"
};