"use client";

import { useRouter } from "next/navigation";
import { useM2ZDashboardApp } from "@/lib/m2z";
import { buildLoginUrl } from "@/lib/auth-routes";
import { m2zConfig } from "@/lib/m2z-config";

function loginRedirect(router: ReturnType<typeof useRouter>) {
  const returnTo = `${window.location.pathname}${window.location.search}`;
  router.replace(buildLoginUrl(returnTo));
}

export default function DashboardLeadsPage() {
  const router = useRouter();
  const dash = useM2ZDashboardApp();
  if (!dash) return null;

  const { AuthGuard, DashboardLayout, LeadsKanban } = dash;

  return (
    <AuthGuard
      onUnauthenticated={() => loginRedirect(router)}
      fallback={null}
    >
      <DashboardLayout
        activeNav="leads"
        onNavigate={(href) => router.push(href)}
      >
        <LeadsKanban config={m2zConfig} />
      </DashboardLayout>
    </AuthGuard>
  );
}
