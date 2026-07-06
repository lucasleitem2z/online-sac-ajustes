"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Send, Loader2, RefreshCcw, AlertTriangle, Upload, FileText, X } from "lucide-react";
import { cn, LAYOUT } from "@/lib/utils";

const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

interface ContactFormProps {
  className?: string;
  tracking: {
    category: string;
    label: string;
  };
  btnText?: string;
  allowAttachment?: boolean;
  attachmentLabel?: string;
  variant?: "default" | "careers";
}

export const ContactForm = ({
  className,
  tracking,
  btnText = "SOLICITAR PROPOSTA",
  allowAttachment = false,
  attachmentLabel = "Currículo (PDF ou Word, até 5 MB)",
  variant = "default",
}: ContactFormProps) => {
  const isCareers = variant === "careers";
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "").slice(0, 11);
    if (value.length > 6) {
      value = value.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
    } else if (value.length > 2) {
      value = value.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
    } else if (value.length > 0) {
      value = value.replace(/^(\d*)/, "($1");
    }
    setPhone(value);
    if (fieldErrors.tel) setFieldErrors((prev) => ({ ...prev, tel: "" }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
      setFieldErrors((prev) => ({
        ...prev,
        attachment: "Formato inválido. Envie PDF ou Word.",
      }));
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setFieldErrors((prev) => ({
        ...prev,
        attachment: "Arquivo muito grande. Máximo: 5 MB.",
      }));
      return;
    }

    setAttachment(file);
    setFieldErrors((prev) => ({ ...prev, attachment: "" }));
  };

  const validate = (data: Record<string, FormDataEntryValue>) => {
    const errors: Record<string, string> = {};
    const digits = phone.replace(/\D/g, "");

    if (!data.nome || String(data.nome).trim().length < 2) {
      errors.nome = "Informe seu nome completo.";
    }
    if (!isCareers && (!data.empresa || String(data.empresa).trim().length < 2)) {
      errors.empresa = "Informe o nome da empresa.";
    }
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email))) {
      errors.email = "Informe um e-mail válido.";
    }
    if (digits.length < 10) {
      errors.tel = "Informe um telefone válido com DDD.";
    }
    if (
      !isCareers &&
      (!data.mensagem || String(data.mensagem).trim().length < 10)
    ) {
      errors.mensagem = "Descreva sua demanda com pelo menos 10 caracteres.";
    }
    if (allowAttachment && !attachment) {
      errors.attachment = "Anexe seu currículo para continuar.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsError(false);
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    if (!validate(data)) return;

    setIsLoading(true);

    let mensagem = isCareers
      ? String(data.mensagem || "Candidatura via Trabalhe Conosco")
      : String(data.mensagem);
    if (attachment) {
      mensagem += `\n\n[Anexo: ${attachment.name} — ${(attachment.size / 1024).toFixed(0)} KB]`;
    }

    const leadPayload = {
      ...data,
      empresa: isCareers ? "Candidato — Trabalhe Conosco" : data.empresa,
      tel: phone,
      mensagem,
      origin: tracking.label,
    };

    try {
      const response = await fetch("/api/piperun", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadPayload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Falha ao enviar. Tente novamente.");
      }

      setPhone("");
      setAttachment(null);
      form.reset();
      if (fileInputRef.current) fileInputRef.current.value = "";

      setTimeout(() => router.push("/obrigado"), 800);
    } catch (error: unknown) {
      setIsError(true);
      setErrorMessage(
        error instanceof Error ? error.message : "Ocorreu um erro inesperado. Tente novamente."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setIsError(false);
    setErrorMessage("");
  };

  const inputClass = (field: string) =>
    cn(LAYOUT.formInput, fieldErrors[field] && "border-danger focus:border-danger focus:ring-danger/20");

  return (
    <div className={cn("relative", className)}>
      {isError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center rounded-2xl bg-white/95 border border-border shadow-lg animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-danger/10 text-danger rounded-full flex items-center justify-center mb-4">
            <AlertTriangle size={32} strokeWidth={2.5} />
          </div>
          <h3 className="text-2xl font-bold text-text-main mb-2">Não foi possível enviar</h3>
          <p className="text-text-muted mb-6 max-w-xs">{errorMessage}</p>
          <Button onClick={handleReset} variant="outline" size="sm">
            Tentar Novamente <RefreshCcw className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={cn(
          "space-y-4 transition-opacity duration-300",
          isError ? "opacity-30 pointer-events-none select-none" : "opacity-100"
        )}
      >
        <div className={cn("grid gap-4", !isCareers && "grid-cols-1 md:grid-cols-2")}>
          <div className={isCareers ? "" : ""}>
            <label htmlFor="name" className={LAYOUT.formLabel}>
              Nome *
            </label>
            <input
              id="name"
              required
              type="text"
              placeholder="Seu nome completo"
              name="nome"
              className={inputClass("nome")}
            />
            {fieldErrors.nome && (
              <p className="text-danger text-xs mt-1">{fieldErrors.nome}</p>
            )}
          </div>
          {!isCareers && (
          <div>
            <label htmlFor="company" className={LAYOUT.formLabel}>
              Empresa *
            </label>
            <input
              id="company"
              required
              type="text"
              placeholder="Nome da empresa"
              name="empresa"
              className={inputClass("empresa")}
            />
            {fieldErrors.empresa && (
              <p className="text-danger text-xs mt-1">{fieldErrors.empresa}</p>
            )}
          </div>
          )}
        </div>

        <div>
          <label htmlFor="email" className={LAYOUT.formLabel}>
            {isCareers ? "E-mail *" : "E-mail corporativo *"}
          </label>
          <input
            id="email"
            required
            type="email"
            name="email"
            placeholder={isCareers ? "seu@email.com" : "seu@empresa.com.br"}
            className={inputClass("email")}
          />
          {fieldErrors.email && (
            <p className="text-danger text-xs mt-1">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={LAYOUT.formLabel}>
            Telefone / WhatsApp *
          </label>
          <input
            id="phone"
            required
            type="tel"
            placeholder="(11) 99999-9999"
            className={inputClass("tel")}
            value={phone}
            onChange={handlePhoneChange}
            name="tel"
            maxLength={16}
          />
          {fieldErrors.tel && (
            <p className="text-danger text-xs mt-1">{fieldErrors.tel}</p>
          )}
        </div>

        {!isCareers && (
        <div>
          <label htmlFor="message" className={LAYOUT.formLabel}>
            Mensagem *
          </label>
          <textarea
            id="message"
            required
            rows={3}
            placeholder="Descreva sua demanda"
            name="mensagem"
            className={cn(inputClass("mensagem"), "resize-none")}
          />
          {fieldErrors.mensagem && (
            <p className="text-danger text-xs mt-1">{fieldErrors.mensagem}</p>
          )}
        </div>
        )}

        {isCareers && (
        <div>
          <label htmlFor="message" className={LAYOUT.formLabel}>
            Mensagem (opcional)
          </label>
          <textarea
            id="message"
            rows={3}
            placeholder="Conte um pouco sobre sua experiência"
            name="mensagem"
            className={cn(inputClass("mensagem"), "resize-none")}
          />
        </div>
        )}

        {allowAttachment && (
          <div>
            <label htmlFor="attachment" className={LAYOUT.formLabel}>
              {attachmentLabel} *
            </label>
            <input
              ref={fileInputRef}
              id="attachment"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
              className="sr-only"
            />
            {!attachment ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "w-full flex flex-col items-center justify-center gap-3 p-8 rounded-xl border-2 border-dashed transition-colors cursor-pointer",
                  fieldErrors.attachment
                    ? "border-danger bg-danger/10"
                    : "border-border bg-surface hover:border-primary hover:bg-primary/5"
                )}
              >
                <Upload className="w-8 h-8 text-primary" />
                <span className="font-medium text-text-main">
                  Clique para selecionar seu arquivo
                </span>
                <span className="text-sm text-text-muted">PDF ou Word, até 5 MB</span>
              </button>
            ) : (
              <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-surface">
                <FileText className="w-8 h-8 text-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-text-main truncate">{attachment.name}</p>
                  <p className="text-sm text-text-muted">
                    {(attachment.size / 1024).toFixed(0)} KB
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAttachment(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="p-2 text-text-muted hover:text-danger transition-colors"
                  aria-label="Remover arquivo"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}
            {fieldErrors.attachment && (
              <p className="text-danger text-xs mt-1">{fieldErrors.attachment}</p>
            )}
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full text-lg py-6"
          disabled={isLoading}
          tracking={{
            event: "envio_formulario",
            category: tracking.category,
            label: tracking.label,
          }}
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              {btnText} <Send className="w-5 h-5 ml-2" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
};
