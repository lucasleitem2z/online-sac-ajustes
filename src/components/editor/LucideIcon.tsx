"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { LucideIcon as LucideIconType } from "lucide-react";
import { Clock } from "lucide-react";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useEditAwareMode } from "@/lib/m2z/edit-mode";
import { useM2ZControl } from "@/lib/m2z";
import { usePageContextOptional } from "@/context/PageContext";
import { getAtPathSimple } from "@/lib/snapshots/path";
import { LUCIDE_ICON_OPTIONS, resolveLucideIcon } from "@/lib/lucide-icon-options";
import { cn } from "@/lib/cn";

interface LucideIconProps {
  path: string;
  colorPath: string;
  bgColorPath: string;
  fallback: string;
  fallbackColor?: string;
  fallbackBgColor?: string;
  wrapperClassName?: string;
  iconClassName?: string;
  defaultIcon?: LucideIconType;
}

function LucideIconView({
  path,
  colorPath,
  bgColorPath,
  fallback,
  fallbackColor = "#052dd1",
  fallbackBgColor = "#eff6ff",
  wrapperClassName,
  iconClassName,
  defaultIcon = Clock,
}: LucideIconProps) {
  const ctx = usePageContextOptional();
  const iconName = ctx ? getAtPathSimple(ctx.state, path) || fallback : fallback;
  const iconColor = ctx ? getAtPathSimple(ctx.state, colorPath) || fallbackColor : fallbackColor;
  const iconBgColor = ctx
    ? getAtPathSimple(ctx.state, bgColorPath) || fallbackBgColor
    : fallbackBgColor;
  const Icon = resolveLucideIcon(iconName, defaultIcon);
  const hasTransparentBg =
    !iconBgColor ||
    iconBgColor === "transparent" ||
    iconBgColor === "rgba(0,0,0,0)";

  return (
    <div
      className={cn("rounded-xl p-3 transition-colors duration-300", wrapperClassName)}
      style={hasTransparentBg ? undefined : { backgroundColor: iconBgColor }}
    >
      <Icon
        className={cn("h-6 w-6 transition-colors duration-300", iconClassName)}
        style={{ color: iconColor }}
      />
    </div>
  );
}

function LucideIconEdit(props: LucideIconProps) {
  const {
    path,
    colorPath,
    bgColorPath,
    fallback,
    fallbackColor = "#052dd1",
    fallbackBgColor = "#eff6ff",
    wrapperClassName,
    iconClassName,
    defaultIcon = Clock,
  } = props;
  const { ColorPickerField, M2Z_Z_CLASS } = useM2ZControl();
  const mode = useEditAwareMode();
  const ctx = usePageContextOptional();
  const isEdit = mode === "edit";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const iconName = ctx ? getAtPathSimple(ctx.state, path) || fallback : fallback;
  const iconColor = ctx ? getAtPathSimple(ctx.state, colorPath) || fallbackColor : fallbackColor;
  const iconBgColor = ctx
    ? getAtPathSimple(ctx.state, bgColorPath) || fallbackBgColor
    : fallbackBgColor;
  const hasTransparentBg =
    !iconBgColor ||
    iconBgColor === "transparent" ||
    iconBgColor === "rgba(0,0,0,0)";

  const Icon = resolveLucideIcon(iconName, defaultIcon);

  useEffect(() => setMounted(true), []);

  useLayoutEffect(() => {
    if (!open || !triggerRef.current || !panelRef.current) return;

    const update = () => {
      const rect = triggerRef.current!.getBoundingClientRect();
      const panel = panelRef.current!;
      const panelW = panel.offsetWidth;
      const panelH = panel.offsetHeight;
      const pad = 10;

      let left = rect.left;
      left = Math.max(pad, Math.min(left, window.innerWidth - panelW - pad));

      const below = rect.bottom + 8;
      const above = rect.top - panelH - 8;
      const top =
        rect.bottom + panelH + 20 > window.innerHeight && rect.top > panelH + 20
          ? above
          : below;

      setPosition({
        top: Math.max(pad, Math.min(top, window.innerHeight - panelH - pad)),
        left,
      });
    };

    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const setField = (fieldPath: string, value: string) => {
    ctx?.setField(fieldPath, value);
  };

  const picker =
    isEdit && open && mounted ? (
      createPortal(
        <div
          ref={panelRef}
          className={cn(
            "fixed w-72 rounded-xl border border-gray-200 bg-white p-4 shadow-xl",
            M2Z_Z_CLASS.panel,
          )}
          style={{ top: position.top, left: position.left }}
          role="dialog"
          aria-label="Editar ícone"
          onMouseDown={(event) => event.stopPropagation()}
          onPointerDown={(event) => event.stopPropagation()}
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">Ícone</p>
          <div
            className="mb-4 grid max-h-48 grid-cols-4 gap-2 overflow-y-auto"
            role="listbox"
            aria-label="Selecionar ícone"
          >
            {LUCIDE_ICON_OPTIONS.map(({ name, label, Icon: OptionIcon }) => (
              <button
                key={name}
                type="button"
                role="option"
                aria-selected={iconName === name}
                title={label}
                className={cn(
                  "flex h-10 w-full items-center justify-center rounded-lg border transition-colors",
                  iconName === name
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-gray-200 hover:border-primary/40 hover:bg-gray-50",
                )}
                onClick={() => setField(path, name)}
              >
                <OptionIcon className="h-5 w-5" aria-hidden />
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <ColorPickerField
              label="Cor do ícone"
              value={iconColor}
              onChange={(value) => setField(colorPath, value)}
            />
            <ColorPickerField
              label="Fundo do ícone"
              value={iconBgColor}
              onChange={(value) => setField(bgColorPath, value)}
            />
          </div>
        </div>,
        document.body,
      )
    ) : null;

  return (
    <div className={cn("relative shrink-0", isEdit && open && "z-10")}>
      <div
        ref={triggerRef}
        role={isEdit ? "button" : undefined}
        tabIndex={isEdit ? 0 : undefined}
        className={cn(
          "rounded-xl p-3 transition-colors duration-300",
          isEdit && "m2z-editor-root m2z-editor-root--wysiwyg cursor-pointer",
          wrapperClassName,
        )}
        style={hasTransparentBg ? undefined : { backgroundColor: iconBgColor }}
        onClick={() => {
          if (isEdit) setOpen((value) => !value);
        }}
        onKeyDown={(event) => {
          if (!isEdit) return;
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen((value) => !value);
          }
        }}
        aria-label={isEdit ? "Editar ícone" : undefined}
        aria-expanded={isEdit ? open : undefined}
      >
        <Icon
          className={cn("h-6 w-6 transition-colors duration-300", iconClassName)}
          style={{ color: iconColor }}
        />
      </div>
      {picker}
    </div>
  );
}

export function LucideIcon(props: LucideIconProps) {
  const editSession = useEditSessionActive();
  if (!editSession) return <LucideIconView {...props} />;
  return <LucideIconEdit {...props} />;
}
