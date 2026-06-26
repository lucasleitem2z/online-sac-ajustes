"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { SiteLoginPage } from "@/components/dashboard/SiteLoginPage";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnTo = searchParams?.get("returnTo")?.trim() || "/?mode=edit";

  return <SiteLoginPage onSuccess={() => router.replace(returnTo)} />;
}
