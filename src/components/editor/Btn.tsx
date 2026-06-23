"use client";

import type { ComponentType, ReactNode } from "react";
import * as LucideIcons from "lucide-react";
import {
  EditableButton,
  resolveButtonData,
  type EditableButtonData,
  type EditableButtonRenderProps,
} from "@agencia/m2z-control";
import { useM2ZEditMode } from "@agencia/m2z-dashboard";
import { Button } from "@/components/ui/Button";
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

function readButtonData(
  state: Record<string, unknown> | undefined,
  path: string,
  fallback: Partial<EditableButtonData>,
  legacy?: BtnLegacyPaths,
): EditableButtonData {
  const stored = getObjectAtPath(state, path);
  const labelFromLegacy = legacy?.labelPath
    ? getAtPathSimple(state, legacy.labelPath)
    : "";
  const hrefFromLegacy = legacy?.hrefPath
    ? getAtPathSimple(state, legacy.hrefPath)
    : undefined;

  const label =
    (typeof stored.label === "string" && stored.label) ||
    labelFromLegacy ||
    (fallback.label ? toHtml(fallback.label) : "");

  return resolveButtonData(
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
}

function renderLucideIcon(name: string) {
  const Icon = (LucideIcons as unknown as Record<string, ComponentType<{ className?: string }>>)[name];
  if (!Icon) return null;
  return <Icon className="h-4 w-4 shrink-0" aria-hidden />;
}

function openFloatingWhatsApp() {
  const floating = document.querySelector<HTMLElement>(
    "[data-floating-whatsapp], .nt-wpp-btn, #nt-wpp-btn",
  );
  floating?.click();
}

export function Btn({
  path,
  fallback,
  legacy,
  className,
  type = "button",
  disabled,
  tracking,
  children,
}: BtnProps) {
  const mode = useM2ZEditMode();
  const ctx = usePageContextOptional();
  const data = readButtonData(ctx?.state, path, fallback, legacy);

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
      renderButton={(props: EditableButtonRenderProps) => (
        <Button
          variant={props.variant === "link" ? "ghost" : props.variant}
          size={props.size}
          className={props.className}
          style={props.style}
          href={props.href}
          target={props.target}
          type={props.type}
          disabled={props.disabled}
          onClick={props.onClick}
          tracking={tracking}
        >
          {props.children}
        </Button>
      )}
    >
      {children}
    </EditableButton>
  );
}
