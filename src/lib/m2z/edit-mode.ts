"use client";

import { useM2ZEditMode as useDashboardEditMode } from "@agencia/m2z-dashboard";
import { useEditSessionActive } from "./edit-session";

/** Seguro fora do M2ZProvider — cai no default `view` do EditModeContext. */
export function useM2ZEditModeOptional(): "view" | "edit" {
  return useDashboardEditMode();
}

/** Modo real de edição: só após módulos M2Z carregarem na sessão de edição. */
export function useEditAwareMode(): "view" | "edit" {
  const editSession = useEditSessionActive();
  const mode = useM2ZEditModeOptional();
  if (!editSession) return "view";
  return mode;
}
