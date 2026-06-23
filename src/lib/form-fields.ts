import type { FormConfig, FormField } from "@agencia/m2z-control";

export const DEFAULT_CONTACT_FORM_FIELDS: FormField[] = [
  {
    id: "nome",
    type: "text",
    label: "Nome",
    placeholder: "Nome",
    required: true,
    colSpan: 6,
  },
  {
    id: "empresa",
    type: "text",
    label: "Empresa",
    placeholder: "Empresa",
    required: true,
    colSpan: 6,
  },
  {
    id: "email",
    type: "email",
    label: "E-mail",
    placeholder: "E-mail Corporativo",
    required: true,
    colSpan: 12,
  },
  {
    id: "tel",
    type: "tel",
    label: "Telefone / WhatsApp",
    placeholder: "(00) 0 0000-0000",
    required: true,
    colSpan: 12,
  },
  {
    id: "mensagem",
    type: "textarea",
    label: "Mensagem",
    placeholder: "Descreva seu desafio atual...",
    required: true,
    colSpan: 12,
  },
];

export const DEFAULT_TRABALHE_FORM_FIELDS: FormField[] = [
  {
    id: "nome",
    type: "text",
    label: "Nome",
    placeholder: "Nome",
    required: true,
    colSpan: 12,
  },
  {
    id: "email",
    type: "email",
    label: "E-mail",
    placeholder: "E-mail",
    required: true,
    colSpan: 12,
  },
  {
    id: "tel",
    type: "tel",
    label: "Telefone / WhatsApp",
    placeholder: "(00) 0 0000-0000",
    required: true,
    colSpan: 12,
  },
  {
    id: "curriculo",
    type: "media",
    label: "Currículo (PDF, DOC ou DOCX)",
    required: true,
    accept:
      ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    colSpan: 12,
  },
];

export const DEFAULT_CONTACT_FORM_CONFIG: FormConfig = {
  form_name: "Contato Online SAC",
  formId: "contact",
  formType: "lead",
  gtmEventName: "envio_formulario",
};

export const DEFAULT_TRABALHE_FORM_CONFIG: FormConfig = {
  form_name: "Trabalhe Conosco",
  formId: "trabalhe",
  formType: "trabalhe_conosco",
  gtmEventName: "envio_formulario",
};

/** Converte valores do EditableForm para payload JSON do Piperun. */
export function mapFormValuesToLeadPayload(
  values: Record<string, string | File | boolean | null>,
  fields: FormField[],
  origin: string,
) {
  const payload: Record<string, string> = { origin };

  for (const field of fields) {
    const raw = values[field.id];
    if (raw instanceof File) continue;
    if (typeof raw === "boolean") {
      payload[field.id] = raw ? "Sim" : "Não";
      continue;
    }
    payload[field.id] = typeof raw === "string" ? raw.trim() : "";
  }

  return payload;
}

/** Converte valores para FormData da rota /api/trabalhe. */
export function mapFormValuesToTrabalheFormData(
  values: Record<string, string | File | boolean | null>,
  fields: FormField[],
  origin: string,
) {
  const formData = new FormData();
  formData.set("origin", origin);

  for (const field of fields) {
    const raw = values[field.id];
    if (raw instanceof File) {
      formData.set(field.id, raw);
      continue;
    }
    if (typeof raw === "string") {
      formData.set(field.id, raw.trim());
    }
  }

  return formData;
}
