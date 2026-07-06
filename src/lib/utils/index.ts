import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Garante ponto final em títulos e textos (exceto se já terminar com . ! ? ou :) */
export function ensurePeriod(text: string | undefined | null): string {
  if (!text) return "";
  const trimmed = text.trim();
  if (!trimmed || /[.!?…:]$/.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

export const formatSectionTitle = ensurePeriod;

export const BRAND = {
  name: "On Line SAC",
  phone: "(11) 4196-7777",
  phoneTel: "+551141967777",
  email: "comercial01@onlinesac.com.br",
  recruitmentEmail: "recrutamento@onlinesac.com.br",
  address: "Av. Tamboré, 865 - Tamboré - Barueri/SP | CEP: 06460-000",
} as const;

export const LAYOUT = {
  container: "container mx-auto px-4 md:px-6 lg:px-8 max-w-[1280px]",
  sectionPadding: "py-16 md:py-24",
  sectionTitle:
    "text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-text-main text-center mb-6",
  sectionSubtitle:
    "text-lg md:text-xl text-text-muted text-center max-w-3xl mx-auto mb-12 leading-relaxed",
  formLabel: "block text-sm font-medium text-text-main mb-1.5",
  formInput:
    "w-full bg-white border border-border rounded-lg p-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-text-main placeholder:text-text-muted/60",
};
