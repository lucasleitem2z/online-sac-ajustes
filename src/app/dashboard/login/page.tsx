"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useM2ZDashboardApp } from "@/lib/m2z";

export default function DashboardLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dash = useM2ZDashboardApp();
  if (!dash) return null;

  const { LoginPage } = dash;
  const returnTo = searchParams?.get("returnTo")?.trim() || "/?mode=edit";

  return <LoginPage onSuccess={() => router.replace(returnTo)} />;
}
