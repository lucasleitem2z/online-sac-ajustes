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
import { cn } from "@/lib/cn";

const LOGO_SVG = "/images/logo-online-sac.svg";

const DEFAULT_LOGO: BrandLogoConfig = {
  src: LOGO_SVG,
  alt: "Online Sac",
  width: 128,
};

const DEFAULT_LOGO_SCROLLED: BrandLogoConfig = {
  src: LOGO_SVG,
  alt: "Online Sac",
  width: 96,
};

const LOGO_ASPECT = 114.52136 / 379.55556;

function logoHeight(width: number): number {
  return Math.max(1, Math.round(width * LOGO_ASPECT));
}

function isBrandLogoSrc(src: string): boolean {
  return src.includes("logo-online-sac");
}

function resolveBrandLogoSrc(src: string): string {
  return isBrandLogoSrc(src) ? LOGO_SVG : src;
}

function resolveLogo(
  raw: Partial<BrandLogoConfig> | undefined,
  fallback: BrandLogoConfig,
): BrandLogoConfig {
  const src = unwrapUrl(raw?.src ?? "") || fallback.src;
  return {
    ...fallback,
    ...raw,
    src: resolveBrandLogoSrc(src),
    alt: raw?.alt ? fromHtml(String(raw.alt)) : (fallback.alt ?? "Logo"),
    width: typeof raw?.width === "number" ? raw.width : fallback.width,
  };
}

function resolveScrolledLogo(
  raw: Partial<BrandLogoConfig> | undefined,
  heroLogo: BrandLogoConfig,
): BrandLogoConfig {
  const resolved = resolveLogo(raw, DEFAULT_LOGO_SCROLLED);
  if (resolved.src === heroLogo.src) {
    return { ...resolved, src: DEFAULT_LOGO_SCROLLED.src };
  }
  return resolved;
}

type HeaderBrandLogoProps = {
  isCompact: boolean;
};

function HeaderBrandLogoView({ isCompact }: HeaderBrandLogoProps) {
  const { state } = usePageContext();
  const logo = useMemo(
    () => resolveLogo(state.logo as Partial<BrandLogoConfig>, DEFAULT_LOGO),
    [state.logo],
  );
  const logoScrolled = useMemo(
    () => resolveScrolledLogo(state.logoScrolled as Partial<BrandLogoConfig>, logo),
    [state.logoScrolled, logo],
  );
  const active = isCompact ? logoScrolled : logo;
  const width = isCompact ? (logoScrolled.width ?? 96) : (logo.width ?? 128);
  const src = active.src ?? (isCompact ? DEFAULT_LOGO_SCROLLED.src : DEFAULT_LOGO.src);
  const useLightVariant = !isCompact && isBrandLogoSrc(src);
  const height = logoHeight(width);

  return (
    <Image
      src={src}
      alt={active.alt ?? DEFAULT_LOGO.alt ?? "Online Sac"}
      width={width}
      height={height}
      unoptimized
      style={{ width: `${width}px`, height: "auto", maxWidth: "100%" }}
      className={cn(
        "block max-w-full bg-transparent object-contain transition-all duration-300",
        useLightVariant && "brightness-0 invert",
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
    () => resolveScrolledLogo(state.logoScrolled as Partial<BrandLogoConfig>, logo),
    [state.logoScrolled, logo],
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

  const heroImageClassName = cn(
    "block h-auto max-w-full bg-transparent object-contain transition-all duration-300",
    "brightness-0 invert",
  );
  const scrolledImageClassName =
    "block h-auto max-w-full bg-transparent object-contain transition-all duration-300";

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
      initialImageClassName={heroImageClassName}
      scrolledImageClassName={scrolledImageClassName}
    />
  );
}

export function HeaderBrandLogo(props: HeaderBrandLogoProps) {
  const editSession = useEditSessionActive();
  if (!editSession) return <HeaderBrandLogoView {...props} />;
  return <HeaderBrandLogoEdit {...props} />;
}
