"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useEditMode, useM2ZAuth } from "@agencia/m2z-dashboard";

/**
 * Redireciona para login quando ?mode=edit sem sessão autenticada.
 */
export function EditModeGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isEditUrlActive } = useEditMode();
  const { isAuthenticated, isLoading } = useM2ZAuth();

  useEffect(() => {
    if (isLoading) return;
    if (isEditUrlActive && !isAuthenticated) {
      router.replace("/dashboard/login");
    }
  }, [isEditUrlActive, isAuthenticated, isLoading, router]);

  if (isEditUrlActive && (isLoading || !isAuthenticated)) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-sm text-gray-500">
        Redirecionando para login…
      </div>
    );
  }

  return <>{children}</>;
}
