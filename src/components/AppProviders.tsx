"use client";

import { m2zConfig } from "@/lib/m2z-config";
import { M2ZModulesProvider, useM2ZControl, useM2ZDashboard } from "@/lib/m2z";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { Suspense, type ReactNode } from "react";
import { TrackingProvider } from "ninetwo-user-tracking";
import { NineTwoWppBtn } from "ninetwo-wpp-btn";
import RDStationScript from "@/lib/RDStationScript";
import { RDStationInterceptor } from "@/components/shared/RDStationInterceptor";
import { FloatingWhatsAppButton } from "@/components/shared/FloatingWhatsAppButton";
import { RdStationPopupFormFix } from "@/components/shared/RdStationPopupFormFix";
import { BRAND } from "@/lib/utils";

function SiteTrackingExtras() {
  return (
    <>
      <RDStationScript />
      <RDStationInterceptor />
      <NineTwoWppBtn phoneNumber={BRAND.phoneTel} />
      <RdStationPopupFormFix />
      <FloatingWhatsAppButton />
    </>
  );
}

function M2ZProviderShell({ children }: { children: ReactNode }) {
  const { M2ZProvider } = useM2ZDashboard();
  const { EditorToastProvider } = useM2ZControl();
  return (
    <M2ZProvider config={m2zConfig}>
      <EditorToastProvider>
        <Suspense fallback={null}>
          <TrackingProvider gtmId="GTM-5B4KQ78K" debug>
            {children}
            <SiteTrackingExtras />
          </TrackingProvider>
        </Suspense>
      </EditorToastProvider>
    </M2ZProvider>
  );
}

function TrackingShell({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <TrackingProvider gtmId="GTM-5B4KQ78K" debug>
        {children}
        <SiteTrackingExtras />
      </TrackingProvider>
    </Suspense>
  );
}

function AppProvidersInner({ children }: { children: ReactNode }) {
  const editSession = useEditSessionActive();

  if (!editSession) {
    return <TrackingShell>{children}</TrackingShell>;
  }

  return (
    <M2ZModulesProvider>
      <M2ZProviderShell>{children}</M2ZProviderShell>
    </M2ZModulesProvider>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AppProvidersInner>{children}</AppProvidersInner>
    </Suspense>
  );
}
