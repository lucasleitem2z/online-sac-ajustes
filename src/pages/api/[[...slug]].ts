import type { NextApiRequest, NextApiResponse } from "next";
import serverless from "serverless-http";
import { getM2ZApiApp } from "@/lib/m2z-api/server";

export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};

type ServerlessHandler = (
  req: NextApiRequest,
  res: NextApiResponse,
) => Promise<unknown>;

let handlerPromise: Promise<ServerlessHandler> | null = null;

async function getHandler(): Promise<ServerlessHandler> {
  if (!handlerPromise) {
    handlerPromise = getM2ZApiApp().then((app) => serverless(app));
  }
  return handlerPromise;
}

/**
 * Monta rotas do @agencia/m2z-client-api na Vercel (auth, media, leads, etc.).
 * Rotas Next em app/api/* (content, piperun, trabalhe) têm precedência.
 */
export default async function m2zApiCatchAll(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const handler = await getHandler();
  return handler(req, res);
}
