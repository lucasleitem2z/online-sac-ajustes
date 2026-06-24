"use client";

import { useCallback, useMemo } from "react";
import type { ImageGalleryConfig, ImageGalleryItem } from "@agencia/m2z-control";
import {
  EditableImageGallery,
  DEFAULT_IMAGE_GALLERY_CONFIG,
} from "@agencia/m2z-control";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useEditMode, useM2ZControl, useM2ZDashboard } from "@/lib/m2z";
import { usePageContextOptional } from "@/context/PageContext";
import { CLIENT_LOGOS, CLIENT_LOGO_URLS } from "@/lib/constants/client-logos";
import { unwrapUrl } from "@/lib/html";
import { m2zConfig } from "@/lib/m2z-config";

type ClientsSnapshot = {
  gallery?: ImageGalleryConfig;
  logos?: string[];
};

function buildLogoItems(stored?: string[]): ImageGalleryItem[] {
  const sources = stored?.length ? stored : CLIENT_LOGO_URLS;

  return sources.map((raw, index) => {
    const filename = CLIENT_LOGOS[index];
    const fallback = filename ? `/images/portfolio/${filename}` : "";
    const src = unwrapUrl(raw) || fallback || raw;

    return {
      src,
      alt: filename
        ? filename.replace(/-/g, " ").replace(/\.[^/.]+$/, "")
        : `Logo ${index + 1}`,
    };
  });
}

function useClientLogosData() {
  const ctx = usePageContextOptional();
  const clients = (ctx?.state?.clients ?? {}) as ClientsSnapshot;

  const galleryConfig = useMemo(
    () => ({ ...DEFAULT_IMAGE_GALLERY_CONFIG, ...clients.gallery }),
    [clients.gallery],
  );

  const items = useMemo(() => buildLogoItems(clients.logos), [clients.logos]);

  return { ctx, galleryConfig, items };
}

function ClientLogosGalleryView() {
  const { galleryConfig, items } = useClientLogosData();

  return (
    <EditableImageGallery items={items} mode="view" config={galleryConfig} />
  );
}

function ClientLogosGalleryEdit() {
  const {
    EditableImageGallery: EditableImageGalleryEdit,
    DEFAULT_IMAGE_GALLERY_CONFIG: defaultConfig,
    createImageUploadHandler,
  } = useM2ZControl();
  const { getStoredToken } = useM2ZDashboard();
  const { mode } = useEditMode();
  const { ctx, galleryConfig, items } = useClientLogosData();

  const onGalleryConfigChange = useCallback(
    (config: ImageGalleryConfig) => {
      if (!ctx) return;
      const current = (ctx.state.clients ?? {}) as Record<string, unknown>;
      ctx.update({
        clients: { ...current, gallery: config },
      });
    },
    [ctx],
  );

  const onItemsChange = useCallback(
    (nextItems: ImageGalleryItem[]) => {
      if (!ctx) return;
      const current = (ctx.state.clients ?? {}) as Record<string, unknown>;
      ctx.update({
        clients: {
          ...current,
          logos: nextItems.map((item) => item.src),
        },
      });
    },
    [ctx],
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

  const onRestoreDefaults = useCallback(() => {
    if (!ctx) return;
    const current = (ctx.state.clients ?? {}) as Record<string, unknown>;
    ctx.update({
      clients: {
        ...current,
        logos: [...CLIENT_LOGO_URLS],
        gallery: { ...defaultConfig },
      },
    });
  }, [ctx, defaultConfig]);

  return (
    <EditableImageGalleryEdit
      items={items}
      mode={mode}
      config={galleryConfig}
      onConfigChange={ctx ? onGalleryConfigChange : undefined}
      onItemsChange={ctx ? onItemsChange : undefined}
      onUpload={ctx ? onUpload : undefined}
      onRestoreDefaults={ctx ? onRestoreDefaults : undefined}
      restoreDefaultsLabel="Restaurar logos padrão"
      manageTitle="Logos de clientes"
    />
  );
}

export function ClientLogosGallery() {
  const editSession = useEditSessionActive();
  if (!editSession) return <ClientLogosGalleryView />;
  return <ClientLogosGalleryEdit />;
}
