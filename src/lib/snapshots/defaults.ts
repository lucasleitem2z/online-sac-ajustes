import { HOME_CONTENT } from "@/data/home-content";
import { SITE_CONTENT } from "@/data/site-content";
import { SAC_CONTENT } from "@/data/sac-content";
import { LOGISTICA_CONTENT } from "@/data/logistica-content";
import { PROMOCIONAL_CONTENT } from "@/data/promocional-content";
import { SOLUCOES_CONTENT } from "@/data/solucoes-content";
import {
  DEFAULT_CONTACT_FORM_CONFIG,
  DEFAULT_CONTACT_FORM_FIELDS,
  DEFAULT_TRABALHE_FORM_CONFIG,
  DEFAULT_TRABALHE_FORM_FIELDS,
} from "@/lib/form-fields";
import { toHtml } from "@/lib/html";
import { getSectionBackgroundsForSlug } from "@/lib/section-backgrounds";
import { deepToHtml } from "./path";
import {
  DEFAULT_HOME_HERO_BANNER,
  DEFAULT_INTERNAL_HERO_BANNER,
  DEFAULT_LP_HERO_BANNER,
} from "./hero-banner";
import { CLIENT_LOGO_URLS } from "@/lib/constants/client-logos";

function withSectionBackgrounds(
  slug: PageSlug,
  content: Record<string, unknown>,
): Record<string, unknown> {
  return {
    ...content,
    sectionBackgrounds: getSectionBackgroundsForSlug(slug),
  };
}

export type PageSlug =
  | "site-layout"
  | "home"
  | "quem-somos"
  | "diferenciais"
  | "solucoes"
  | "contato"
  | "trabalhe-conosco"
  | "politica-de-privacidade"
  | "politica-de-cokies"
  | "sac"
  | "logistica-reversa"
  | "logistica-promocional"
  | "solucoes-gerais"
  | "obrigado";

export const PAGE_TITLES: Record<PageSlug, string> = {
  "site-layout": "Layout do site",
  home: "Home",
  "quem-somos": "Quem Somos",
  diferenciais: "Diferenciais",
  solucoes: "Soluções",
  contato: "Contato",
  "trabalhe-conosco": "Trabalhe Conosco",
  "politica-de-privacidade": "Política de Privacidade",
  "politica-de-cokies": "Política de Cookies",
  sac: "LP SAC",
  "logistica-reversa": "LP Logística Reversa",
  "logistica-promocional": "LP Logística Promocional",
  "solucoes-gerais": "LP Soluções Gerais",
  obrigado: "Obrigado",
};

const CONTACT_FORM_SNAPSHOT = {
  fields: DEFAULT_CONTACT_FORM_FIELDS,
  trabalheFields: DEFAULT_TRABALHE_FORM_FIELDS,
  config: DEFAULT_CONTACT_FORM_CONFIG,
  trabalheConfig: DEFAULT_TRABALHE_FORM_CONFIG,
  submit: { label: "SOLICITAR PROPOSTA" },
};

const SITE_LAYOUT_DEFAULTS = deepToHtml({
  logoDual: true,
  logo: {
    src: "/images/logo-online-sac-white.png",
    alt: "Online Sac",
    width: 128,
  },
  logoScrolled: {
    src: "/images/logo-online-sac.svg",
    alt: "Online Sac",
    width: 96,
  },
  footerLogo: {
    src: "/images/logo-online-sac-white.png",
    alt: "Online Sac",
    width: 140,
  },
  nav: [
    { name: "Quem Somos", href: "/quem-somos" },
    { name: "Diferenciais", href: "/diferenciais" },
    {
      name: "Soluções",
      href: "/solucoes",
      children: [
        { name: "SAC Multicanal", href: "/sac" },
        { name: "Logística Reversa", href: "/logistica-reversa" },
        { name: "Logística Promocional", href: "/logistica-promocional" },
      ],
    },
    { name: "Trabalhe Conosco", href: "/trabalhe-conosco" },
    { name: "Contato", href: "/contato" },
  ],
  phone: "(11) 4196-7777",
  ctaProposal: "Solicitar Proposta",
  ctaFale: "Sistema Web FALE Experience",
  ctaFaleHref: "https://portal.faleexperience.com.br/",
  ctaLogistica: "Sistema Logística",
  ctaLogisticaHref: "http://sistema.onlinesac.com.br",
  footerAbout:
    "Desde 1987, conectando marcas e consumidores com excelência, qualidade e amor no atendimento.",
  footerQuickLinksTitle: "Links Rápidos",
  footerServicesTitle: "Serviços",
  footerContactTitle: "Contato",
  footerCopyright: "© 2026 On Line SAC. Todos os direitos reservados.",
  footerPrivacyLabel: "Política de Privacidade",
  footerCookiesLabel: "Política de Cookies",
  footerTagline: "Especialistas em Atendimento ao Consumidor desde 1987",
  quickLinks: [
    { label: "Serviços", href: "/solucoes" },
    { label: "Sobre", href: "/quem-somos" },
    { label: "Clientes", href: "#clientes" },
    { label: "Contato", href: "/contato" },
  ],
  serviceLinks: [
    { label: "SAC / Atendimento ao Consumidor", href: "/sac" },
    { label: "Logística Reversa e Ressarcimento", href: "/logistica-reversa" },
    { label: "Logística Promocional", href: "/logistica-promocional" },
  ],
  contact: HOME_CONTENT.contact,
});

