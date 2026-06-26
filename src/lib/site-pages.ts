import type { EditableButtonAnchorOption, EditableButtonPageOption } from "@agencia/m2z-control";

import type { SiteEditorPageOption } from "@agencia/m2z-dashboard";

export const SITE_PAGES: EditableButtonPageOption[] = [
  { slug: "home", label: "Home", path: "/" },
  { slug: "quem-somos", label: "Quem Somos", path: "/quem-somos" },
  { slug: "diferenciais", label: "Diferenciais", path: "/diferenciais" },
  { slug: "solucoes", label: "Soluções", path: "/solucoes" },
  { slug: "contato", label: "Contato", path: "/contato" },
  { slug: "trabalhe-conosco", label: "Trabalhe Conosco", path: "/trabalhe-conosco" },
  { slug: "sac", label: "LP SAC", path: "/sac" },
  { slug: "logistica-reversa", label: "Logística Reversa", path: "/logistica-reversa" },
  { slug: "logistica-promocional", label: "Logística Promocional", path: "/logistica-promocional" },
  { slug: "solucoes-gerais", label: "Soluções Gerais", path: "/solucoes-gerais" },
  { slug: "politica-de-privacidade", label: "Política de Privacidade", path: "/politica-de-privacidade" },
  { slug: "politica-de-cokies", label: "Política de Cookies", path: "/politica-de-cokies" },
  { slug: "obrigado", label: "Obrigado", path: "/obrigado" },
];

/** Páginas disponíveis no seletor da toolbar do editor. */
export const EDITOR_PAGES: SiteEditorPageOption[] = SITE_PAGES;

export const SITE_ANCHORS: EditableButtonAnchorOption[] = [
  { id: "contato", label: "Contato" },
  { id: "diferenciais", label: "Diferenciais" },
  { id: "solucoes", label: "Soluções" },
  { id: "clientes", label: "Clientes" },
  { id: "estrutura", label: "Infraestrutura" },
];
