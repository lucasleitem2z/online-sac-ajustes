"use client";

import type { ComponentType, MouseEvent, ReactNode } from "react";
import * as LucideIcons from "lucide-react";
import {
  canNavigateViaHref,
  handleButtonNavigate,
  resolveButtonData,
  type EditableButtonData,
  type EditableButtonRenderProps,
} from "@agencia/m2z-control";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useM2ZControl, useM2ZEditMode } from "@/lib/m2z";
import { Button } from "@/components/ui/Button";
import { openRdWhatsAppPopupWithRetry } from "@/components/shared/FloatingWhatsAppButton";
import { usePageContextOptional } from "@/context/PageContext";
import { toHtml } from "@/lib/html";
import { getAtPathSimple, getObjectAtPath } from "@/lib/snapshots/path";
import { SITE_ANCHORS, SITE_PAGES } from "@/lib/site-pages";

interface BtnLegacyPaths {
  labelPath?: string;
  hrefPath?: string;
}

interface BtnProps {
  path: string;
  fallback: Partial<EditableButtonData>;
  legacy?: BtnLegacyPaths;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  tracking?: {
    event: string;
    category: string;
    label: string;
  };
  children?: ReactNode;
}

function renderLucideIcon(name: string) {
  const Icon = (LucideIcons as unknown as Record<string, ComponentType<{ className?: string }>>)[name];
  if (!Icon) return null;
  return <Icon className="h-4 w-4 shrink-0" aria-hidden />;
}

function openFloatingWhatsApp() {
  const floating = document.querySelector<HTMLElement>("[data-floating-whatsapp]");
  if (floating) {
    floating.click();
    return;
  }

  void openRdWhatsAppPopupWithRetry();
}

function resolveBtnData(
  ctx: ReturnType<typeof usePageContextOptional>,
  path: string,
  fallback: Partial<EditableButtonData>,
  legacy?: BtnLegacyPaths,
) {
  const stored = getObjectAtPath(ctx?.state, path);
  const labelFromLegacy = legacy?.labelPath
    ? getAtPathSimple(ctx?.state, legacy.labelPath)
    : "";
  const hrefFromLegacy = legacy?.hrefPath
    ? getAtPathSimple(ctx?.state, legacy.hrefPath)
    : undefined;

  const label =
    (typeof stored.label === "string" && stored.label) ||
    labelFromLegacy ||
    (fallback.label ? toHtml(fallback.label) : "");

  const resolved = resolveButtonData(
    {
      ...stored,
      label,
      href:
        (typeof stored.href === "string" && stored.href) ||
        hrefFromLegacy ||
        fallback.href,
      target: (stored.target as EditableButtonData["target"]) ?? fallback.target,
      action: (stored.action as EditableButtonData["action"]) ?? fallback.action,
      anchor: (stored.anchor as string) ?? fallback.anchor,
      variant: (stored.variant as EditableButtonData["variant"]) ?? fallback.variant,
      size: (stored.size as EditableButtonData["size"]) ?? fallback.size,
      radius: (stored.radius as EditableButtonData["radius"]) ?? fallback.radius,
      fontSize: typeof stored.fontSize === "number" ? stored.fontSize : fallback.fontSize,
      icon: (stored.icon as string) ?? fallback.icon,
      gaEvent: (stored.gaEvent as string) ?? fallback.gaEvent,
    },
    fallback,
  );

  const href = resolved.href?.trim();
  if (href?.match(/^\/[^#]/)) {
    resolved.action = undefined;
    resolved.anchor = undefined;
  }

  return resolved;
}

function BtnView({
  path,
  fallback,
  legacy,
  className,
  type = "button",
  disabled,
  tracking,
  children,
}: BtnProps) {
  const ctx = usePageContextOptional();
  const resolved = resolveBtnData(ctx, path, fallback, legacy);
  const label = resolved.label ?? "";

  if (!label && !resolved.icon) return null;

  const visualClassName = className;
  const visualStyle = resolved.fontSize
    ? { fontSize: `${resolved.fontSize}px` }
    : undefined;
  const iconNode = resolved.icon ? renderLucideIcon(resolved.icon) : null;

  const labelNode = (
    <>
      {iconNode}
      <span dangerouslySetInnerHTML={{ __html: label }} />
      {children}
    </>
  );

  const navigate = (event: MouseEvent) => {
    handleButtonNavigate(resolved, event, { onWhatsApp: openFloatingWhatsApp });
  };

  if (canNavigateViaHref(resolved)) {
    const href = resolved.href!.trim();
    const isExternal = /^(https?:|mailto:|tel:)/i.test(href);
    const openInNewTab = resolved.target === "_blank";

    return (
      <Button
        variant={resolved.variant === "link" ? "ghost" : resolved.variant}
        size={resolved.size}
        className={visualClassName}
        style={visualStyle}
        href={href}
        target={openInNewTab || isExternal ? "_blank" : resolved.target}
        type={type}
        disabled={disabled}
        tracking={tracking}
        onClick={(event) => {
          if (isExternal && openInNewTab) event.preventDefault();
        }}
      >
        {labelNode}
      </Button>
    );
  }

  return (
    <Button
      variant={resolved.variant === "link" ? "ghost" : resolved.variant}
      size={resolved.size}
      className={visualClassName}
      style={visualStyle}
      type={type}
      disabled={disabled}
      tracking={tracking}
      onClick={navigate}
    >
      {labelNode}
    </Button>
  );
}

function BtnEdit(props: BtnProps) {
  const { EditableButton } = useM2ZControl();
  const mode = useM2ZEditMode();
  const ctx = usePageContextOptional();
  const { path, fallback, legacy, className, type = "button", disabled, tracking, children } =
    props;
  const data = resolveBtnData(ctx, path, fallback, legacy);

  return (
    <EditableButton
      mode={mode}
      data={data}
      fallback={fallback}
      className={className}
      type={type}
      disabled={disabled}
      pages={SITE_PAGES}
      anchors={SITE_ANCHORS}
      onChange={ctx ? (patch) => ctx.patchButton(path, patch) : undefined}
      onWhatsApp={openFloatingWhatsApp}
      renderIcon={renderLucideIcon}
      renderButton={(buttonProps: EditableButtonRenderProps) => (
        <Button
          variant={buttonProps.variant === "link" ? "ghost" : buttonProps.variant}
          size={buttonProps.size}
          className={buttonProps.className}
          style={buttonProps.style}
          href={buttonProps.href}
          target={buttonProps.target}
          type={buttonProps.type}
          disabled={buttonProps.disabled}
          onClick={buttonProps.onClick}
          tracking={tracking}
        >
          {buttonProps.children}
        </Button>
      )}
    >
      {children}
    </EditableButton>
  );
}

export function Btn(props: BtnProps) {
  const editSession = useEditSessionActive();
  if (!editSession) return <BtnView {...props} />;
  return <BtnEdit {...props} />;
}