const CONTATO_DEFAULTS = {
  ...deepToHtml({
  hero: {
    title: "CONTATO",
    subtitle: SITE_CONTENT.contact.text,
    ...DEFAULT_INTERNAL_HERO_BANNER,
  },
  ...SITE_CONTENT.contact,
  socials: HOME_CONTENT.contact.socials,
  }),
  contactForm: CONTACT_FORM_SNAPSHOT,
};

const TRABALHE_DEFAULTS = {
  ...deepToHtml({
  hero: {
    title: "TRABALHE CONOSCO",
    subtitle: "Faça parte de um time que conecta marcas e consumidores há mais de 39 anos.",
    ...DEFAULT_INTERNAL_HERO_BANNER,
  },
  intro:
    "Na On Line SAC, valorizamos pessoas que buscam excelência, empatia e crescimento profissional. Envie seu currículo e venha fazer parte do nosso time.",
  email: "recrutamento@onlinesac.com.br",
  }),
  contactForm: CONTACT_FORM_SNAPSHOT,
};

const PRIVACIDADE_DEFAULTS = deepToHtml({
  hero: { title: "POLÍTICA DE PRIVACIDADE", ...DEFAULT_INTERNAL_HERO_BANNER },
  sections: [
    {
      title: "1. Introdução",
      body: "A On Line SAC respeita a privacidade dos usuários e está comprometida com a proteção dos dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD).",
    },
    {
      title: "2. Coleta de Dados",
      body: "Coletamos informações fornecidas voluntariamente por meio de formulários de contato, cadastros e interações com nossos serviços.",
    },
    {
      title: "3. Uso dos Dados",
      body: "Os dados são utilizados para responder solicitações, prestar serviços contratados, melhorar a experiência do usuário e cumprir obrigações legais.",
    },
    {
      title: "4. Compartilhamento",
      body: "Não compartilhamos dados pessoais com terceiros, exceto quando necessário para a prestação dos serviços ou por exigência legal.",
    },
    {
      title: "5. Seus Direitos",
      body: "Você pode solicitar acesso, correção, exclusão ou portabilidade dos seus dados entrando em contato pelo e-mail comercial01@onlinesac.com.br.",
    },
  ],
});

const COOKIES_DEFAULTS = deepToHtml({
  hero: { title: "POLÍTICA DE COOKIES", ...DEFAULT_INTERNAL_HERO_BANNER },
  sections: [
    {
      title: "O que são cookies?",
      body: "Cookies são pequenos arquivos de texto armazenados no seu navegador que nos ajudam a melhorar a experiência de navegação e analisar o uso do site.",
    },
    {
      title: "Como usamos cookies",
      body: "Utilizamos cookies essenciais para o funcionamento do site, cookies de análise (Google Analytics/GTM) e cookies de marketing para campanhas.",
    },
    {
      title: "Gerenciamento",
      body: "Você pode desativar cookies nas configurações do seu navegador. Note que isso pode afetar algumas funcionalidades do site.",
    },
  ],
});

