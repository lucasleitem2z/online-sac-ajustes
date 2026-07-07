"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { M2ZLogo, useM2ZAuth } from "@agencia/m2z-dashboard";

type SiteLoginPageProps = {
  onSuccess?: () => void;
};

export function SiteLoginPage({ onSuccess }: SiteLoginPageProps) {
  const { login, isLoading } = useM2ZAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha no login");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="m2z-dash-root m2z-flex m2z-min-h-screen m2z-items-center m2z-justify-center m2z-bg-m2z-canvas m2z-p-6">
      <div className="m2z-w-full m2z-max-w-md m2z-rounded-linear-lg m2z-border m2z-border-m2z-line m2z-bg-m2z-surface m2z-p-8">
        <div className="m2z-mb-8 m2z-text-center">
          <M2ZLogo className="m2z-mx-auto m2z-mb-4 m2z-h-12 m2z-w-12 m2z-text-m2z-ink" />
          <h1 className="m2z-font-display m2z-text-2xl m2z-font-semibold m2z-text-m2z-ink">
            M2Z Control
          </h1>
          <p className="m2z-mt-2 m2z-text-sm m2z-text-m2z-muted">
            Entre para gerenciar leads, integrações e editar o site.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="m2z-space-y-4">
          <div>
            <label className="m2z-mb-1.5 m2z-block m2z-text-sm m2z-font-medium">E-mail</label>
            <input
              type="email"
              required
              autoComplete="email"
              className="m2z-dash-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitting || isLoading}
            />
          </div>
          <div>
            <label className="m2z-mb-1.5 m2z-block m2z-text-sm m2z-font-medium">Senha</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                className="m2z-dash-input"
                style={{ paddingRight: "2.75rem" }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting || isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-[#8a8f98] transition-colors hover:text-[#f7f8f8] disabled:opacity-50"
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                disabled={submitting || isLoading}
              >
                {showPassword ? (
                  <EyeOff size={18} strokeWidth={2} aria-hidden />
                ) : (
                  <Eye size={18} strokeWidth={2} aria-hidden />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="m2z-rounded-linear-md m2z-border m2z-border-red-500/30 m2z-bg-red-500/10 m2z-px-3 m2z-py-2 m2z-text-sm m2z-text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || isLoading}
            className="m2z-dash-btn-primary m2z-w-full"
          >
            {submitting ? "Entrando…" : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
