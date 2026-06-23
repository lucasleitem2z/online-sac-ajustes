"use client";

import { useRouter } from "next/navigation";
import { useM2ZDashboardApp } from "@/lib/m2z";
import { m2zConfig } from "@/lib/m2z-config";

export default function DashboardLeadsPage() {
  const router = useRouter();
  const dash = useM2ZDashboardApp();
  if (!dash) return null;

  const { AuthGuard, DashboardLayout, LeadsKanban } = dash;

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
