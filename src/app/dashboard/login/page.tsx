"use client";

import { useRouter } from "next/navigation";
import { useM2ZDashboardApp } from "@/lib/m2z";

export default function DashboardLoginPage() {
  const router = useRouter();
  const dash = useM2ZDashboardApp();
  if (!dash) return null;

  const { LoginPage } = dash;

  return <LoginPage onSuccess={() => router.replace("/?mode=edit")} />;
}
