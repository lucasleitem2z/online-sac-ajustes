"use client";

import { useCallback, useMemo } from "react";
import type { BrandLogoConfig } from "@agencia/m2z-control";
import { useEditMode, useM2ZControl, useM2ZDashboard } from "@/lib/m2z";
import { usePageContext } from "@/context/PageContext";
import { fromHtml, unwrapUrl } from "@/lib/html";
import { m2zConfig } from "@/lib/m2z-config";
import { parseBooleanFlag } from "@/lib/parse-boolean-flag";
import { cn } from "@/lib/utils";

const DEFAULT_LOGO: BrandLogoConfig = {
  src: "/images/logo-online-sac.svg",
  alt: "Online Sac",
  width: 128,
};

const DEFAULT_LOGO_SCROLLED: BrandLogoConfig = {
  src: "/images/logo-online-sac.svg",
  alt: "Online Sac",
  width: 96,
};

function resolveLogo(
  raw: Partial<BrandLogoConfig> | undefined,
  fallback: BrandLogoConfig,
): BrandLogoConfig {
  return {
    ...fallback,
    ...raw,
    src: unwrapUrl(raw?.src ?? "") || fallback.src,
    alt: raw?.alt ? fromHtml(String(raw.alt)) : fallback.alt,
    width: typeof raw?.width === "number" ? raw.width : fallback.width,
  };
}

type HeaderBrandLogoProps = {
  isCompact: boolean;
};

export function HeaderBrandLogo({ isCompact }: HeaderBrandLogoProps) {
  const { EditableBrandLogoSwitcher, createImageUploadHandler } = useM2ZControl();
  const { getStoredToken } = useM2ZDashboard();
  const { mode } = useEditMode();
  const { state, update } = usePageContext();
  const dualLogo = parseBooleanFlag(state.logoDual);

  const logo = useMemo(
    () => resolveLogo(state.logo as Partial<BrandLogoConfig>, DEFAULT_LOGO),
    [state.logo],
  );
  const logoScrolled = useMemo(
    () => resolveLogo(state.logoScrolled as Partial<BrandLogoConfig>, DEFAULT_LOGO_SCROLLED),
    [state.logoScrolled],
  );

  const patchLogo = useCallback(
    (patch: Partial<BrandLogoConfig>) => update({ logo: { ...logo, ...patch } }),
    [logo, update],
  );

  const patchLogoScrolled = useCallback(
    (patch: Partial<BrandLogoConfig>) =>
      update({ logoScrolled: { ...logoScrolled, ...patch } }),
    [logoScrolled, update],
  );

  const patchDualLogo = useCallback(
    (next: boolean) => update({ logoDual: next }),
    [update],
  );

  const onUpload = useMemo(
    () =>
      createImageUploadHandler({
        apiBaseUrl: m2zConfig.baseUrl,
        siteId: m2zConfig.siteId,
        getToken: getStoredToken,
      }),
    [createImageUploadHandler, getStoredToken],
  );

  return (
    <EditableBrandLogoSwitcher
      mode={mode}
      dualLogo={dualLogo}
      isCompact={isCompact}
      logo={logo}
      logoScrolled={logoScrolled}
      onUpload={onUpload}
      onDualLogoChange={patchDualLogo}
      onLogoPatch={patchLogo}
      onLogoScrolledPatch={patchLogoScrolled}
      initialImageClassName={cn(!dualLogo && !isCompact && "invert brightness-0")}
      scrolledImageClassName={cn(!dualLogo && "invert-0 opacity-100")}
    />
  );
}
