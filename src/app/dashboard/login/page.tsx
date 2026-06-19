"use client";

import { useRouter } from "next/navigation";
import { LoginPage } from "@agencia/m2z-dashboard";

export default function DashboardLoginPage() {
  const router = useRouter();

  return <LoginPage onSuccess={() => router.replace("/?mode=edit")} />;
}
