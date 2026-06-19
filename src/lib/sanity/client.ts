import { createClient, type SanityClient } from "next-sanity";
import { getClientIntegrationsEnv } from "../env";

let readClient: SanityClient | null = null;
let writeClient: SanityClient | null = null;

function read(name: string): string | undefined {
  return process.env[name]?.trim() || undefined;
}

function baseConfig() {
  const { sanity } = getClientIntegrationsEnv();
  return {
    projectId: sanity.projectId,
    dataset: sanity.dataset,
    apiVersion: sanity.apiVersion,
    useCdn: false,
  };
}

export function getSanityClient(): SanityClient | null {
  const { sanity } = getClientIntegrationsEnv();
  const token = read("SANITY_API_TOKEN") ?? read("SANITY_WRITE_TOKEN");
  if (!sanity.projectId || !token) return null;

  if (!readClient) {
    readClient = createClient({ ...baseConfig(), token });
  }
  return readClient;
}

export function getSanityWriteClient(): SanityClient | null {
  const { sanity } = getClientIntegrationsEnv();
  const token = read("SANITY_WRITE_TOKEN") ?? read("SANITY_API_TOKEN");
  if (!sanity.projectId || !token) return null;

  if (!writeClient) {
    writeClient = createClient({ ...baseConfig(), token });
  }
  return writeClient;
}
