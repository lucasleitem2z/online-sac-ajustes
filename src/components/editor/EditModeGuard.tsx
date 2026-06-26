"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { buildLoginUrl, LOGIN_PATH } from "@/lib/auth-routes";
import { useEditMode, useM2ZAuth } from "@/lib/m2z";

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
      const returnTo = `${window.location.pathname}${window.location.search}`;
      router.replace(buildLoginUrl(returnTo));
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
