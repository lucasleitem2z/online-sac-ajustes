import { NextResponse } from "next/server";
import { requireApiAuth } from "@/lib/auth/require-api-auth";
import { loadPublishedPage, publishPage } from "@/lib/content/page-store";
import { formatSanityError } from "@/lib/sanity/site-page";
import type { PageSlug } from "@/lib/snapshots/defaults";

const VALID_SLUGS = new Set<string>([
  "site-layout",
  "home",
  "quem-somos",
  "diferenciais",
  "solucoes",
  "contato",
  "trabalhe-conosco",
  "politica-de-privacidade",
  "politica-de-cokies",
  "sac",
  "logistica-reversa",
  "logistica-promocional",
  "solucoes-gerais",
  "obrigado",
]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!VALID_SLUGS.has(slug)) {
    return NextResponse.json({ message: "Página não encontrada" }, { status: 404 });
  }

  try {
    const snapshot = await loadPublishedPage(slug as PageSlug);
    return NextResponse.json({ snapshot });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro ao carregar conteúdo";
    return NextResponse.json({ message }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!VALID_SLUGS.has(slug)) {
    return NextResponse.json({ message: "Página não encontrada" }, { status: 404 });
  }

  const authorization = request.headers.get("authorization");
  if (!(await requireApiAuth(request))) {
    return NextResponse.json({ message: "Não autorizado" }, { status: 401 });
  }

  let body: { snapshot?: Record<string, unknown> };
  try {
    body = (await request.json()) as { snapshot?: Record<string, unknown> };
  } catch {
    return NextResponse.json({ message: "JSON inválido" }, { status: 400 });
  }

  if (!body.snapshot || typeof body.snapshot !== "object") {
    return NextResponse.json({ message: "Campo snapshot é obrigatório" }, { status: 400 });
  }

  try {
    const result = await publishPage(slug, body.snapshot, authorization!);
    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    const message = formatSanityError(error);
    const status = message.includes("não configurado") ? 503 : 500;
    return NextResponse.json({ message }, { status });
  }
}
