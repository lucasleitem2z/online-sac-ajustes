#!/usr/bin/env node
/**
 * Gate de qualidade M2Z — online-sac
 * Detecta regressões antes de você testar manualmente.
 *
 * Uso: pnpm validate:m2z
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");

const ALLOWED_RAW_SECTION = new Set([
  "components/editor/PageSection.tsx",
  "components/shared/InternalHero.tsx",
]);

const PAGES_NEEDING_SECTION_BACKGROUNDS = [
  "home",
  "sac",
  "logistica-reversa",
  "logistica-promocional",
  "solucoes-gerais",
  "solucoes",
  "quem-somos",
  "diferenciais",
  "contato",
  "trabalhe-conosco",
  "politica-de-privacidade",
  "politica-de-cokies",
];

const REQUIRED_FILES = [
  "src/components/editor/PageSection.tsx",
  "src/lib/section-backgrounds.ts",
  "src/app/dashboard/page.tsx",
  "src/app/dashboard/leads/page.tsx",
  "src/app/dashboard/integracoes/page.tsx",
];

const errors = [];
const warnings = [];

function relFromSrc(absPath) {
  return path.relative(SRC, absPath).replace(/\\/g, "/");
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(abs, files);
    else if (/\.(tsx|ts)$/.test(ent.name)) files.push(abs);
  }
  return files;
}

function checkRequiredFiles() {
  for (const file of REQUIRED_FILES) {
    if (!fs.existsSync(path.join(ROOT, file))) {
      errors.push(`Arquivo obrigatório ausente: ${file}`);
    }
  }
}

function checkPageContext() {
  const file = path.join(SRC, "context/PageContext.tsx");
  const content = read(file);
  if (!content.includes("patchSectionBackground")) {
    errors.push("PageContext.tsx: falta patchSectionBackground");
  }
  if (!content.includes("sectionBackgrounds")) {
    errors.push("PageContext.tsx: falta sectionBackgrounds no snapshot");
  }
}

function checkDefaults() {
  const file = path.join(SRC, "lib/snapshots/defaults.ts");
  const content = read(file);
  if (!content.includes("withSectionBackgrounds")) {
    errors.push("defaults.ts: falta withSectionBackgrounds()");
  }
  for (const slug of PAGES_NEEDING_SECTION_BACKGROUNDS) {
    const pattern = new RegExp(
      `withSectionBackgrounds\\(\\s*["']${slug}["']`,
      "s",
    );
    if (!pattern.test(content)) {
      errors.push(`defaults.ts: slug "${slug}" sem withSectionBackgrounds`);
    }
  }
}

function checkSectionsAndPages() {
  const dirs = [
    path.join(SRC, "components/sections"),
    path.join(SRC, "components/pages"),
    path.join(SRC, "components/shared"),
  ];

  for (const dir of dirs) {
    for (const file of walk(dir)) {
      const rel = relFromSrc(file);
      const content = read(file);

      if (/<section\b/i.test(content) && !ALLOWED_RAW_SECTION.has(rel)) {
        errors.push(
          `${rel}: usa <section> nativo — migrar para <PageSection> (EditableSection)`,
        );
      }

      if (/<PageSection\b[^>]*\bbg-(?:white|gray|secondary|primary)/.test(content)) {
        errors.push(`${rel}: PageSection com bg-* fixo — fundo via sectionBackgrounds`);
      }

      if (/<section\b[^>]*\bbg-(?:white|gray|secondary|primary)/.test(content) && !ALLOWED_RAW_SECTION.has(rel)) {
        errors.push(`${rel}: <section> com bg-* fixo — usar PageSection`);
      }

      if (rel.startsWith("components/sections/") && content.includes("lucide-react")) {
        const hasHardcodedIconList =
          /\bconst\s+(?:ICONS|PAIN_ICONS|ICON)\s*=/.test(content) &&
          !content.includes("LucideIcon") &&
          !content.includes("SectionBadge");
        if (hasHardcodedIconList) {
          warnings.push(
            `${rel}: ícones Lucide hardcoded — usar LucideIcon editável quando forem conteúdo do cliente`,
          );
        }
      }
    }
  }
}

function checkCopyBlockUsage() {
  const dirs = [path.join(SRC, "components/sections"), path.join(SRC, "components/pages")];
  for (const dir of dirs) {
    for (const file of walk(dir)) {
      const rel = relFromSrc(file);
      const content = read(file);
      const copyBlocks = content.match(/<Copy[\s\S]*?\/>/g) ?? [];
      for (const block of copyBlocks) {
        const hasView = block.includes("viewClassName=");
        const hasBlockInClass = /\bclassName="[^"]*\bblock\b/.test(block);
        const hasInline = block.includes("inline");
        const inherit = block.includes("text-inherit");
        if (!hasView && !hasBlockInClass && !hasInline && !inherit) {
          warnings.push(
            `${rel}: <Copy> sem block/inline explícito — preferir viewClassName="... block"`,
          );
        }
      }
    }
  }
}

function checkDashboardLayout() {
  const leads = read(path.join(SRC, "app/dashboard/leads/page.tsx"));
  if (!leads.includes('activeNav="leads"')) {
    errors.push("dashboard/leads: falta activeNav e onNavigate no DashboardLayout");
  }
}

console.log("Validando padrões M2Z — online-sac\n");

checkRequiredFiles();
checkPageContext();
checkDefaults();
checkSectionsAndPages();
checkCopyBlockUsage();
checkDashboardLayout();

if (warnings.length) {
  console.log("Avisos:");
  for (const w of warnings) console.log(`  ⚠ ${w}`);
  console.log();
}

if (errors.length) {
  console.error("Falhou — corrija antes de entregar:\n");
  for (const e of errors) console.error(`  ✗ ${e}`);
  console.error(`\n${errors.length} erro(s), ${warnings.length} aviso(s)`);
  process.exit(1);
}

console.log(`OK — ${warnings.length} aviso(s), 0 erros`);
process.exit(0);
