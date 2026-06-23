"use client";

import { useCallback, useMemo } from "react";
import type { HeroContentAlign, HeroOverlayVariant } from "@agencia/m2z-control";
import { useM2ZControl, useM2ZDashboard, useM2ZEditMode } from "@/lib/m2z";
import { usePageContext } from "@/context/PageContext";
import {
  mergeHeroBanner,
  type HeroBannerConfig,
} from "@/lib/snapshots/hero-banner";
import { m2zConfig } from "@/lib/m2z-config";
import { unwrapUrl } from "@/lib/html";

export function useHeroBanner(defaults: HeroBannerConfig) {
  const { createImageUploadHandler } = useM2ZControl();
  const { getStoredToken } = useM2ZDashboard();
  const mode = useM2ZEditMode();
  const { state, update } = usePageContext();

  const hero = useMemo(
    () => mergeHeroBanner(state.hero as Record<string, unknown> | undefined, defaults),
    [state.hero, defaults],
  );

  const patchHero = useCallback(
    (patch: Record<string, unknown>) => {
      const current = (state.hero ?? {}) as Record<string, unknown>;
      update({ hero: { ...current, ...patch } });
    },
    [state.hero, update],
  );

  const uploadHandler = useMemo(
    () =>
      createImageUploadHandler({
        apiBaseUrl: m2zConfig.baseUrl,
        siteId: m2zConfig.siteId,
        getToken: getStoredToken,
      }),
    [createImageUploadHandler, getStoredToken],
  );

  const onBackgroundChange = useCallback(
    async (url: string) => {
      if (url.startsWith("blob:")) {
        const res = await fetch(url);
        const blob = await res.blob();
        const file = new File([blob], "hero.webp", { type: blob.type });
        const uploaded = await uploadHandler(file);
        patchHero({ backgroundImage: uploaded });
        return;
      }
      patchHero({ backgroundImage: url });
    },
    [patchHero, uploadHandler],
  );

  const bannerProps = {
    mode,
    backgroundImage: unwrapUrl(hero.backgroundImage) || defaults.backgroundImage,
    overlayVariant: hero.overlayVariant,
    overlayColor: hero.overlayColor,
    overlayColor2: hero.overlayColor2,
    overlayOpacity: hero.overlayOpacity,
    overlayColorsInverted: hero.overlayColorsInverted,
    backgroundPositionX: hero.posX,
    backgroundPositionY: hero.posY,
    backgroundScale: hero.scale,
    contentAlign: hero.contentAlign,
    contentMaxWidthCh: hero.contentMaxWidthCh,
    contentClassName: hero.contentClassName ?? defaults.contentClassName,
    onBackgroundChange,
    onOverlayVariantChange: (v: HeroOverlayVariant) => patchHero({ overlayVariant: v }),
    onOverlayColorChange: (v: string) => patchHero({ overlayColor: v }),
    onOverlayColor2Change: (v: string) => patchHero({ overlayColor2: v }),
    onOverlayOpacityChange: (v: number) => patchHero({ overlayOpacity: v }),
    onOverlayColorsInvertedChange: (v: boolean) => patchHero({ overlayColorsInverted: v }),
    onBackgroundPositionXChange: (v: number) => patchHero({ posX: v }),
    onBackgroundPositionChange: (v: number) => patchHero({ posY: v }),
    onBackgroundScaleChange: (v: number) => patchHero({ scale: v }),
    onContentAlignChange: (v: HeroContentAlign) => patchHero({ contentAlign: v }),
    ...(hero.contentMaxWidthCh > 0
      ? { onContentMaxWidthChChange: (v: number) => patchHero({ contentMaxWidthCh: v }) }
      : {}),
  };

  return { mode, hero, patchHero, bannerProps };
}
