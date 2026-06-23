"use client";

import { useRouter } from "next/navigation";
import { useM2ZDashboardApp } from "@/lib/m2z";
import { m2zConfig } from "@/lib/m2z-config";

export default function DashboardIntegracoesPage() {
  const router = useRouter();
  const dash = useM2ZDashboardApp();
  if (!dash) return null;

  const { AuthGuard, DashboardLayout, IntegrationsForm } = dash;

  const returnUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/dashboard/integracoes`
      : "/dashboard/integracoes";

  return (
    <AuthGuard
      onUnauthenticated={() => router.replace("/dashboard/login")}
      fallback={null}
    >
      <DashboardLayout
        activeNav="integracoes"
        onNavigate={(href) => router.push(href)}
      >
        <IntegrationsForm config={m2zConfig} returnUrl={returnUrl} />
      </DashboardLayout>
    </AuthGuard>
  );
}
