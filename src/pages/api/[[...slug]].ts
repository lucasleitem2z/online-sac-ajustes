import type { NextApiRequest, NextApiResponse } from "next";
import { getM2ZApiApp } from "@/lib/m2z-api/server";

type M2ZApiApp = Awaited<ReturnType<typeof getM2ZApiApp>>;

export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};

let appPromise: ReturnType<typeof getM2ZApiApp> | null = null;

function getApp() {
  if (!appPromise) appPromise = getM2ZApiApp();
  return appPromise;
}

/** Next.js 16 trava se res.write não retornar true (backpressure). */
function patchWriteForNext(res: NextApiResponse) {
  const originalWrite = res.write.bind(res);
  res.write = ((...args: Parameters<typeof res.write>) => {
    originalWrite(...args);
    return true;
  }) as typeof res.write;
}

/** Garante prefixo /api para bater com as rotas do Express. */
function normalizeUrl(req: NextApiRequest) {
  const url = req.url ?? "/";
  if (!url.startsWith("/api")) {
    req.url = `/api${url.startsWith("/") ? url : `/${url}`}`;
  }
}

function runExpress(
  app: M2ZApiApp,
  req: NextApiRequest,
  res: NextApiResponse,
): Promise<void> {
  normalizeUrl(req);
  patchWriteForNext(res);

  return new Promise((resolve, reject) => {
    res.once("finish", resolve);
    res.once("close", resolve);
    res.once("error", reject);
    app(req as never, res as never);
  });
}

/**
 * Monta rotas do @agencia/m2z-client-api na Vercel (auth, media, leads, etc.).
 * Rotas Next em app/api/* (content, piperun, trabalhe) têm precedência.
 */
export default async function m2zApiCatchAll(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const app = await getApp();
  await runExpress(app, req, res);
}
