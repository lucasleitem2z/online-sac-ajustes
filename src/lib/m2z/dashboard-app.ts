"use client";

import { useEffect, useState } from "react";
import {
  isCdnEnabled,
  loadCdnModule,
  resolveCdnUrls,
} from "@agencia/m2z-runtime";

export type M2ZDashboardAppModule = Pick<
  typeof import("@agencia/m2z-dashboard"),
  | "AuthGuard"
  | "DashboardLayout"
  | "LeadsKanban"
  | "LoginPage"
  | "IntegrationsForm"
>;

let appPromise: Promise<M2ZDashboardAppModule> | null = null;

function loadDashboardApp(): Promise<M2ZDashboardAppModule> {
  if (!appPromise) {
    if (isCdnEnabled()) {
      const urls = resolveCdnUrls();
      if (!urls) throw new Error("NEXT_PUBLIC_M2Z_CDN_BASE inválido");
      appPromise = loadCdnModule<M2ZDashboardAppModule>(urls.dashboard.app);
    } else {
      appPromise = import("@agencia/m2z-dashboard");
    }
  }
  return appPromise;
}

/** Módulo pesado do dashboard (/dashboard/*) — CDN entry `app.js` em produção. */
export function useM2ZDashboardApp(): M2ZDashboardAppModule | null {
  const [mod, setMod] = useState<M2ZDashboardAppModule | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadDashboardApp().then((value) => {
      if (!cancelled) setMod(value);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return mod;
}
