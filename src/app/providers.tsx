'use client';
import RDStationScript from '@/lib/RDStationScript';
import { RDStationInterceptor } from '@/components/shared/RDStationInterceptor';
import { TrackingProvider } from 'ninetwo-user-tracking';
import { NineTwoWppBtn } from 'ninetwo-wpp-btn';
import { VisualEditorProvider } from "m2z-content-editor";
import { Suspense } from 'react';

import { ReactNode } from 'react';

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  // Assuming the ninetwo-user-tracking library is configured to pick up a TRACKING_ID
  // from environment variables or through its own internal setup.
  // The plan did not provide a specific TrackingID to pass here.
  return (
    <Suspense fallback={null}>

      <TrackingProvider gtmId="GTM-5B4KQ78K" debug>

        <VisualEditorProvider
          projectId="online-sac"
        >
          {children}
        </VisualEditorProvider>
        <RDStationScript />
        <RDStationInterceptor />
        {/* <NineTwoWppBtn /> */}
      </TrackingProvider>
    </Suspense>
  );
} 