"use client";

import { useCallback, useMemo } from "react";
import Image from "next/image";
import type { BrandLogoConfig } from "@agencia/m2z-control";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useEditMode, useM2ZControl, useM2ZDashboard } from "@/lib/m2z";
import { usePageContext } from "@/context/PageContext";
import { fromHtml, unwrapUrl } from "@/lib/html";
import { m2zConfig } from "@/lib/m2z-config";
import { cn } from "@/lib/cn";

const LOGO_SVG = "/images/logo-online-sac.svg";

const DEFAULT_FOOTER_LOGO: BrandLogoConfig = {
  src: LOGO_SVG,
  alt: "Online Sac",
  width: 140,
};

function isBrandLogoSrc(src: string): boolean {
  return src.includes("logo-online-sac");
}

function resolveLogo(
  raw: Partial<BrandLogoConfig> | undefined,
  fallback: BrandLogoConfig,
): BrandLogoConfig {
  const src = unwrapUrl(raw?.src ?? "") || fallback.src;
  return {
    ...fallback,
    ...raw,
    src: isBrandLogoSrc(src) ? LOGO_SVG : src,
    alt: raw?.alt ? fromHtml(String(raw.alt)) : (fallback.alt ?? "Logo"),
    width: typeof raw?.width === "number" ? raw.width : fallback.width,
  };
}

type FooterBrandLogoProps = {
  className?: string;
  imageClassName?: string;
};

function FooterBrandLogoView({ className, imageClassName }: FooterBrandLogoProps) {
  const { state } = usePageContext();
  const logo = useMemo(
    () => resolveLogo(state.footerLogo as Partial<BrandLogoConfig>, DEFAULT_FOOTER_LOGO),
    [state.footerLogo],
  );
  const src = logo.src ?? DEFAULT_FOOTER_LOGO.src ?? LOGO_SVG;
  const useLightVariant = isBrandLogoSrc(src);

  return (
    <Image
      src={src}
      alt={logo.alt ?? DEFAULT_FOOTER_LOGO.alt ?? "Online Sac"}
      width={logo.width ?? 140}
      height={Math.round((logo.width ?? 140) * 0.35)}
      className={cn(
        imageClassName ?? className,
        useLightVariant && "brightness-0 invert",
      )}
    />
  );
}

function FooterBrandLogoEdit({ className, imageClassName }: FooterBrandLogoProps) {
  const { EditableBrandLogo: EditableBrandLogoEdit, createImageUploadHandler } = useM2ZControl();
  const { getStoredToken } = useM2ZDashboard();
  const { mode } = useEditMode();
  const { state, update } = usePageContext();

  const logo = useMemo(
    () => resolveLogo(state.footerLogo as Partial<BrandLogoConfig>, DEFAULT_FOOTER_LOGO),
    [state.footerLogo],
  );

  const patchLogo = useCallback(
    (patch: Partial<BrandLogoConfig>) => {
      update({ footerLogo: { ...logo, ...patch } });
    },
    [logo, update],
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
    <EditableBrandLogoEdit
      mode={mode}
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      className={className}
      imageClassName={cn(imageClassName, "brightness-0 invert")}
      role="footer"
      onUpload={onUpload}
      onConfigPatch={patchLogo}
    />
  );
}

export function FooterBrandLogo(props: FooterBrandLogoProps) {
  const editSession = useEditSessionActive();
  if (!editSession) return <FooterBrandLogoView {...props} />;
  return <FooterBrandLogoEdit {...props} />;
}
