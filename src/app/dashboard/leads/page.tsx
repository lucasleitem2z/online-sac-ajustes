"use client";

import { useRouter } from "next/navigation";
import { AuthGuard, DashboardLayout, LeadsKanban } from "@agencia/m2z-dashboard";
import { m2zConfig } from "@/lib/m2z-config";

export default function DashboardLeadsPage() {
  const router = useRouter();

  return (
    <AuthGuard
      onUnauthenticated={() => router.replace("/dashboard/login")}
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
