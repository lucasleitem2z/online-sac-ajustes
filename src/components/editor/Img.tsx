"use client";

import { useM2ZControl, useM2ZDashboard, useM2ZEditMode } from "@/lib/m2z";
import { usePageContextOptional } from "@/context/PageContext";
import { getAtPathSimple } from "@/lib/snapshots/path";
import { m2zConfig } from "@/lib/m2z-config";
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

export function Img({
  path,
  alt,
  className,
  containerClassName,
  fill,
  width,
  height,
  fallback = "",
}: ImgProps) {
  const { EditableImage, createImageUploadHandler } = useM2ZControl();
  const { getStoredToken } = useM2ZDashboard();
  const mode = useM2ZEditMode();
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
          const url = await uploadHandler(file);
          onChange(url);
        }}
        className={cn(fill && "object-cover", className)}
        containerClassName={cn(
          fill && "absolute inset-0 h-full w-full",
          containerClassName,
        )}
      />
    );
  }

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