const OBRIGADO_DEFAULTS = deepToHtml({
  title: "Mensagem Enviada com Sucesso!",
  subtitle:
    "Agradecemos imensamente pelo seu contato. Nossa equipe de especialistas já recebeu sua solicitação e retornará em breve.",
  stepsTitle: "O que acontece agora?",
  steps: [
    "Nossa equipe analisará sua demanda com cuidado",
    "Um especialista entrará em contato para entender melhor suas necessidades",
    "Apresentaremos soluções personalizadas para sua operação",
  ],
  ctaHome: "Voltar para o Início",
  ctaPhone: "Ligar Agora",
  ctaServices: {
    label: "Conheça nossas soluções",
    href: "/solucoes",
    variant: "outline",
    size: "lg",
  },
  phone: "(11) 4196-7777",
  email: "comercial01@onlinesac.com.br",
  rhPhone: "(11) 91692-2689",
  rhEmail: "recrutamento@onlinesac.com.br",
});

const DIFERENCIAIS_DEFAULTS = deepToHtml({
  hero: {
    title: "DIFERENCIAIS",
    subtitle: "O que nos torna referência no mercado",
    ...DEFAULT_INTERNAL_HERO_BANNER,
  },
  items: SITE_CONTENT.differentials,
});

const SOLUCOES_PAGE_DEFAULTS = deepToHtml({
  hero: {
    title: "SOLUÇÕES",
    subtitle: "Soluções completas para sua operação",
    ...DEFAULT_INTERNAL_HERO_BANNER,
  },
  items: SITE_CONTENT.solutions,
});

const HOME_DEFAULTS = {
  ...deepToHtml({
  ...HOME_CONTENT,
  hero: {
    ...HOME_CONTENT.hero,
    pill: "Há mais de 39 anos gerando resultados",
    titleHighlight: "confiança e controle.",
    titlePrefix: "Atendimento e logística que geram ",
    secondaryCta: "Faça seu diagnóstico de SAC",
    secondaryCtaHref:
      "https://docs.google.com/forms/d/e/1FAIpQLSczxvYC32YnZBai--TekswCofkn185blLCS7ussFj4E9ITYWg/viewform?usp=dialog",
    servicePills: [
      { text: "SAC Multicanal", href: "/sac" },
      { text: "Logística Reversa", href: "/logistica-reversa" },
      { text: "Logística Promocional", href: "/logistica-promocional" },
    ],
    ...DEFAULT_HOME_HERO_BANNER,
  },
  clients: {
    title: "Marcas que confiam na On Line SAC",
    gallery: {
      layout: "marquee-rows",
      marqueeDuration: 60,
      mosaicColumns: 6,
      itemHeight: 80,
      gap: 16,
    },
    logos: CLIENT_LOGO_URLS,
  },
  }),
  contactForm: CONTACT_FORM_SNAPSHOT,
};

const QUEM_SOMOS_DEFAULTS = deepToHtml({
  hero: {
    title: "QUEM SOMOS",
    subtitle: SITE_CONTENT.about.title,
    ...DEFAULT_INTERNAL_HERO_BANNER,
  },
  about: SITE_CONTENT.about,
  infraTitle: "Nossa Infraestrutura",
  videoUrl: "https://www.youtube.com/embed/naEBx-GCdzc",
  mvv: [
    { title: "Missão", text: SITE_CONTENT.about.mission },
    { title: "Visão", text: SITE_CONTENT.about.vision },
    { title: "Propósito", text: SITE_CONTENT.about.purpose },
    { title: "Valores", values: SITE_CONTENT.about.values },
  ],
});

