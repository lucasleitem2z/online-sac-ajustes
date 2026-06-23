"use client";

import { isCdnEnabled } from "@agencia/m2z-runtime";
import { M2ZProvider } from "@agencia/m2z-dashboard";
import { m2zConfig } from "@/lib/m2z-config";
import { Suspense, type ReactNode } from "react";
import { TrackingProvider } from "ninetwo-user-tracking";
import RDStationScript from "@/lib/RDStationScript";
import { RDStationInterceptor } from "@/components/shared/RDStationInterceptor";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <M2ZProvider config={m2zConfig}>
      <Suspense fallback={null}>
        <TrackingProvider gtmId="GTM-5B4KQ78K" debug>
          {children}
          <RDStationScript />
          <RDStationInterceptor />
        </TrackingProvider>
      </Suspense>
    </M2ZProvider>
  );
}
