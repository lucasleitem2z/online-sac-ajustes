import type { HeroContentAlign, HeroOverlayVariant } from "@agencia/m2z-control";
import { LAYOUT } from "@/lib/utils";

export interface HeroBannerConfig {
  backgroundImage: string;
  overlayVariant: HeroOverlayVariant;
  overlayColor: string;
  overlayColor2: string;
  overlayOpacity: number;
  overlayColorsInverted: boolean;
  posX: number;
  posY: number;
  scale: number;
  contentAlign: HeroContentAlign;
  contentMaxWidthCh: number;
  contentClassName?: string;
}

/** LP: gradiente lateral azul (secondary) */
export const DEFAULT_LP_HERO_BANNER: HeroBannerConfig = {
  backgroundImage: "/images/banner/banner.jpg",
  overlayVariant: "gradient-left",
  overlayColor: "#003366",
  overlayColor2: "#001a33",
  overlayOpacity: 0.78,
  overlayColorsInverted: false,
  posX: 50,
  posY: 50,
  scale: 1,
  contentAlign: "center",
  contentMaxWidthCh: 0,
  contentClassName: LAYOUT.container,
};
export const DEFAULT_HOME_HERO_BANNER: HeroBannerConfig = {
  backgroundImage: "/images/banner/banner.jpg",
  overlayVariant: "duo-diagonal",
  overlayColor: "#003366",
  overlayColor2: "#001a33",
  overlayOpacity: 0.55,
  overlayColorsInverted: false,
  posX: 50,
  posY: 45,
  scale: 1,
  contentAlign: "center",
  contentMaxWidthCh: 0,
  contentClassName: LAYOUT.container,
};

/** Páginas internas: fundo sólido/gradiente sem foto */
export const DEFAULT_INTERNAL_HERO_BANNER: HeroBannerConfig = {
  backgroundImage: "",
  overlayVariant: "solid",
  overlayColor: "#003366",
  overlayColor2: "#001a33",
  overlayOpacity: 1,
  overlayColorsInverted: false,
  posX: 50,
  posY: 50,
  scale: 1,
  contentAlign: "center",
  contentMaxWidthCh: 0,
  contentClassName: LAYOUT.container,
};

export function mergeHeroBanner(
  hero: Record<string, unknown> | undefined,
  defaults: HeroBannerConfig,
): HeroBannerConfig & Record<string, unknown> {
  const h = hero ?? {};
  const align = h.contentAlign;
  return {
    ...defaults,
    ...h,
    backgroundImage:
      typeof h.backgroundImage === "string" && h.backgroundImage
        ? h.backgroundImage
        : defaults.backgroundImage,
    overlayVariant:
      typeof h.overlayVariant === "string" && !h.overlayVariant.startsWith("<")
        ? (h.overlayVariant as HeroOverlayVariant)
        : defaults.overlayVariant,
    overlayColor:
      typeof h.overlayColor === "string" ? h.overlayColor : defaults.overlayColor,
    overlayColor2:
      typeof h.overlayColor2 === "string" ? h.overlayColor2 : defaults.overlayColor2,
    overlayOpacity:
      typeof h.overlayOpacity === "number" ? h.overlayOpacity : defaults.overlayOpacity,
    overlayColorsInverted:
      typeof h.overlayColorsInverted === "boolean"
        ? h.overlayColorsInverted
        : defaults.overlayColorsInverted,
    posX: typeof h.posX === "number" ? h.posX : defaults.posX,
    posY: typeof h.posY === "number" ? h.posY : defaults.posY,
    scale: typeof h.scale === "number" ? h.scale : defaults.scale,
    contentAlign:
      align === "left" || align === "center" || align === "right"
        ? align
        : defaults.contentAlign,
    contentMaxWidthCh:
      defaults.contentMaxWidthCh === 0
        ? 0
        : typeof h.contentMaxWidthCh === "number"
          ? h.contentMaxWidthCh
          : defaults.contentMaxWidthCh,
    contentClassName: defaults.contentClassName,
  };
}
