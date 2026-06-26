"use client";

import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useEditAwareMode } from "@/lib/m2z/edit-mode";
import { useM2ZControl, useM2ZDashboard } from "@/lib/m2z";
import { usePageContextOptional } from "@/context/PageContext";
import { getAtPathSimple } from "@/lib/snapshots/path";
import { m2zConfig } from "@/lib/m2z-config";
import { LOGIN_PATH } from "@/lib/auth-routes";
import { unwrapUrl } from "@/lib/html";
import Image from "next/image";
import { cn } from "@/lib/cn";

interface ImgProps {
  path: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  fallback?: string;
}

function ImgView({
  path,
  alt,
  className,
  fill,
  width,
  height,
  fallback = "",
}: ImgProps) {
  const ctx = usePageContextOptional();
  const raw = ctx ? getAtPathSimple(ctx.state, path) || fallback : fallback;
  const src = unwrapUrl(raw) || fallback;

  if (fill) {
    return (
      <Image src={src} alt={alt} fill className={cn("object-cover", className)} />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 400}
      height={height ?? 300}
      className={className}
    />
  );
}

function ImgEdit({
  path,
  alt,
  className,
  containerClassName,
  fill,
  width,
  height,
  fallback = "",
}: ImgProps) {
  const {
    EditableImage,
    createImageUploadHandler,
    isSessionExpiredError,
    useEditorToastOptional,
  } = useM2ZControl();
  const { getStoredToken, handleSessionExpired } = useM2ZDashboard();
  const toast = useEditorToastOptional();
  const mode = useEditAwareMode();
  const ctx = usePageContextOptional();
  const raw = ctx ? getAtPathSimple(ctx.state, path) || fallback : fallback;
  const src = unwrapUrl(raw) || fallback;

  const onChange = (url: string) => {
    ctx?.setField(path, url);
  };

  const uploadHandler = createImageUploadHandler({
    apiBaseUrl: m2zConfig.baseUrl,
    siteId: m2zConfig.siteId,
    getToken: getStoredToken,
  });

  if (mode === "edit" && ctx) {
    return (
      <EditableImage
        mode={mode}
        src={src}
        alt={alt}
        onUpload={async (file) => {
          try {
            const url = await uploadHandler(file);
            onChange(url);
            toast?.success("Imagem atualizada");
          } catch (error) {
            if (isSessionExpiredError(error)) {
              window.setTimeout(() => {
                handleSessionExpired({ returnTo: window.location.href, loginPath: LOGIN_PATH });
              }, 400);
            }
            throw error;
          }
        }}
        className={cn(fill && "object-cover", className)}
        containerClassName={cn(
          fill && "absolute inset-0 h-full w-full",
          containerClassName,
        )}
      />
    );
  }

  return (
    <ImgView
      path={path}
      alt={alt}
      className={className}
      fill={fill}
      width={width}
      height={height}
      fallback={fallback}
    />
  );
}

export function Img(props: ImgProps) {
  const editSession = useEditSessionActive();
  if (!editSession) return <ImgView {...props} />;
  return <ImgEdit {...props} />;
}
