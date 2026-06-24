"use client";

import { useCallback, useMemo } from "react";
import Image from "next/image";
import type { BrandLogoConfig } from "@agencia/m2z-control";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useEditMode, useM2ZControl, useM2ZDashboard } from "@/lib/m2z";
import { usePageContext } from "@/context/PageContext";
import { fromHtml, unwrapUrl } from "@/lib/html";
import { m2zConfig } from "@/lib/m2z-config";
import { parseBooleanFlag } from "@/lib/parse-boolean-flag";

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

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
};

function BrandLogoView({ className, imageClassName }: BrandLogoProps) {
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
  const active = dualLogo ? logoScrolled : logo;

  return (
    <Image
      src={active.src ?? DEFAULT_LOGO.src ?? "/images/logo-online-sac.svg"}
      alt={active.alt ?? DEFAULT_LOGO.alt ?? "Online Sac"}
      width={active.width ?? 128}
      height={Math.round((active.width ?? 128) * 0.35)}
      className={imageClassName ?? className}
    />
  );
}

function BrandLogoEdit({ className, imageClassName }: BrandLogoProps) {
  const { EditableBrandLogo: EditableBrandLogoEdit, createImageUploadHandler } = useM2ZControl();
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

  const active = dualLogo ? logoScrolled : logo;

  const patchLogo = useCallback(
    (patch: Partial<BrandLogoConfig>) => {
      if (dualLogo) {
        update({ logoScrolled: { ...logoScrolled, ...patch } });
        return;
      }
      update({ logo: { ...logo, ...patch } });
    },
    [dualLogo, logo, logoScrolled, update],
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
      src={active.src}
      alt={active.alt}
      width={active.width}
      className={className}
      imageClassName={imageClassName}
      role="site"
      onUpload={onUpload}
      onConfigPatch={patchLogo}
    />
  );
}

export function BrandLogo(props: BrandLogoProps) {
  const editSession = useEditSessionActive();
  if (!editSession) return <BrandLogoView {...props} />;
  return <BrandLogoEdit {...props} />;
}
