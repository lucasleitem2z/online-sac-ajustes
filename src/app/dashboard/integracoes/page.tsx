"use client";

import { useRouter } from "next/navigation";
import {
  AuthGuard,
  DashboardLayout,
  IntegrationsForm,
} from "@agencia/m2z-dashboard";
import { m2zConfig } from "@/lib/m2z-config";

export default function DashboardIntegracoesPage() {
  const router = useRouter();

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
