export interface SanityEnv {
  projectId: string;
  dataset: string;
  apiVersion: string;
  token?: string;
  configured: boolean;
}

export interface ClientIntegrationsEnv {
  siteId: string;
  mongoUri?: string;
  mongoConfigured: boolean;
  sanity: SanityEnv;
}

function read(name: string): string | undefined {
  return process.env[name]?.trim() || undefined;
}

export function getClientIntegrationsEnv(): ClientIntegrationsEnv {
  const projectId =
    read("NEXT_PUBLIC_SANITY_PROJECT_ID") ?? read("SANITY_PROJECT_ID") ?? "";
  const dataset =
    read("NEXT_PUBLIC_SANITY_DATASET") ?? read("SANITY_DATASET") ?? "production";

  return {
    siteId: read("NEXT_PUBLIC_SITE_ID") ?? read("SITE_ID") ?? "online-sac",
    mongoUri: read("MONGO_URI"),
    mongoConfigured: Boolean(read("MONGO_URI")),
    sanity: {
      projectId,
      dataset,
      apiVersion: read("SANITY_API_VERSION") ?? "2024-01-01",
      token: read("SANITY_API_TOKEN"),
      configured: Boolean(projectId && read("SANITY_API_TOKEN")),
    },
  };
}
