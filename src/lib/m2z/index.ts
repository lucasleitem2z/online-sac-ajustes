"use client";

export {
  M2ZModulesProvider,
  useM2ZControl,
  useM2ZDashboard,
  useM2ZEditMode,
  useEditMode,
  useM2ZAuth,
  useSiteSnapshotHistory,
  useM2ZModulesOptional,
} from "./modules";

export { useEditSessionActive } from "./edit-session";
export { useEditAwareMode, useM2ZEditModeOptional } from "./edit-mode";

export { useM2ZDashboardApp } from "./dashboard-app";
export type { M2ZDashboardAppModule } from "./dashboard-app";

export { DEFAULT_PROJECT_COLOR_PALETTE } from "@agencia/m2z-dashboard";
