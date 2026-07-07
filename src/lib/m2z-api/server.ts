import { prepareApi } from "@agencia/m2z-client-api";

let appPromise: ReturnType<typeof prepareApi> | null = null;

/** App Express compartilhado (cold start único por instância serverless). */
export function getM2ZApiApp(): ReturnType<typeof prepareApi> {
  if (!appPromise) {
    const siteId =
      process.env.SITE_ID?.trim() ||
      process.env.NEXT_PUBLIC_SITE_ID?.trim() ||
      undefined;
    appPromise = prepareApi({ siteId });
  }
  return appPromise;
}
