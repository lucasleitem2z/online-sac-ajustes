import type { SectionBackgroundConfig } from "@agencia/m2z-control";
import type { PageSlug } from "@/lib/snapshots/defaults";

export const SECTION_BG = {
  gray50: "#f9fafb",
  white: "#ffffff",
  secondary: "#052dd1",
} as const;

function solid(color: string): SectionBackgroundConfig {
  return {
    kind: "solid",
    color,
    color2: "#e8e8ed",
    gradientDirection: "to-bottom",
    imageUrl: "",
    imageParallax: false,
    iconId: "diamond",
    iconGlyph: "◆",
    iconCount: 24,
    iconOpacity: 0.12,
    iconColor: "#1d1d1f",
    iconEffect: "scroll",
  };
}

export const HOME_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  painPoints: solid(SECTION_BG.gray50),
  solution: solid(SECTION_BG.white),
  services: solid(SECTION_BG.gray50),
  clients: solid(SECTION_BG.white),
  features: solid(SECTION_BG.secondary),
  infrastructure: solid(SECTION_BG.white),
  faleExperience: solid(SECTION_BG.gray50),
  contact: solid(SECTION_BG.white),
};

export const SAC_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  painPoints: solid(SECTION_BG.gray50),
  solution: solid(SECTION_BG.white),
  features: solid(SECTION_BG.secondary),
  clients: solid(SECTION_BG.white),
  whatsapp: solid(SECTION_BG.white),
  testimonials: solid(SECTION_BG.gray50),
  faleExperience: solid(SECTION_BG.gray50),
  benefits: solid(SECTION_BG.white),
  contact: solid(SECTION_BG.secondary),
};

export const LOGISTICA_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  painPoints: solid(SECTION_BG.gray50),
  solution: solid(SECTION_BG.white),
  features: solid(SECTION_BG.secondary),
  clients: solid(SECTION_BG.white),
  storage: solid(SECTION_BG.gray50),
  lab: solid(SECTION_BG.white),
  testimonials: solid(SECTION_BG.gray50),
  contact: solid(SECTION_BG.secondary),
};

export const PROMO_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  painPoints: solid(SECTION_BG.gray50),
  solution: solid(SECTION_BG.white),
  features: solid(SECTION_BG.secondary),
  clients: solid(SECTION_BG.white),
  benefits: solid(SECTION_BG.white),
  testimonials: solid(SECTION_BG.gray50),
  contact: solid(SECTION_BG.secondary),
};

export const SOLUCOES_GERAIS_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  painPoints: solid(SECTION_BG.gray50),
  solution: solid(SECTION_BG.white),
  clients: solid(SECTION_BG.white),
  services: solid(SECTION_BG.gray50),
  features: solid(SECTION_BG.secondary),
  infrastructure: solid(SECTION_BG.white),
  testimonials: solid(SECTION_BG.gray50),
  contact: solid(SECTION_BG.secondary),
};

export const QUEM_SOMOS_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  about: solid(SECTION_BG.white),
  mvv: solid(SECTION_BG.gray50),
  infrastructure: solid(SECTION_BG.white),
};

export const DIFERENCIAIS_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  list: solid(SECTION_BG.white),
};

export const CONTATO_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  form: solid(SECTION_BG.white),
};

export const TRABALHE_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  form: solid(SECTION_BG.white),
};

export const POLITICA_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  content: solid(SECTION_BG.white),
};

export const SOLUCOES_PAGE_SECTION_BACKGROUNDS: Record<string, SectionBackgroundConfig> = {
  "items-0": solid(SECTION_BG.white),
  "items-1": solid(SECTION_BG.gray50),
  "items-2": solid(SECTION_BG.white),
};

export function getSectionBackgroundsForSlug(
  slug: PageSlug,
): Record<string, SectionBackgroundConfig> {
  switch (slug) {
    case "home":
      return HOME_SECTION_BACKGROUNDS;
    case "sac":
      return SAC_SECTION_BACKGROUNDS;
    case "logistica-reversa":
      return LOGISTICA_SECTION_BACKGROUNDS;
    case "logistica-promocional":
      return PROMO_SECTION_BACKGROUNDS;
    case "solucoes-gerais":
      return SOLUCOES_GERAIS_SECTION_BACKGROUNDS;
    case "solucoes":
      return SOLUCOES_PAGE_SECTION_BACKGROUNDS;
    case "quem-somos":
      return QUEM_SOMOS_SECTION_BACKGROUNDS;
    case "diferenciais":
      return DIFERENCIAIS_SECTION_BACKGROUNDS;
    case "contato":
      return CONTATO_SECTION_BACKGROUNDS;
    case "trabalhe-conosco":
      return TRABALHE_SECTION_BACKGROUNDS;
    case "politica-de-privacidade":
    case "politica-de-cokies":
      return POLITICA_SECTION_BACKGROUNDS;
    default:
      return {};
  }
}
