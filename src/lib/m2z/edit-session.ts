"use client";

import { usePathname, useSearchParams } from "next/navigation";

/** Sessão que exige módulos M2Z (toolbar, WYSIWYG, dashboard). */
export function useEditSessionActive(): boolean {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (pathname?.startsWith("/dashboard")) return true;
  if (pathname === "/login") return true;
  return searchParams?.get("mode") === "edit";
}