export function createDefaultSnapshot(slug: PageSlug): Record<string, unknown> {
  switch (slug) {
    case "site-layout":
      return SITE_LAYOUT_DEFAULTS;
    case "home":
      return withSectionBackgrounds("home", HOME_DEFAULTS);
    case "quem-somos":
      return withSectionBackgrounds("quem-somos", QUEM_SOMOS_DEFAULTS);
    case "diferenciais":
      return withSectionBackgrounds("diferenciais", DIFERENCIAIS_DEFAULTS);
    case "solucoes":
      return withSectionBackgrounds("solucoes", SOLUCOES_PAGE_DEFAULTS);
    case "contato":
      return withSectionBackgrounds("contato", CONTATO_DEFAULTS);
    case "trabalhe-conosco":
      return withSectionBackgrounds("trabalhe-conosco", TRABALHE_DEFAULTS);
    case "politica-de-privacidade":
      return withSectionBackgrounds("politica-de-privacidade", PRIVACIDADE_DEFAULTS);
    case "politica-de-cokies":
      return withSectionBackgrounds("politica-de-cokies", COOKIES_DEFAULTS);
    case "sac":
      return withSectionBackgrounds("sac", {
        ...deepToHtml({
          ...SAC_CONTENT,
          hero: {
            ...SAC_CONTENT.hero,
            ...DEFAULT_LP_HERO_BANNER,
            badge: "Solução de SAC Terceirizado",
            secondaryCta: "Faça seu diagnóstico de SAC",
            secondaryCtaHref:
              "https://docs.google.com/forms/d/e/1FAIpQLSczxvYC32YnZBai--TekswCofkn185blLCS7ussFj4E9ITYWg/viewform?usp=dialog",
          },
        }),
        contactForm: CONTACT_FORM_SNAPSHOT,
      });
    case "logistica-reversa":
      return withSectionBackgrounds("logistica-reversa", {
        ...deepToHtml({
          ...LOGISTICA_CONTENT,
          hero: {
            ...LOGISTICA_CONTENT.hero,
            ...DEFAULT_LP_HERO_BANNER,
            badge: "Logística Reversa & Ressarcimento",
          },
        }),
        contactForm: CONTACT_FORM_SNAPSHOT,
      });
    case "logistica-promocional":
      return withSectionBackgrounds("logistica-promocional", {
        ...deepToHtml({
          ...PROMOCIONAL_CONTENT,
          hero: {
            ...PROMOCIONAL_CONTENT.hero,
            ...DEFAULT_LP_HERO_BANNER,
            badge: "Logística Promocional",
          },
        }),
        contactForm: CONTACT_FORM_SNAPSHOT,
      });
    case "solucoes-gerais":
      return withSectionBackgrounds("solucoes-gerais", {
        ...deepToHtml({
          ...SOLUCOES_CONTENT,
          hero: {
            ...SOLUCOES_CONTENT.hero,
            ...DEFAULT_LP_HERO_BANNER,
            badge: "Soluções Completas",
            secondaryCta: "Faça seu diagnóstico de SAC",
            secondaryCtaHref:
              "https://docs.google.com/forms/d/e/1FAIpQLSczxvYC32YnZBai--TekswCofkn185blLCS7ussFj4E9ITYWg/viewform?usp=dialog",
          },
        }),
        contactForm: CONTACT_FORM_SNAPSHOT,
      });
    case "obrigado":
      return OBRIGADO_DEFAULTS;
    default:
      return {};
  }
}

export function mergeSnapshots(
  defaults: Record<string, unknown>,
  published: Record<string, unknown> | null | undefined,
): Record<string, unknown> {
  if (!published) return defaults;
  return deepMerge(defaults, published);
}

function deepMerge(
  base: Record<string, unknown>,
  patch: Record<string, unknown>,
): Record<string, unknown> {
  const result = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      base[key] &&
      typeof base[key] === "object" &&
      !Array.isArray(base[key])
    ) {
      result[key] = deepMerge(
        base[key] as Record<string, unknown>,
        value as Record<string, unknown>,
      );
    } else {
      result[key] = value;
    }
  }
  return result;
}

/** SEO metadata editável por página */
export function defaultPageMeta(slug: PageSlug) {
  const titles: Partial<Record<PageSlug, { title: string; description: string }>> = {
    home: {
      title: "On Line SAC | Especialistas em SAC, Logística Reversa e Promocional",
      description:
        "Há mais de 39 anos oferecendo soluções completas de terceirização de SAC, Call Center, Logística Reversa e Logística Promocional.",
    },
    obrigado: {
      title: "Obrigado pelo contato | On Line SAC",
      description: "Agradecemos seu contato. Nossa equipe retornará em breve.",
    },
  };
  const meta = titles[slug];
  return meta
    ? { title: toHtml(meta.title), description: toHtml(meta.description) }
    : { title: toHtml(PAGE_TITLES[slug]), description: toHtml("") };
}
