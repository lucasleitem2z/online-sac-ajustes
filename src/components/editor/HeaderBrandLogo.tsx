"use client";

import { useCallback, useMemo } from "react";
import Image from "next/image";
import type { BrandLogoConfig } from "@agencia/m2z-control";
import { EditableBrandLogoSwitcher } from "@agencia/m2z-control";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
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
    alt: raw?.alt ? fromHtml(String(raw.alt)) : (fallback.alt ?? "Logo"),
    width: typeof raw?.width === "number" ? raw.width : fallback.width,
  };
}

type HeaderBrandLogoProps = {
  isCompact: boolean;
};

function HeaderBrandLogoView({ isCompact }: HeaderBrandLogoProps) {
  const { state } = usePageContext();
  const dualLogo = parseBooleanFlag(state.logoDual);
  const logo = useMemo(
    () => resolveLogo(state.logo as Partial<BrandLogoConfig>, DEFAULT_LOGO),
    [state.logo],
  );
  const logoScrolled = useMemo(
    () => resolveLogo(state.logoScrolled as Partial<BrandLogoConfig>, DEFAULT_LOGO_SCROLLED),
    [state.logoScrolled],
  );
  const active = dualLogo && isCompact ? logoScrolled : logo;

  return (
    <Image
      src={active.src ?? DEFAULT_LOGO.src ?? "/images/logo-online-sac.svg"}
      alt={active.alt ?? DEFAULT_LOGO.alt ?? "Online Sac"}
      width={active.width ?? 128}
      height={Math.round((active.width ?? 128) * 0.35)}
      className={cn(
        "h-auto w-auto transition-all duration-300",
        !dualLogo && !isCompact && "invert brightness-0",
        !dualLogo && isCompact && "invert-0 opacity-100",
      )}
      priority
    />
  );
}

function HeaderBrandLogoEdit({ isCompact }: HeaderBrandLogoProps) {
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

export function HeaderBrandLogo(props: HeaderBrandLogoProps) {
  const editSession = useEditSessionActive();
  if (!editSession) return <HeaderBrandLogoView {...props} />;
  return <HeaderBrandLogoEdit {...props} />;
}
