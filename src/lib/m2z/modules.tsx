"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  isCdnEnabled,
  loadCdnModule,
  resolveCdnUrls,
} from "@agencia/m2z-runtime";

export type M2ZControlModule = typeof import("@agencia/m2z-control");
export type M2ZDashboardRuntimeModule = typeof import("@agencia/m2z-dashboard");

interface M2ZModulesValue {
  control: M2ZControlModule;
  dashboard: M2ZDashboardRuntimeModule;
}

const M2ZModulesContext = createContext<M2ZModulesValue | null>(null);

async function loadModules(): Promise<M2ZModulesValue> {
  if (isCdnEnabled()) {
    const urls = resolveCdnUrls();
    if (!urls) throw new Error("NEXT_PUBLIC_M2Z_CDN_BASE inválido");
    const [control, dashboard] = await Promise.all([
      loadCdnModule<M2ZControlModule>(urls.control.js),
      loadCdnModule<M2ZDashboardRuntimeModule>(urls.dashboard.runtime),
    ]);
    return { control, dashboard };
  }

  const [control, dashboard] = await Promise.all([
    import("@agencia/m2z-control"),
    import("@agencia/m2z-dashboard"),
  ]);
  return { control, dashboard };
}

export function M2ZModulesProvider({ children }: { children: ReactNode }) {
  const [mods, setMods] = useState<M2ZModulesValue | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadModules()
      .then((value) => {
        if (!cancelled) setMods(value);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err : new Error(String(err)));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    console.error("[M2Z] Falha ao carregar módulos:", error);
    throw error;
  }
  if (!mods) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-muted-foreground">
        Carregando…
      </div>
    );
  }

  return (
    <M2ZModulesContext.Provider value={mods}>{children}</M2ZModulesContext.Provider>
  );
}

export function useM2ZModulesOptional(): M2ZModulesValue | null {
  return useContext(M2ZModulesContext);
}

function useModules(): M2ZModulesValue {
  const ctx = useM2ZModulesOptional();
  if (!ctx) {
    throw new Error("M2ZModulesProvider ausente — envolva o app em AppProviders.");
  }
  return ctx;
}

export function useM2ZControl(): M2ZControlModule {
  return useModules().control;
}

export function useM2ZDashboard(): M2ZDashboardRuntimeModule {
  return useModules().dashboard;
}

export function useM2ZEditMode() {
  return useM2ZDashboard().useM2ZEditMode();
}

export function useEditMode() {
  return useM2ZDashboard().useEditMode();
}

export function useM2ZAuth() {
  return useM2ZDashboard().useM2ZAuth();
}

export function useSiteSnapshotHistory(
  ...args: Parameters<M2ZDashboardRuntimeModule["useSiteSnapshotHistory"]>
) {
  return useM2ZDashboard().useSiteSnapshotHistory(...args);
}
