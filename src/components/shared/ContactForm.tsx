"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { FormConfig, FormField, FormValues } from "@agencia/m2z-control";
import { EditableForm as EditableFormStatic } from "@agencia/m2z-control";
import { useEditSessionActive } from "@/lib/m2z/edit-session";
import { useEditAwareMode } from "@/lib/m2z/edit-mode";
import { useM2ZControl } from "@/lib/m2z";
import { Btn } from "@/components/editor/Btn";
import { usePageContextOptional } from "@/context/PageContext";
import { Button } from "@/components/ui/Button";
import {
  DEFAULT_CONTACT_FORM_CONFIG,
  DEFAULT_CONTACT_FORM_FIELDS,
  DEFAULT_TRABALHE_FORM_CONFIG,
  DEFAULT_TRABALHE_FORM_FIELDS,
  mapFormValuesToLeadPayload,
  mapFormValuesToTrabalheFormData,
} from "@/lib/form-fields";
import { Send, Loader2, AlertTriangle, RefreshCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContactFormProps {
  className?: string;
  variant?: "default" | "trabalhe";
  tracking: {
    category: string;
    label: string;
  };
  btnTextPath?: string;
  btnText?: string;
}

type ContactFormSnapshot = {
  fields?: FormField[];
  trabalheFields?: FormField[];
  config?: FormConfig;
  trabalheConfig?: FormConfig;
};

function readContactFormSnapshot(state: Record<string, unknown> | undefined): ContactFormSnapshot {
  const contactForm = state?.contactForm;
  if (!contactForm || typeof contactForm !== "object") return {};
  return contactForm as ContactFormSnapshot;
}

function ContactFormInner({
  className,
  variant = "default",
  tracking,
  btnTextPath,
  btnText = "SOLICITAR PROPOSTA",
  mode,
  editable,
}: ContactFormProps & {
  mode: "view" | "edit";
  editable: boolean;
}) {
  const router = useRouter();
  const ctx = usePageContextOptional();
  const isTrabalhe = variant === "trabalhe";
  const snapshot = readContactFormSnapshot(ctx?.state);

  const fields = useMemo(
    () =>
      (isTrabalhe ? snapshot.trabalheFields : snapshot.fields) ??
      (isTrabalhe ? DEFAULT_TRABALHE_FORM_FIELDS : DEFAULT_CONTACT_FORM_FIELDS),
    [isTrabalhe, snapshot.fields, snapshot.trabalheFields],
  );

  const formConfig = useMemo(
    () =>
      (isTrabalhe ? snapshot.trabalheConfig : snapshot.config) ??
      (isTrabalhe ? DEFAULT_TRABALHE_FORM_CONFIG : DEFAULT_CONTACT_FORM_CONFIG),
    [isTrabalhe, snapshot.config, snapshot.trabalheConfig],
  );

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const inputStyles =
    "w-full bg-gray-50 border border-gray-200 rounded-lg p-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-text-main placeholder:text-gray-400";

  const patchContactForm = (patch: Partial<ContactFormSnapshot>) => {
    if (!ctx || !editable) return;
    ctx.update({
      contactForm: {
        ...readContactFormSnapshot(ctx.state),
        ...patch,
      },
    });
  };

  const handleSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setIsError(false);
    setErrorMessage("");

    try {
      if (isTrabalhe) {
        const formData = mapFormValuesToTrabalheFormData(values, fields, tracking.label);
        const response = await fetch("/api/trabalhe", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Falha ao enviar currículo.");
        }
      } else {
        const leadPayload = mapFormValuesToLeadPayload(values, fields, tracking.label);
        const response = await fetch("/api/piperun", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadPayload),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Falha ao enviar lead.");
        }
      }

      setTimeout(() => {
        router.push(isTrabalhe ? "/obrigado?from=rh" : "/obrigado");
      }, 800);
    } catch (error: unknown) {
      setIsError(true);
      setErrorMessage(
        error instanceof Error ? error.message : "Ocorreu um erro inesperado. Tente novamente.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setIsError(false);
    setErrorMessage("");
  };

  return (
    <div className={cn("relative", className)}>
      {isError ? (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center rounded-2xl bg-red-50/60 backdrop-blur-md border border-white/40 shadow-sm animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
            <AlertTriangle size={32} strokeWidth={3} />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Ocorreu um Erro</h3>
          <p className="text-gray-600 mb-6 max-w-xs">{errorMessage}</p>
          <Button
            onClick={handleReset}
            variant="outline"
            size="sm"
            className="bg-white/80 hover:bg-white"
          >
            Tentar Novamente <RefreshCcw className="w-4 h-4 ml-2" />
          </Button>
        </div>
      ) : null}

      <div
        className={cn(
          "space-y-4 transition-opacity duration-300",
          isError ? "opacity-20 pointer-events-none select-none filter blur-[1px]" : "opacity-100",
        )}
      >
        <EditableFormStatic
          mode={mode}
          fields={fields}
          formConfig={formConfig}
          onFieldsChange={
            editable
              ? (nextFields) =>
                  patchContactForm(isTrabalhe ? { trabalheFields: nextFields } : { fields: nextFields })
              : undefined
          }
          onFormConfigChange={
            editable
              ? (nextConfig) =>
                  patchContactForm(
                    isTrabalhe ? { trabalheConfig: nextConfig } : { config: nextConfig },
                  )
              : undefined
          }
          onSubmit={handleSubmit}
          isSubmitting={isLoading}
          hideFieldLabels
          inputClassName={inputStyles}
          className="space-y-4"
          renderSubmit={() => (
            <Btn
              path={btnTextPath ?? "contactForm.submit"}
              legacy={btnTextPath ? { labelPath: btnTextPath } : undefined}
              fallback={{ label: btnText, size: "lg" }}
              type="submit"
              className="w-full text-lg py-6"
              disabled={isLoading}
              tracking={{
                event: formConfig.gtmEventName ?? "envio_formulario",
                category: tracking.category,
                label: tracking.label,
              }}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5 ml-2" />
              )}
            </Btn>
          )}
        />
      </div>
    </div>
  );
}

function ContactFormEdit(props: ContactFormProps) {
  useM2ZControl();
  const mode = useEditAwareMode();
  return <ContactFormInner {...props} mode={mode} editable />;
}

export const ContactForm = (props: ContactFormProps) => {
  const editSession = useEditSessionActive();
  if (!editSession) {
    return <ContactFormInner {...props} mode="view" editable={false} />;
  }
  return <ContactFormEdit {...props} />;
};
